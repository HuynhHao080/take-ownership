import { useState } from "react";
import { lookupOrders } from "../api";
import { formatVnd } from "../lib/format";
import type { OrderSummary } from "../types";

const VALID_PHONE = /^0\d{9}$/;

export default function Lookup() {
  const [phone, setPhone] = useState("");
  const [orders, setOrders] = useState<OrderSummary[] | null>(null);
  const [error, setError] = useState("");

  async function search() {
    setError("");
    setOrders(null);
    const value = phone.trim();
    if (!VALID_PHONE.test(value)) {
      setError("Số điện thoại không hợp lệ (10 chữ số, bắt đầu bằng 0).");
      return;
    }
    try {
      setOrders(await lookupOrders(value));
    } catch {
      setError("Có lỗi xảy ra, thử lại sau.");
    }
  }

  return (
    <div>
      <h2 className="page-title">Tra cứu đơn hàng</h2>
      <div className="panel" style={{ display: "flex", gap: 10, alignItems: "end" }}>
        <div className="field">
          <label>Số điện thoại</label>
          <input
            data-testid="lookup-phone-input"
            value={phone}
            inputMode="numeric"
            onChange={(e) => setPhone(e.target.value)}
          />
        </div>
        <button className="btn-primary" data-testid="lookup-button" onClick={search}>
          Tra cứu
        </button>
      </div>
      {error && (
        <p data-testid="lookup-error" className="form-error">
          {error}
        </p>
      )}
      {orders !== null && orders.length === 0 && (
        <p data-testid="lookup-empty" className="empty panel">
          Không tìm thấy đơn hàng nào với số này.
        </p>
      )}
      {orders !== null && orders.length > 0 && (
        <table data-testid="lookup-order-table">
          <thead>
            <tr>
              <th>Mã đơn</th>
              <th>Khách hàng</th>
              <th>Tổng</th>
              <th>Trạng thái</th>
              <th>Ngày tạo</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((o) => (
              <tr key={o.id} data-testid={`lookup-row-${o.code}`}>
                <td className="mono">{o.code}</td>
                <td>{o.customer_name}</td>
                <td className="mono">{formatVnd(o.total)}</td>
                <td>{o.status}</td>
                <td className="mono">{new Date(o.created_at).toLocaleString("vi-VN")}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
