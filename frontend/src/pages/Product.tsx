import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getProduct } from "../api";
import { useCart } from "../cart";
import { CATEGORY_NAME, GRADE_MEANING, imageUrl } from "../lib/format";
import type { Product as ProductType } from "../types";
import GradeBadge from "../components/GradeBadge";
import { BatteryFull } from "../components/Battery";
import Money from "../components/Money";

const GRADE_VI: Record<string, string> = {
  A: "Như mới",
  B: "Ít dấu sử dụng",
  C: "Có dấu sử dụng rõ",
  Parts: "Lấy linh kiện",
};

export default function ProductPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { add } = useCart();
  const [product, setProduct] = useState<ProductType | null>(null);
  const [qty, setQty] = useState(1);
  const [error, setError] = useState("");

  useEffect(() => {
    setQty(1);
    setProduct(null);
    setError("");
    getProduct(id!)
      .then(setProduct)
      .catch((e) => setError(e.message));
  }, [id]);

  if (error)
    return (
      <div className="empty" role="alert">
        <span className="empty-icon" aria-hidden="true">!</span>
        Không tải được thiết bị này. {error}
      </div>
    );
  if (!product)
    return (
      <div className="skeleton-grid" aria-label="Đang tải thiết bị">
        <div className="skeleton-card" style={{ gridColumn: "1 / -1" }}>
          <div className="skeleton sk-img" />
          <div className="skeleton sk-line" />
          <div className="skeleton sk-line short" />
        </div>
      </div>
    );

  const soldOut = product.stock <= 0;

  return (
    <article>
      <button
        className="btn-secondary"
        data-testid="product-back"
        onClick={() => navigate("/")}
        style={{ marginBottom: 20 }}
      >
        ← Về cửa hàng
      </button>
      <div className="product-detail">
        <div>
          <div className="product-photo">
            <img
              src={imageUrl(product.image)}
              alt={product.name}
              style={{ objectFit: "cover" }}
            />
          </div>
          <section className="panel" style={{ marginTop: 24 }}>
            <h3>Về thiết bị này</h3>
            <p style={{ marginBottom: 0, color: "var(--midnight-soft)" }}>
              {product.description}
            </p>
          </section>
        </div>

        <div className="buy-box panel">
          <div>
            <span className="product-category">
              {CATEGORY_NAME[product.category] ?? product.category}
            </span>
            <h2 className="page-title" style={{ marginBottom: 8 }}>
              {product.name}
            </h2>
          </div>
          <p className="price-xl" data-testid="product-price">
            <Money value={product.price} />
          </p>

          <ul className="spec-list">
            <li>
              <span className="label">Cấp tình trạng</span>
              <span>
                <GradeBadge grade={product.grade} />{" "}
                <span style={{ color: "var(--midnight-soft)", fontSize: 13 }}>
                  {GRADE_VI[product.grade] ?? GRADE_MEANING[product.grade]}
                </span>
              </span>
            </li>
            <li>
              <span className="label">Độ khỏe pin</span>
              <span>
                {product.battery === null ? (
                  "—"
                ) : (
                  <BatteryFull value={product.battery} />
                )}
              </span>
            </li>
            <li>
              <span className="label">Tình trạng kho</span>
              <span className="mono">
                {soldOut ? (
                  <span className="chip chip-out">Hết hàng</span>
                ) : (
                  `Còn ${product.stock}`
                )}
              </span>
            </li>
          </ul>

          {soldOut ? (
            <p data-testid="sold-out" className="sold-out" style={{ textAlign: "center" }}>
              Sold out
            </p>
          ) : (
            <>
              <div className="qty-controls" style={{ gap: 12 }}>
                <label htmlFor="qty" style={{ margin: 0 }}>
                  Số lượng
                </label>
                <button
                  data-testid="product-qty-minus"
                  aria-label="Giảm số lượng"
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                >
                  −
                </button>
                <span data-testid="product-qty" className="mono" style={{ minWidth: 20, textAlign: "center" }}>
                  {qty}
                </span>
                <button
                  data-testid="product-qty-plus"
                  aria-label="Tăng số lượng"
                  onClick={() => setQty((q) => Math.min(product.stock, q + 1))}
                >
                  +
                </button>
              </div>
              <button
                data-testid="product-add-to-cart"
                className="btn-primary"
                onClick={() => add(product.id, qty)}
              >
                Thêm vào giỏ
              </button>
            </>
          )}
        </div>
      </div>
    </article>
  );
}
