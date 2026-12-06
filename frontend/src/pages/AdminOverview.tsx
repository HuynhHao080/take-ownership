import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { adminOverview, type Overview } from "../api";
import { CATEGORY_NAME } from "../lib/format";
import Money from "../components/Money";
import GradeBadge from "../components/GradeBadge";

export default function AdminOverview() {
  const [data, setData] = useState<Overview | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    adminOverview()
      .then(setData)
      .catch((e) => setError(e.message));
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
      <p className="page-subtitle">
        Bức tranh nhanh về doanh thu và tồn kho của cửa hàng.
      </p>

      {error && <p className="form-error" role="alert">{error}</p>}

      {!data && !error && (
        <div className="kpi-grid" aria-label="Đang tải tổng quan">
          <div className="kpi">
            <span className="skeleton" style={{ height: 34, width: "60%", display: "block" }} />
          </div>
          <div className="kpi">
            <span className="skeleton" style={{ height: 34, width: "40%", display: "block" }} />
          </div>
          <div className="kpi">
            <span className="skeleton" style={{ height: 34, width: "50%", display: "block" }} />
          </div>
        </div>
      )}

      {data && (
        <>
          <div className="kpi-grid">
            <div className="kpi" data-testid="overview-revenue">
              <span className="kpi-label">Doanh thu</span>
              <span className="kpi-value">
                <Money value={data.revenue} />
              </span>
              <span className="kpi-note">Đơn chưa hủy, phí vận chuyển tính vào.</span>
            </div>
            <div className="kpi" data-testid="overview-order-count">
              <span className="kpi-label">Số đơn hàng</span>
              <span className="kpi-value">{data.order_count}</span>
              <span className="kpi-note">Tổng số đơn, kể cả đã hủy.</span>
            </div>
            <div className="kpi" data-testid="overview-low-stock-count">
              <span className="kpi-label">Thiết bị sắp hết</span>
              <span className="kpi-value">{data.low_stock.length}</span>
              <span className="kpi-note">Tồn kho ≤ 3, gồm cả hết hàng.</span>
            </div>
          </div>

          <h3>Thiết bị sắp hết</h3>
          {data.low_stock.length === 0 ? (
            <div className="empty">
              <span className="empty-icon" aria-hidden="true">✓</span>
              Không có thiết bị nào sắp hết.
            </div>
          ) : (
            <div className="table-wrap">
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
                      <td style={{ fontWeight: 600 }}>{p.name}</td>
                      <td>{CATEGORY_NAME[p.category] ?? p.category}</td>
                      <td>
                        <GradeBadge grade={p.grade} />
                      </td>
                      <td>
                        <Money value={p.price} />
                      </td>
                      <td>
                        {p.stock <= 0 ? (
                          <span className="chip chip-out">0</span>
                        ) : (
                          <span className="chip chip-low">{p.stock}</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </>
      )}
    </div>
  );
}
