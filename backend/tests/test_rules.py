"""Unit tests for the business rules: shipping and stock."""
from app.rules import (
    can_buy,
    shipping_fee,
    validate_customer,
    validate_product,
)


class TestShipping:
    def test_free_from_threshold(self):
        assert shipping_fee(500_000) == 0

    def test_free_above_threshold(self):
        assert shipping_fee(14_900_000) == 0

    def test_fee_below_threshold(self):
        assert shipping_fee(499_999) == 30_000

    def test_fee_at_zero(self):
        assert shipping_fee(0) == 30_000

    def test_total_is_subtotal_plus_fee(self):
        subtotal = 190_000
        assert subtotal + shipping_fee(subtotal) == 220_000

    def test_total_free_shipping(self):
        subtotal = 590_000
        assert subtotal + shipping_fee(subtotal) == 590_000


class TestStock:
    def test_normal_purchase(self):
        assert can_buy(4, 2)

    def test_sold_out_cannot_be_bought(self):
        assert not can_buy(0, 1)

    def test_exact_stock_is_allowed(self):
        assert can_buy(3, 3)

    def test_above_stock_refused(self):
        assert not can_buy(2, 3)

    def test_zero_or_negative_quantity_refused(self):
        assert not can_buy(5, 0)
        assert not can_buy(5, -1)


class TestCustomerValidation:
    def test_all_fields_required(self):
        errors = validate_customer("", "", "", "")
        assert len(errors) == 4

    def test_valid_customer(self):
        assert validate_customer("An", "0901234567", "an@example.com", "1 Le Loi") == []

    def test_phone_must_be_10_digits_starting_0(self):
        assert validate_customer("An", "901234567", "a@b.co", "x")
        assert validate_customer("An", "09012345678", "a@b.co", "x")

    def test_email_format(self):
        assert validate_customer("An", "0901234567", "not-an-email", "x")


class TestProductValidation:
    def test_battery_required_for_laptop(self):
        errors = validate_product(
            {"name": "X", "category": "laptop", "grade": "A", "battery": None,
             "price": 100, "stock": 1}
        )
        assert any("pin" in e for e in errors)

    def test_battery_not_required_for_accessory(self):
        errors = validate_product(
            {"name": "X", "category": "phu-kien", "grade": "A", "battery": None,
             "price": 100, "stock": 1}
        )
        assert errors == []

    def test_battery_bounds(self):
        for bad in (-1, 101):
            errors = validate_product(
                {"name": "X", "category": "may-tinh-bang", "grade": "A",
                 "battery": bad, "price": 100, "stock": 1}
            )
            assert any("0 đến 100" in e for e in errors)

    def test_grade_and_category(self):
        errors = validate_product(
            {"name": "X", "category": "nope", "grade": "Z", "battery": 90,
             "price": 100, "stock": 1}
        )
        assert len(errors) == 2
