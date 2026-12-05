import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { adminOverview, type Overview } from "../api";
import { CATEGORY_NAME } from "../lib/format";
import Money from "../components/Money";
import GradeBadge from "../components/GradeBadge";

export default function AdminOverview() {
  const [data, setData] = useState<Overview | null>(null);

  useEffect(() => {
    adminOverview().then(setData).catch(() => {});
  }, []);

  return (
    <div>
      <div className="admin-tabs">
        <Link to="/admin/products">Sản phẩm</Link>
        <Link to="/admin/orders">Đơn hàng</Link>
        <Link to="/admin/overview" className="active">
          Tổng quan
        </Link>
      </div>
      <h2 className="page-title">Tổng quan</h2>
      {!data ? (
        <p className="empty panel">Đang tải…</p>
      ) : (
        <>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
              gap: 16,
            }}
          >
            <div className="panel" data-testid="overview-revenue">
              <h3>Doanh thu</h3>
              <p>
                <Money value={data.revenue} />
              </p>
              <p className="mono">Đơn chưa hủy, phí ship tính vào.</p>
            </div>
            <div className="panel" data-testid="overview-order-count">
              <h3>Số đơn hàng</h3>
              <p className="mono">{data.order_count}</p>
            </div>
            <div className="panel" data-testid="overview-low-stock-count">
              <h3>Sắp hết hàng</h3>
              <p className="mono">{data.low_stock.length}</p>
              <p className="mono">Tồn kho ≤ 3.</p>
            </div>
          </div>
          <h3 style={{ marginTop: 24 }}>Thiết bị sắp hết</h3>
          {data.low_stock.length === 0 ? (
            <p className="empty panel">Không có thiết bị nào sắp hết.</p>
          ) : (
            <table data-testid="overview-low-stock-table">
              <thead>
                <tr>
                  <th>Tên</th>
                  <th>Loại</th>
                  <th>Grade</th>
                  <th>Giá</th>
                  <th>Tồn</th>
                </tr>
              </thead>
              <tbody>
                {data.low_stock.map((p) => (
                  <tr key={p.id} data-testid={`overview-low-${p.id}`}>
                    <td>{p.name}</td>
                    <td>{CATEGORY_NAME[p.category]}</td>
                    <td>
                      <GradeBadge grade={p.grade} />
                    </td>
                    <td>
                      <Money value={p.price} />
                    </td>
                    <td className="mono">{p.stock}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </>
      )}
    </div>
  );
}
