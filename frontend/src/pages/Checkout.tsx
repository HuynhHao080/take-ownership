import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { listProducts, placeOrder, quote } from "../api";
import { useCart } from "../cart";
import { formatVnd } from "../lib/format";
import { isValidEmail, isValidPhone } from "../lib/shop";
import type { Product } from "../types";
import type { Quote } from "../types";

interface FormState {
  name: string;
  phone: string;
  email: string;
  address: string;
}

const EMPTY: FormState = { name: "", phone: "", email: "", address: "" };

const LABELS: Record<keyof FormState, string> = {
  name: "Họ tên",
  phone: "Số điện thoại",
  email: "Email",
  address: "Địa chỉ nhận hàng",
};

export default function Checkout() {
  const { items, clear } = useCart();
  const navigate = useNavigate();
  const [form, setForm] = useState<FormState>(EMPTY);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [topError, setTopError] = useState("");
  const [busy, setBusy] = useState(false);
  const [products, setProducts] = useState<Product[]>([]);
  const [totals, setTotals] = useState<Quote | null>(null);

  useEffect(() => {
    listProducts().then(setProducts).catch(() => {});
  }, []);

  useEffect(() => {
    if (items.length === 0) {
      setTotals(null);
      return;
    }
    quote(items).then(setTotals).catch(() => setTotals(null));
  }, [items]);

  const byId = new Map(products.map((p) => [p.id, p]));

  const set =
    (k: keyof FormState) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setForm({ ...form, [k]: e.target.value });

  function validateField(k: keyof FormState, value: string): string | undefined {
    const v = value.trim();
    if (k === "name" && !v) return "Vui lòng nhập tên.";
    if (k === "phone" && !v) return "Vui lòng nhập số điện thoại.";
    if (k === "phone" && v && !isValidPhone(v))
      return "Số điện thoại phải gồm 10 chữ số, bắt đầu bằng 0.";
    if (k === "email" && !v) return "Vui lòng nhập email.";
    if (k === "email" && v && !isValidEmail(v))
      return "Email không hợp lệ (ví dụ: name@domain.com).";
    if (k === "address" && !v) return "Vui lòng nhập địa chỉ.";
    return undefined;
  }

  const blur = (k: keyof FormState) => () => {
    const msg = validateField(k, form[k]);
    setErrors((prev) => ({ ...prev, [k]: msg }));
  };

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    const errs: Partial<Record<keyof FormState, string>> = {};
    (Object.keys(form) as (keyof FormState)[]).forEach((k) => {
      const msg = validateField(k, form[k]);
      if (msg) errs[k] = msg;
    });
    if (Object.keys(errs).length) {
      setErrors(errs);
      setTopError("Vui lòng hoàn thiện các trường còn thiếu.");
      return;
    }
    setErrors({});
    setTopError("");
    setBusy(true);
    try {
      const result = await placeOrder(form, items);
      clear();
      navigate("/confirmation", {
        state: { code: result.code, total: result.total },
      });
    } catch (err) {
      setTopError(err instanceof Error ? err.message : "Có lỗi xảy ra.");
    } finally {
      setBusy(false);
    }
  }

  if (items.length === 0) {
    return (
      <div>
        <h2 className="page-title">Thanh toán</h2>
        <div className="empty">
          <span className="empty-icon" aria-hidden="true">/</span>
          Giỏ hàng trống. Hãy thêm một thiết bị trước khi đặt hàng.
        </div>
      </div>
    );
  }

  return (
    <div>
      <h2 className="page-title">Thanh toán</h2>
      <p className="page-subtitle">
        Nhận hàng và trả tiền trực tiếp. Không thanh toán online.
      </p>
      <div className="cart-layout">
        <form className="panel" onSubmit={submit} noValidate>
          <h3>Thông tin người nhận</h3>
          {(["name", "phone", "email", "address"] as const).map((k) => (
            <div className="field" key={k}>
              <label htmlFor={k}>{LABELS[k]}</label>
              {k === "address" ? (
                <textarea
                  id={k}
                  data-testid={`checkout-${k}-input`}
                  rows={3}
                  value={form[k]}
                  onChange={set(k)}
                  onBlur={blur(k)}
                  aria-invalid={errors[k] ? "true" : undefined}
                  aria-describedby={errors[k] ? `${k}-error` : undefined}
                />
              ) : (
                <input
                  id={k}
                  type={k === "email" ? "email" : k === "phone" ? "tel" : "text"}
                  inputMode={k === "phone" ? "numeric" : undefined}
                  data-testid={`checkout-${k}-input`}
                  value={form[k]}
                  onChange={set(k)}
                  onBlur={blur(k)}
                  aria-invalid={errors[k] ? "true" : undefined}
                  aria-describedby={errors[k] ? `${k}-error` : undefined}
                />
              )}
              {errors[k] && (
                <p className="form-error" id={`${k}-error`} role="alert">
                  {errors[k]}
                </p>
              )}
            </div>
          ))}

          {topError && (
            <div data-testid="checkout-errors" className="form-error" role="alert">
              {topError}
            </div>
          )}
          <button
            type="submit"
            className="btn-primary"
            data-testid="checkout-submit"
            disabled={busy}
          >
            {busy ? "Đang đặt…" : "Đặt hàng"}
          </button>
          <p className="form-hint">
            Đơn hàng bắt đầu với trạng thái "Mới". Bạn sẽ nhận mã đơn để tra
            cứu sau khi đặt.
          </p>
        </form>

        <aside className="cart-summary panel" aria-label="Chi tiết đơn hàng">
          <h3>Chi tiết đơn</h3>
          <ul className="spec-list">
            {items.map((l) => (
              <li key={l.productId}>
                <span className="label">{byId.get(l.productId)?.name ?? l.productId}</span>
                <span className="mono">×{l.quantity}</span>
              </li>
            ))}
          </ul>
          {totals && (
            <div className="totals" style={{ marginTop: 16 }}>
              <span>
                Tạm tính <b>{formatVnd(totals.subtotal)}</b>
              </span>
              <span>
                Vận chuyển{" "}
                <b>
                  {totals.shipping_fee === 0
                    ? "Miễn phí"
                    : formatVnd(totals.shipping_fee)}
                </b>
              </span>
              <span className="grand">
                Tổng <b>{formatVnd(totals.total)}</b>
              </span>
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}
