"""API-level tests: placing an order lowers stock and follows the money rules."""
import pytest

pytestmark = pytest.mark.order(2)


def test_products_seeded(client):
    res = client.get("/api/products")
    assert res.status_code == 200
    assert len(res.json()) == 10


def test_place_order_lowers_stock(client):
    res = client.post(
        "/api/orders",
        json={
            "customer": {
                "name": "Nguyen Van An",
                "phone": "0901234567",
                "email": "an@example.com",
                "address": "1 Le Loi, Q1",
            },
            "lines": [{"product_id": "d05", "quantity": 2}],
        },
    )
    assert res.status_code == 201
    body = res.json()
    assert body["code"].startswith("TO-")
    # Pixel 6: 4.900.000 x 2 = 9.800.000, free shipping (>= 500.000)
    assert body["subtotal"] == 9_800_000
    assert body["shipping_fee"] == 0
    assert body["total"] == 9_800_000

    product = client.get("/api/products/d05").json()
    assert product["stock"] == 8 - 2


def test_shipping_fee_charged_below_threshold(client):
    # USB-C charger: 190.000 x 1, shipping 30.000, total 220.000
    res = client.post(
        "/api/orders",
        json={
            "customer": {
                "name": "Binh",
                "phone": "0912345678",
                "email": "binh@example.com",
                "address": "2 Nguyen Hue",
            },
            "lines": [{"product_id": "d09", "quantity": 1}],
        },
    )
    assert res.status_code == 201
    body = res.json()
    assert body["subtotal"] == 190_000
    assert body["shipping_fee"] == 30_000
    assert body["total"] == 220_000


def test_sold_out_product_refused(client):
    # d03 Dell XPS 13 starts with stock 0
    res = client.post(
        "/api/orders",
        json={
            "customer": {
                "name": "Binh", "phone": "0912345678",
                "email": "binh@example.com", "address": "2 Nguyen Hue",
            },
            "lines": [{"product_id": "d03", "quantity": 1}],
        },
    )
    assert res.status_code == 422


def test_quantity_above_stock_refused(client):
    # d06 Fairphone 4 stock 2
    res = client.post(
        "/api/orders",
        json={
            "customer": {
                "name": "Binh", "phone": "0912345678",
                "email": "binh@example.com", "address": "2 Nguyen Hue",
            },
            "lines": [{"product_id": "d06", "quantity": 3}],
        },
    )
    assert res.status_code == 422


def test_missing_customer_field_refused(client):
    res = client.post(
        "/api/orders",
        json={
            "customer": {"name": "", "phone": "", "email": "", "address": ""},
            "lines": [{"product_id": "d09", "quantity": 1}],
        },
    )
    assert res.status_code == 422
    assert len(res.json()["detail"]) == 4


def test_orders_listed_newest_first(client):
    res = client.get("/api/orders")
    assert res.status_code == 200
    codes = [o["code"] for o in res.json()]
    assert len(codes) >= 2
    created = [o["created_at"] for o in res.json()]
    assert created == sorted(created, reverse=True)


def test_cancelled_order_returns_stock(client):
    res = client.post(
        "/api/orders",
        json={
            "customer": {
                "name": "Chi", "phone": "0934567890",
                "email": "chi@example.com", "address": "3 Le Duan",
            },
            "lines": [{"product_id": "d07", "quantity": 2}],
        },
    )
    assert res.status_code == 201
    before = client.get("/api/products/d07").json()["stock"]

    orders = client.get("/api/orders").json()
    target = orders[0]
    res = client.put(
        f"/api/orders/{target['id']}/status", json={"status": "Cancelled"}
    )
    assert res.status_code == 200

    after = client.get("/api/products/d07").json()["stock"]
    assert after == before + 2


def test_admin_create_and_edit_product(client):
    res = client.post(
        "/api/products",
        json={
            "name": "Tai nghe wired", "category": "phu-kien", "grade": "B",
            "battery": None, "price": 150_000, "stock": 5,
            "description": "Don gian", "image": None,
        },
    )
    assert res.status_code == 201
    new_id = res.json()["id"]

    res = client.put(
        f"/api/products/{new_id}",
        json={
            "name": "Tai nghe wired", "category": "phu-kien", "grade": "B",
            "battery": None, "price": 120_000, "stock": 7,
            "description": "Don gian", "image": None,
        },
    )
    assert res.status_code == 200
    assert client.get(f"/api/products/{new_id}").json()["price"] == 120_000
