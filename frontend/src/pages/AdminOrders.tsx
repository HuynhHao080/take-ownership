import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { listOrders, setOrderStatus } from "../api";
import { formatVnd } from "../lib/format";
import type { OrderSummary } from "../types";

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

export default function AdminOrders() {
  const [orders, setOrders] = useState<OrderSummary[]>([]);

  function refresh() {
    listOrders().then(setOrders).catch(() => {});
  }

  useEffect(() => {
    refresh();
  }, []);

  async function change(id: number, status: string) {
    await setOrderStatus(id, status).catch(() => {});
    refresh();
  }

  return (
    <div>
      <div className="admin-tabs">
        <Link to="/admin/products">Sản phẩm</Link>
        <Link to="/admin/orders" className="active">
          Đơn hàng
        </Link>
        <Link to="/admin/overview">Tổng quan</Link>
      </div>
      <h2 className="page-title">Đơn hàng</h2>
      <p className="page-subtitle">Mới nhất trước. Đổi trạng thái trực tiếp.</p>
      {orders.length === 0 ? (
        <div className="empty">
          <span className="empty-icon" aria-hidden="true">/</span>
          Chưa có đơn hàng nào.
        </div>
      ) : (
        <div className="table-wrap">
          <table data-testid="admin-order-table">
            <thead>
              <tr>
                <th>Mã đơn</th>
                <th>Khách hàng</th>
                <th>Điện thoại</th>
                <th>Tổng</th>
                <th>Trạng thái</th>
                <th>Ngày tạo</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((o) => (
                <tr key={o.id} data-testid={`admin-order-row-${o.code}`}>
                  <td className="mono" style={{ fontWeight: 600 }}>
                    {o.code}
                  </td>
                  <td>{o.customer_name}</td>
                  <td className="mono">{o.phone}</td>
                  <td className="mono">{formatVnd(o.total)}</td>
                  <td>
                    <select
                      data-testid={`admin-order-status-${o.code}`}
                      value={o.status}
                      onChange={(e) => change(o.id, e.target.value)}
                      aria-label={`Trạng thái đơn ${o.code}`}
                    >
                      {Object.entries(STATUS_VI).map(([value, label]) => (
                        <option key={value} value={value}>
                          {label}
                        </option>
                      ))}
                    </select>
                  </td>
                  <td className="mono" style={{ whiteSpace: "nowrap" }}>
                    {new Date(o.created_at).toLocaleString("vi-VN")}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
