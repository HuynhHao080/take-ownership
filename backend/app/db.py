"""Database setup: one SQLite file, SQLAlchemy Core only."""
import json
import os
from pathlib import Path

from sqlalchemy import (
    Column,
    ForeignKey,
    Integer,
    MetaData,
    String,
    Table,
    Text,
    create_engine,
    select,
)

ROOT = Path(__file__).resolve().parents[2]
SEED_DIR = ROOT / "seed"
SEED_FILE = SEED_DIR / "seed-products.json"


def db_path() -> Path:
    p = Path(os.environ.get("TO_DB", "data/app.db"))
    if not p.is_absolute():
        p = ROOT / p
    p.parent.mkdir(parents=True, exist_ok=True)
    return p


engine = create_engine(
    f"sqlite:///{db_path().as_posix()}",
    connect_args={"check_same_thread": False},
)

metadata = MetaData()

products = Table(
    "products",
    metadata,
    Column("id", Text, primary_key=True),
    Column("name", Text, nullable=False),
    Column("category", Text, nullable=False),
    Column("grade", Text, nullable=False),
    Column("battery", Integer, nullable=True),
    Column("price", Integer, nullable=False),
    Column("stock", Integer, nullable=False, default=0),
    Column("description", Text, nullable=False, default=""),
    Column("image", Text, nullable=True),
)

orders = Table(
    "orders",
    metadata,
    Column("id", Integer, primary_key=True, autoincrement=True),
    Column("code", Text, nullable=False, unique=True),
    Column("customer_name", Text, nullable=False),
    Column("phone", Text, nullable=False),
    Column("email", Text, nullable=False),
    Column("address", Text, nullable=False),
    Column("shipping_fee", Integer, nullable=False),
    Column("total", Integer, nullable=False),
    Column("status", Text, nullable=False, default="New"),
    Column("created_at", Text, nullable=False),
)

order_lines = Table(
    "order_lines",
    metadata,
    Column("id", Integer, primary_key=True, autoincrement=True),
    Column("order_id", Integer, ForeignKey("orders.id"), nullable=False),
    Column("product_id", Text, nullable=False),
    Column("product_name", Text, nullable=False),
    Column("unit_price", Integer, nullable=False),
    Column("quantity", Integer, nullable=False),
)


def load_seed_data() -> dict:
    with open(SEED_FILE, encoding="utf-8") as f:
        return json.load(f)


def seed_products() -> None:
    """Insert the 10 sample products (keeps ids and fields as they are)."""
    data = load_seed_data()
    with engine.begin() as conn:
        for p in data["products"]:
            conn.execute(
                products.insert().values(
                    id=p["id"],
                    name=p["name"],
                    category=p["category"],
                    grade=p["grade"],
                    battery=p["battery"],
                    price=p["price"],
                    stock=p["stock"],
                    description=p.get("description", ""),
                    image=p.get("image"),
                )
            )


def init_db() -> None:
    """Create tables; auto-seed a fresh database."""
    metadata.create_all(engine)
    with engine.begin() as conn:
        count = conn.execute(select(products.c.id)).fetchall()
    if not count:
        seed_products()


def reset_db() -> None:
    """Drop everything, recreate, reseed. Used by `npm run seed`."""
    metadata.drop_all(engine)
    metadata.create_all(engine)
    seed_products()
