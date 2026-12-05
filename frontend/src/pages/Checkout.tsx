import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { placeOrder } from "../api";
import { useCart } from "../cart";
import { formatVnd } from "../lib/format";
import { isValidEmail, isValidPhone } from "../lib/shop";

interface FormState {
  name: string;
  phone: string;
  email: string;
  address: string;
}

const EMPTY: FormState = { name: "", phone: "", email: "", address: "" };

export default function Checkout() {
  const { items, clear } = useCart();
  const navigate = useNavigate();
  const [form, setForm] = useState<FormState>(EMPTY);
  const [errors, setErrors] = useState<string[]>([]);
  const [busy, setBusy] = useState(false);

  const set = (k: keyof FormState) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm({ ...form, [k]: e.target.value });

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    const errs: string[] = [];
    if (!form.name.trim()) errs.push("Vui lòng nhập tên.");
    if (!form.phone.trim()) errs.push("Vui lòng nhập số điện thoại.");
    else if (!isValidPhone(form.phone)) errs.push("Số điện thoại phải gồm 10 chữ số, bắt đầu bằng 0.");
    if (!form.email.trim()) errs.push("Vui lòng nhập email.");
    else if (!isValidEmail(form.email)) errs.push("Email không hợp lệ (ví dụ: name@domain.com).");
    if (!form.address.trim()) errs.push("Vui lòng nhập địa chỉ.");
    if (errs.length) {
      setErrors(errs);
      return;
    }
    setErrors([]);
    setBusy(true);
    try {
      const result = await placeOrder(form, items);
      clear();
      navigate("/confirmation", {
        state: { code: result.code, total: result.total },
      });
    } catch (err) {
      setErrors([err instanceof Error ? err.message : "Có lỗi xảy ra."]);
    } finally {
      setBusy(false);
    }
  }

  if (items.length === 0) {
    return (
      <div>
        <h2 className="page-title">Thanh toán</h2>
        <p className="empty panel">
          Giỏ hàng trống. Hãy thêm một thiết bị trước khi đặt hàng.
        </p>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: 560 }}>
      <h2 className="page-title">Thanh toán</h2>
      <form className="panel" onSubmit={submit} noValidate>
        <div className="field">
          <label htmlFor="name">Họ tên</label>
          <input
            id="name"
            data-testid="checkout-name-input"
            value={form.name}
            onChange={set("name")}
          />
        </div>
        <div className="field">
          <label htmlFor="phone">Số điện thoại</label>
          <input
            id="phone"
            data-testid="checkout-phone-input"
            value={form.phone}
            onChange={set("phone")}
          />
        </div>
        <div className="field">
          <label htmlFor="email">Email</label>
          <input
            id="email"
            data-testid="checkout-email-input"
            value={form.email}
            onChange={set("email")}
          />
        </div>
        <div className="field">
          <label htmlFor="address">Địa chỉ</label>
          <textarea
            id="address"
            data-testid="checkout-address-input"
            rows={3}
            value={form.address}
            onChange={set("address")}
          />
        </div>
        {errors.length > 0 && (
          <div data-testid="checkout-errors">
            {errors.map((err) => (
              <p key={err} className="form-error">
                {err}
              </p>
            ))}
          </div>
        )}
        <button
          type="submit"
          className="btn-primary"
          data-testid="checkout-submit"
          disabled={busy}
        >
          {busy ? "Đang đặt..." : "Đặt hàng"}
        </button>
        <p className="mono" style={{ marginTop: 12, opacity: 0.7 }}>
          Không thanh toán online. Nhận hàng và trả tiền trực tiếp.
        </p>
      </form>
    </div>
  );
}
