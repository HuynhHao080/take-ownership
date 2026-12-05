import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { listProducts, quote } from "../api";
import { useCart } from "../cart";
import { imageUrl, formatVnd } from "../lib/format";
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

  return (
    <div>
      <h2 className="page-title">Giỏ hàng</h2>
      {items.length === 0 ? (
        <p className="empty panel">Giỏ hàng đang trống.</p>
      ) : (
        <div className="panel">
          {items.map((line) => {
            const p = byId.get(line.productId);
            return (
              <div
                className="cart-line"
                key={line.productId}
                data-testid={`cart-line-${line.productId}`}
              >
                <img src={imageUrl(p?.image)} alt={p?.name ?? ""} />
                <div style={{ flex: 1 }}>
                  <div data-testid={`cart-name-${line.productId}`}>
                    {p?.name ?? line.productId}
                  </div>
                  <span className="mono">{formatVnd(p?.price ?? 0)}</span>
                </div>
                <div className="qty-controls">
                  <button
                    data-testid={`cart-qty-minus-${line.productId}`}
                    onClick={() =>
                      setQuantity(line.productId, line.quantity - 1)
                    }
                  >
                    −
                  </button>
                  <span data-testid={`cart-qty-${line.productId}`} className="mono">
                    {line.quantity}
                  </span>
                  <button
                    data-testid={`cart-qty-plus-${line.productId}`}
                    onClick={() =>
                      setQuantity(
                        line.productId,
                        Math.min(p?.stock ?? line.quantity + 1, line.quantity + 1)
                      )
                    }
                  >
                    +
                  </button>
                </div>
                <span className="mono">
                  {formatVnd((p?.price ?? 0) * line.quantity)}
                </span>
                <button
                  className="btn-danger"
                  data-testid={`cart-remove-${line.productId}`}
                  onClick={() => remove(line.productId)}
                >
                  Xóa
                </button>
              </div>
            );
          })}
          <div className="totals" data-testid="cart-totals">
            {totals ? (
              <>
                <span>Tạm tính: {formatVnd(totals.subtotal)}</span>
                <span>
                  Phí vận chuyển:{" "}
                  {totals.shipping_fee === 0
                    ? "Miễn phí"
                    : formatVnd(totals.shipping_fee)}
                </span>
                <span className="grand">
                  Tổng cộng: {formatVnd(totals.total)}
                </span>
              </>
            ) : (
              <span>Đang tính...</span>
            )}
          </div>
          <p>
            <Link className="btn-primary" to="/checkout" data-testid="cart-checkout-link"
              style={{ display: "inline-block", marginTop: 16 }}>
              Đặt hàng
            </Link>
          </p>
        </div>
      )}
    </div>
  );
}
