import { Link, useLocation } from "react-router-dom";
import { formatVnd } from "../lib/format";

export default function Confirmation() {
  const { state } = useLocation() as {
    state?: { code: string; total: number };
  };

  return (
    <div className="panel success-box">
      <h2 className="page-title">Đặt hàng thành công</h2>
      <p>Cảm ơn bạn. Mã đơn hàng của bạn:</p>
      <p className="code" data-testid="confirmation-code">
        {state?.code ?? "—"}
      </p>
      <p>
        Tổng cộng:{" "}
        <strong className="mono" data-testid="confirmation-total">
          {formatVnd(state?.total ?? 0)}
        </strong>
      </p>
      <p style={{ marginTop: 20 }}>
        <Link to="/" className="btn-primary" style={{ display: "inline-block" }}>
          Tiếp tục mua sắm
        </Link>
      </p>
    </div>
  );
}
