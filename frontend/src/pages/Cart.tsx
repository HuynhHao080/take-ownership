import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { listProducts, quote } from "../api";
import { useCart } from "../cart";
import { imageUrl, formatVnd, CATEGORY_NAME } from "../lib/format";
import type { Product } from "../types";
import type { Quote } from "../types";

export default function Cart() {
  const { items, setQuantity, remove } = useCart();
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
  const unitCount = items.reduce((n, l) => n + l.quantity, 0);

  if (items.length === 0) {
    return (
      <div>
        <h2 className="page-title">Giỏ hàng</h2>
        <div className="empty">
          <span className="empty-icon" aria-hidden="true">/</span>
          Giỏ hàng đang trống.
          <p style={{ marginTop: 16 }}>
            <Link className="btn-primary" to="/">
              Xem thiết bị
            </Link>
          </p>
        </div>
      </div>
    );
  }

  return (
    <div>
      <h2 className="page-title">Giỏ hàng</h2>
      <p className="page-subtitle">
        {unitCount} sản phẩm trong giỏ. Vận chuyển miễn phí từ 500.000 ₫.
      </p>
      <div className="cart-layout">
        <div className="panel">
          {items.map((line) => {
            const p = byId.get(line.productId);
            const maxed = (p?.stock ?? 1) <= line.quantity;
            return (
              <div
                className="cart-line"
                key={line.productId}
                data-testid={`cart-line-${line.productId}`}
              >
                <img src={imageUrl(p?.image)} alt={p?.name ?? ""} />
                <div style={{ flex: 1, minWidth: 140 }}>
                  <div data-testid={`cart-name-${line.productId}`}>
                    {p?.name ?? line.productId}
                  </div>
                  <span style={{ fontSize: 13, color: "var(--midnight-soft)" }}>
                    {p ? CATEGORY_NAME[p.category] : ""}
                  </span>
                  <div>
                    <span className="mono" style={{ fontSize: 14 }}>
                      {formatVnd(p?.price ?? 0)}
                    </span>
                  </div>
                </div>
                <div className="qty-controls">
                  <button
                    data-testid={`cart-qty-minus-${line.productId}`}
                    aria-label="Giảm số lượng"
                    onClick={() =>
                      setQuantity(line.productId, line.quantity - 1)
                    }
                  >
                    −
                  </button>
                  <span
                    data-testid={`cart-qty-${line.productId}`}
                    className="mono"
                    style={{ minWidth: 20, textAlign: "center" }}
                  >
                    {line.quantity}
                  </span>
                  <button
                    data-testid={`cart-qty-plus-${line.productId}`}
                    aria-label="Tăng số lượng"
                    disabled={maxed}
                    title={maxed ? "Đã bằng số lượng tồn kho" : undefined}
                    onClick={() =>
                      setQuantity(
                        line.productId,
                        Math.min(
                          p?.stock ?? line.quantity + 1,
                          line.quantity + 1
                        )
                      )
                    }
                  >
                    +
                  </button>
                </div>
                <span className="mono" style={{ fontWeight: 600 }}>
                  {formatVnd((p?.price ?? 0) * line.quantity)}
                </span>
                <button
                  className="btn-danger"
                  data-testid={`cart-remove-${line.productId}`}
                  aria-label={`Xóa ${p?.name ?? "sản phẩm"} khỏi giỏ`}
                  onClick={() => remove(line.productId)}
                >
                  Xóa
                </button>
              </div>
            );
          })}
        </div>

        <aside className="cart-summary panel" aria-label="Tóm tắt đơn hàng">
          <h3>Tóm tắt đơn</h3>
          <div className="totals" data-testid="cart-totals">
            {totals ? (
              <>
                <span>
                  Tạm tính <b>{formatVnd(totals.subtotal)}</b>
                </span>
                <span>
                  Phí vận chuyển{" "}
                  <b>
                    {totals.shipping_fee === 0
                      ? "Miễn phí"
                      : formatVnd(totals.shipping_fee)}
                  </b>
                </span>
                <span className="grand">
                  Tổng cộng <b>{formatVnd(totals.total)}</b>
                </span>
              </>
            ) : (
              <span>Đang tính…</span>
            )}
          </div>
          <p style={{ marginTop: 16, marginBottom: 0 }}>
            <Link
              className="btn-primary"
              to="/checkout"
              data-testid="cart-checkout-link"
              style={{ display: "block", textAlign: "center" }}
            >
              Tiếp tục đặt hàng
            </Link>
          </p>
        </aside>
      </div>
    </div>
  );
}
