import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { listOrders, setOrderStatus } from "../api";
import { formatVnd } from "../lib/format";
import type { OrderSummary } from "../types";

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
      </div>
      <h2 className="page-title">Đơn hàng</h2>
      {orders.length === 0 ? (
        <p className="empty panel">Chưa có đơn hàng nào.</p>
      ) : (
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
                <td className="mono">{o.code}</td>
                <td>{o.customer_name}</td>
                <td className="mono">{o.phone}</td>
                <td className="mono">{formatVnd(o.total)}</td>
                <td>
                  <select
                    data-testid={`admin-order-status-${o.code}`}
                    value={o.status}
                    onChange={(e) => change(o.id, e.target.value)}
                  >
                    <option>New</option>
                    <option>Shipping</option>
                    <option>Completed</option>
                    <option>Cancelled</option>
                  </select>
                </td>
                <td className="mono">
                  {new Date(o.created_at).toLocaleString("vi-VN")}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
