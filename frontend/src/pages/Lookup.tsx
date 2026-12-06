import { useState } from "react";
import { lookupOrders } from "../api";
import { formatVnd } from "../lib/format";
import type { OrderSummary } from "../types";

const VALID_PHONE = /^0\d{9}$/;

const STATUS_VI: Record<string, string> = {
  New: "Mới",
  Shipping: "Đang giao",
  Completed: "Hoàn tất",
  Cancelled: "Đã hủy",
};

const chipClass = (s: string) =>
  ({
    New: "chip chip-new",
    Shipping: "chip chip-shipping",
    Completed: "chip chip-completed",
    Cancelled: "chip chip-cancelled",
  })[s] ?? "chip";

export default function Lookup() {
  const [phone, setPhone] = useState("");
  const [orders, setOrders] = useState<OrderSummary[] | null>(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function search(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setOrders(null);
    const value = phone.trim();
    if (!VALID_PHONE.test(value)) {
      setError("Số điện thoại không hợp lệ (10 chữ số, bắt đầu bằng 0).");
      return;
    }
    setBusy(true);
    try {
      setOrders(await lookupOrders(value));
    } catch {
      setError("Có lỗi xảy ra, thử lại sau.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div>
      <h2 className="page-title">Tra cứu đơn hàng</h2>
      <p className="page-subtitle">
        Nhập số điện thoại bạn dùng khi đặt hàng để xem các đơn và trạng thái
        của chúng.
      </p>
      <form
        className="panel"
        style={{ display: "flex", gap: 16, alignItems: "flex-end", flexWrap: "wrap" }}
        onSubmit={search}
      >
        <div className="field" style={{ flex: "1 1 240px", margin: 0 }}>
          <label htmlFor="lookup-phone">Số điện thoại</label>
          <input
            id="lookup-phone"
            data-testid="lookup-phone-input"
            type="tel"
            inputMode="numeric"
            placeholder="0901234567"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            aria-invalid={error ? "true" : undefined}
          />
        </div>
        <button
          className="btn-primary"
          data-testid="lookup-button"
          type="submit"
          disabled={busy}
        >
          {busy ? "Đang tìm…" : "Tra cứu"}
        </button>
      </form>

      {error && (
        <p data-testid="lookup-error" className="form-error" role="alert" style={{ marginTop: 16 }}>
          {error}
        </p>
      )}

      {orders !== null && orders.length === 0 && (
        <div data-testid="lookup-empty" className="empty" style={{ marginTop: 24 }}>
          <span className="empty-icon" aria-hidden="true">?</span>
          Không tìm thấy đơn hàng nào với số này.
        </div>
      )}

      {orders !== null && orders.length > 0 && (
        <div className="lookup-results" data-testid="lookup-order-list">
          {orders.map((o) => (
            <div
              key={o.id}
              className="order-card"
              data-testid={`lookup-row-${o.code}`}
            >
              <div>
                <span className="order-code">{o.code}</span>
                <div className="order-meta">
                  {new Date(o.created_at).toLocaleString("vi-VN")}
                </div>
              </div>
              <span className="mono" style={{ fontWeight: 600 }}>
                {formatVnd(o.total)}
              </span>
              <span className={chipClass(o.status)}>{STATUS_VI[o.status] ?? o.status}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
