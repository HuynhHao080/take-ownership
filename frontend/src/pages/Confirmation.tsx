import { Link, useLocation } from "react-router-dom";
import { formatVnd } from "../lib/format";

export default function Confirmation() {
  const { state } = useLocation() as {
    state?: { code: string; total: number };
  };

  return (
    <div className="panel success-box" role="status">
      <span className="success-mark" aria-hidden="true">
        ✓
      </span>
      <h2 className="page-title" style={{ marginBottom: 0 }}>
        Đặt hàng thành công
      </h2>
      <p style={{ marginBottom: 0, color: "var(--midnight-soft)" }}>
        Cảm ơn bạn. Chúng tôi sẽ liên hệ qua số điện thoại bạn đã cung cấp để
        xác nhận giao hàng.
      </p>
      <p style={{ margin: "8px 0 0" }}>Mã đơn hàng của bạn:</p>
      <p className="code" data-testid="confirmation-code">
        {state?.code ?? "—"}
      </p>
      <p style={{ margin: 0 }}>
        Tổng cộng:{" "}
        <strong className="mono" data-testid="confirmation-total">
          {formatVnd(state?.total ?? 0)}
        </strong>
      </p>
      <div style={{ display: "flex", gap: 12, marginTop: 8, flexWrap: "wrap", justifyContent: "center" }}>
        <Link to="/" className="btn-primary">
          Tiếp tục mua sắm
        </Link>
        <Link to="/lookup" className="btn-secondary">
          Kiểm tra trạng thái
        </Link>
      </div>
    </div>
  );
}
