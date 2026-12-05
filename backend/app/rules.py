"""Business rules: shipping, stock, validation. One place, tested by pytest."""
import re

FREE_SHIPPING_THRESHOLD = 500_000
SHIPPING_FEE = 30_000

CATEGORIES = ("laptop", "dien-thoai", "may-tinh-bang", "phu-kien")
GRADES = ("A", "B", "C", "Parts")
STATUSES = ("New", "Shipping", "Completed", "Cancelled")
BATTERY_REQUIRED_CATEGORIES = ("laptop", "dien-thoai", "may-tinh-bang")

PHONE_RE = re.compile(r"^0\d{9}$")
EMAIL_RE = re.compile(r"^[^@\s]+@[^@\s]+\.[^@\s]+$")


def shipping_fee(subtotal: int) -> int:
    """Free from 500.000 VND subtotal, otherwise 30.000 VND."""
    if subtotal >= FREE_SHIPPING_THRESHOLD:
        return 0
    return SHIPPING_FEE


def can_buy(stock: int, quantity: int) -> bool:
    """Sold-out devices and quantities above stock cannot be bought."""
    return stock > 0 and 1 <= quantity <= stock


def validate_customer(name: str, phone: str, email: str, address: str) -> list[str]:
    """All four fields required; phone 10 digits starting 0; email name@domain.com."""
    errors = []
    if not (name or "").strip():
        errors.append("Vui lòng nhập tên.")
    if not (phone or "").strip():
        errors.append("Vui lòng nhập số điện thoại.")
    elif not PHONE_RE.match(phone.strip()):
        errors.append("Số điện thoại phải gồm 10 chữ số, bắt đầu bằng 0.")
    if not (email or "").strip():
        errors.append("Vui lòng nhập email.")
    elif not EMAIL_RE.match(email.strip()):
        errors.append("Email không hợp lệ (ví dụ: name@domain.com).")
    if not (address or "").strip():
        errors.append("Vui lòng nhập địa chỉ.")
    return errors


def validate_product(p: dict, is_new: bool = True) -> list[str]:
    """Product rules: grade, category, battery per category, price, stock."""
    errors = []
    if not (p.get("name") or "").strip():
        errors.append("Vui lòng nhập tên sản phẩm.")
    if p.get("category") not in CATEGORIES:
        errors.append("Loại sản phẩm không hợp lệ.")
    if p.get("grade") not in GRADES:
        errors.append("Cấp độ không hợp lệ (A, B, C, Parts).")
    battery = p.get("battery")
    if p.get("category") in BATTERY_REQUIRED_CATEGORIES:
        if battery is None:
            errors.append("Thiết bị này cần phần trăm pin.")
        elif not (0 <= int(battery) <= 100):
            errors.append("Pin phải từ 0 đến 100.")
    if not isinstance(p.get("price"), int) or p.get("price", 0) <= 0:
        errors.append("Giá phải là số nguyên dương (VND).")
    if not isinstance(p.get("stock"), int) or p.get("stock", -1) < 0:
        errors.append("Tồn kho phải là số nguyên không âm.")
    return errors
