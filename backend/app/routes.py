"""JSON API: products, orders, quote. The backend is the source of truth."""
import uuid
from datetime import datetime, timezone

from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from sqlalchemy import func, select, update

from . import rules
from .db import engine, order_lines, orders, products, seed_products

api = APIRouter()


class Customer(BaseModel):
    name: str = ""
    phone: str = ""
    email: str = ""
    address: str = ""


class LineIn(BaseModel):
    product_id: str
    quantity: int


class OrderIn(BaseModel):
    customer: Customer
    lines: list[LineIn]


class QuoteIn(BaseModel):
    lines: list[LineIn]


class ProductIn(BaseModel):
    name: str
    category: str
    grade: str
    battery: int | None = None
    price: int
    stock: int
    description: str = ""
    image: str | None = None


class StatusIn(BaseModel):
    status: str


def row_to_product(r) -> dict:
    return {
        "id": r.id,
        "name": r.name,
        "category": r.category,
        "grade": r.grade,
        "battery": r.battery,
        "price": r.price,
        "stock": r.stock,
        "description": r.description,
        "image": r.image,
    }


@api.get("/products")
def list_products():
    with engine.begin() as conn:
        rows = conn.execute(select(products).order_by(products.c.id)).fetchall()
    return [row_to_product(r) for r in rows]


@api.get("/products/{product_id}")
def get_product(product_id: str):
    with engine.begin() as conn:
        row = conn.execute(
            select(products).where(products.c.id == product_id)
        ).fetchone()
    if row is None:
        raise HTTPException(404, "Không tìm thấy sản phẩm.")
    return row_to_product(row)


@api.post("/products", status_code=201)
def create_product(p: ProductIn):
    data = p.model_dump()
    errors = rules.validate_product(data)
    if errors:
        raise HTTPException(422, detail=errors)
    product_id = "p" + uuid.uuid4().hex[:7]
    with engine.begin() as conn:
        conn.execute(products.insert().values(id=product_id, **data))
    return {"id": product_id}


@api.put("/products/{product_id}")
def update_product(product_id: str, p: ProductIn):
    data = p.model_dump()
    errors = rules.validate_product(data)
    if errors:
        raise HTTPException(422, detail=errors)
    with engine.begin() as conn:
        existing = conn.execute(
            select(products.c.id).where(products.c.id == product_id)
        ).fetchone()
        if existing is None:
            raise HTTPException(404, "Không tìm thấy sản phẩm.")
        conn.execute(
            update(products).where(products.c.id == product_id).values(**data)
        )
    return {"ok": True}


@api.get("/images")
def list_images():
    """Filenames available in seed/images for the admin product form."""
    import os

    from .db import SEED_DIR

    img_dir = SEED_DIR / "images"
    return sorted(
        f for f in os.listdir(img_dir)
        if f.lower().endswith((".jpg", ".jpeg", ".png", ".webp"))
    )


def _quote(lines: list[LineIn]):
    """Subtotal, shipping and total, computed from live DB prices."""
    with engine.begin() as conn:
        rows = {
            r.id: r
            for r in conn.execute(select(products)).fetchall()
        }
    subtotal = 0
    for line in lines:
        row = rows.get(line.product_id)
        if row is None or not rules.can_buy(row.stock, line.quantity):
            raise HTTPException(422, "Sản phẩm đã hết hoặc số lượng vượt tồn kho.")
        subtotal += row.price * line.quantity
    fee = rules.shipping_fee(subtotal)
    return subtotal, fee, subtotal + fee, rows


@api.post("/quote")
def quote(body: QuoteIn):
    subtotal, fee, total, _ = _quote(body.lines)
    return {"subtotal": subtotal, "shipping_fee": fee, "total": total}


@api.post("/orders", status_code=201)
def place_order(body: OrderIn):
    c = body.customer
    errors = rules.validate_customer(c.name, c.phone, c.email, c.address)
    if errors:
        raise HTTPException(422, detail=errors)
    if not body.lines:
        raise HTTPException(422, detail=["Giỏ hàng trống."])

    subtotal, fee, total, rows = _quote(body.lines)
    code = "TO-" + uuid.uuid4().hex[:6].upper()
    created = datetime.now(timezone.utc).isoformat()

    with engine.begin() as conn:
        result = conn.execute(
            orders.insert().values(
                code=code,
                customer_name=c.name.strip(),
                phone=c.phone.strip(),
                email=c.email.strip(),
                address=c.address.strip(),
                shipping_fee=fee,
                total=total,
                status="New",
                created_at=created,
            )
        )
        order_id = result.inserted_primary_key[0]
        for line in body.lines:
            row = rows[line.product_id]
            conn.execute(
                order_lines.insert().values(
                    order_id=order_id,
                    product_id=line.product_id,
                    product_name=row.name,
                    unit_price=row.price,
                    quantity=line.quantity,
                )
            )
            conn.execute(
                update(products)
                .where(products.c.id == line.product_id)
                .values(stock=products.c.stock - line.quantity)
            )
    return {"code": code, "subtotal": subtotal, "shipping_fee": fee, "total": total}


@api.get("/orders")
def list_orders():
    with engine.begin() as conn:
        rows = conn.execute(
            select(orders).order_by(orders.c.created_at.desc(), orders.c.id.desc())
        ).fetchall()
    return [
        {
            "id": r.id,
            "code": r.code,
            "customer_name": r.customer_name,
            "phone": r.phone,
            "total": r.total,
            "status": r.status,
            "created_at": r.created_at,
        }
        for r in rows
    ]


@api.delete("/products/{product_id}")
def delete_product(product_id: str):
    """Delete a product. Order lines keep their name/price snapshot, so
    existing orders stay readable; cancelling them only restocks products
    that still exist."""
    with engine.begin() as conn:
        existing = conn.execute(
            select(products.c.id).where(products.c.id == product_id)
        ).fetchone()
        if existing is None:
            raise HTTPException(404, "Kh�ng t�m th?y s?n ph?m.")
        conn.execute(products.delete().where(products.c.id == product_id))
    return {"ok": True}


@api.get("/admin/overview")
def admin_overview():
    """Revenue (non-cancelled orders, shipping included), order count and
    low-stock products (stock <= 3, sold-out included)."""
    with engine.begin() as conn:
        revenue = conn.execute(
            select(func.coalesce(func.sum(orders.c.total), 0)).where(
                orders.c.status != "Cancelled"
            )
        ).scalar()
        count = conn.execute(select(func.count()).select_from(orders)).scalar()
        low = conn.execute(
            select(products).where(products.c.stock <= 3).order_by(products.c.stock)
        ).fetchall()
    return {
        "revenue": int(revenue or 0),
        "order_count": int(count or 0),
        "low_stock": [row_to_product(r) for r in low],
    }


@api.get("/orders/lookup")
def lookup_orders(phone: str):
    """Customer order lookup: orders for a phone number, newest first."""
    digits = (phone or "").strip()
    with engine.begin() as conn:
        rows = conn.execute(
            select(orders)
            .where(orders.c.phone == digits)
            .order_by(orders.c.created_at.desc(), orders.c.id.desc())
        ).fetchall()
    return [
        {
            "id": r.id,
            "code": r.code,
            "customer_name": r.customer_name,
            "phone": r.phone,
            "total": r.total,
            "status": r.status,
            "created_at": r.created_at,
        }
        for r in rows
    ]


@api.put("/orders/{order_id}/status")
def set_order_status(order_id: int, body: StatusIn):
    if body.status not in rules.STATUSES:
        raise HTTPException(422, "Trạng thái không hợp lệ.")
    with engine.begin() as conn:
        row = conn.execute(
            select(orders).where(orders.c.id == order_id)
        ).fetchone()
        if row is None:
            raise HTTPException(404, "Không tìm thấy đơn hàng.")
        conn.execute(
            update(orders).where(orders.c.id == order_id).values(status=body.status)
        )
        # A move to Cancelled puts the items back in stock.
        if body.status == "Cancelled" and row.status != "Cancelled":
            lines = conn.execute(
                select(order_lines).where(order_lines.c.order_id == order_id)
            ).fetchall()
            for line in lines:
                conn.execute(
                    update(products)
                    .where(products.c.id == line.product_id)
                    .values(stock=products.c.stock + line.quantity)
                )
    return {"ok": True}
