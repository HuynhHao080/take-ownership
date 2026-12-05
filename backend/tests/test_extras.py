"""Tests for the extras: admin overview, product delete, order lookup.

The tests share one database per pytest session, so nothing here deletes
seed products; disposable products are created instead.
"""
import pytest


CUSTOMER = {
    "name": "Khach Test",
    "phone": "0901234567",
    "email": "test@example.com",
    "address": "123 Duong A",
}


def _order_body(product_id, qty=1, phone=None):
    customer = dict(CUSTOMER)
    if phone:
        customer["phone"] = phone
    return {"customer": customer, "lines": [{"product_id": product_id, "quantity": qty}]}


def _new_product(client, name="Thiet bi test", stock=2):
    res = client.post(
        "/api/products",
        json={
            "name": name,
            "category": "laptop",
            "grade": "B",
            "battery": 80,
            "price": 1000000,
            "stock": stock,
            "description": "",
            "image": None,
        },
    )
    assert res.status_code == 201
    return res.json()["id"]


@pytest.fixture()
def one_order(client):
    """One order of 1 unit of a disposable product; the product is
    removed afterwards so the shared test DB stays clean."""
    pid = _new_product(client, stock=9)
    res = client.post("/api/orders", json=_order_body(pid))
    assert res.status_code == 201
    body = res.json()
    orders = client.get("/api/orders").json()
    match = [o for o in orders if o["code"] == body["code"]]
    yield match[0]["id"], body["code"], body["total"]
    client.delete(f"/api/products/{pid}")


class TestAdminOverview:
    def test_revenue_excludes_cancelled(self, client, one_order):
        order_id, _, total = one_order
        before = client.get("/api/admin/overview").json()["revenue"]
        res = client.put(f"/api/orders/{order_id}/status", json={"status": "Cancelled"})
        assert res.status_code == 200
        data = client.get("/api/admin/overview").json()
        assert data["revenue"] == before - total

    def test_revenue_counts_new_orders(self, client, one_order):
        _, _, total = one_order
        assert client.get("/api/admin/overview").json()["revenue"] >= total

    def test_order_count_includes_all(self, client, one_order):
        count = client.get("/api/admin/overview").json()["order_count"]
        assert count >= 1

    def test_low_stock_is_three_or_fewer(self, client):
        data = client.get("/api/admin/overview").json()
        assert all(p["stock"] <= 3 for p in data["low_stock"])


class TestDeleteProduct:
    def test_delete_removes_product(self, client):
        pid = _new_product(client)
        assert client.delete(f"/api/products/{pid}").status_code == 200
        assert client.get(f"/api/products/{pid}").status_code == 404

    def test_delete_missing_product_is_404(self, client):
        assert client.delete("/api/products/nope").status_code == 404

    def test_delete_keeps_orders_readable(self, client):
        pid = _new_product(client, stock=2)
        res = client.post("/api/orders", json=_order_body(pid, qty=2))
        assert res.status_code == 201
        code = res.json()["code"]
        assert client.delete(f"/api/products/{pid}").status_code == 200
        # The order still shows, with its total, after the product is gone.
        orders = client.get("/api/orders").json()
        assert any(o["code"] == code and o["total"] == 2000000 for o in orders)
        # Cancelling that order does not error (restock is a no-op).
        match = [o for o in orders if o["code"] == code]
        res = client.put(
            f"/api/orders/{match[0]['id']}/status", json={"status": "Cancelled"}
        )
        assert res.status_code == 200


class TestOrderLookup:
    def test_lookup_by_phone(self, client, one_order):
        _, code, _ = one_order
        rows = client.get(
            "/api/orders/lookup", params={"phone": CUSTOMER["phone"]}
        ).json()
        assert code in [r["code"] for r in rows]
        assert all(r["phone"] == CUSTOMER["phone"] for r in rows)
        assert all(r["status"] in ("New", "Shipping", "Completed", "Cancelled") for r in rows)

    def test_lookup_newest_first(self, client):
        pid = _new_product(client, name="Thiet bi thu hai", stock=1)
        first = client.post("/api/orders", json=_order_body(pid, phone="0987654321"))
        second = client.post("/api/orders", json=_order_body("d01", phone="0987654321"))
        assert first.status_code == 201 and second.status_code == 201
        rows = client.get(
            "/api/orders/lookup", params={"phone": "0987654321"}
        ).json()
        codes = [r["code"] for r in rows]
        assert codes.index(second.json()["code"]) < codes.index(first.json()["code"])
        client.delete(f"/api/products/{pid}")

    def test_lookup_unknown_phone_returns_empty(self, client):
        rows = client.get("/api/orders/lookup", params={"phone": "0999999999"}).json()
        assert rows == []
