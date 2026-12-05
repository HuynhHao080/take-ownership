import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getProduct } from "../api";
import { useCart } from "../cart";
import { CATEGORY_NAME, GRADE_MEANING, imageUrl } from "../lib/format";
import type { Product as ProductType } from "../types";
import GradeBadge from "../components/GradeBadge";
import { BatteryFull } from "../components/Battery";
import Money from "../components/Money";

export default function ProductPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { add } = useCart();
  const [product, setProduct] = useState<ProductType | null>(null);
  const [qty, setQty] = useState(1);
  const [error, setError] = useState("");

  useEffect(() => {
    setQty(1);
    getProduct(id!)
      .then(setProduct)
      .catch((e) => setError(e.message));
  }, [id]);

  if (error) return <p className="form-error">{error}</p>;
  if (!product) return <p className="empty">Đang tải...</p>;

  const soldOut = product.stock <= 0;

  return (
    <div className="panel" style={{ display: "grid", gap: "14px" }}>
      <div style={{ display: "flex", gap: "24px", flexWrap: "wrap" }}>
        <img
          src={imageUrl(product.image)}
          alt={product.name}
          style={{ width: 320, borderRadius: 12, objectFit: "cover" }}
        />
        <div style={{ flex: 1, minWidth: 260 }}>
          <h2 className="page-title">{product.name}</h2>
          <p className="mono">{CATEGORY_NAME[product.category]}</p>
          <div className="product-meta">
            <GradeBadge grade={product.grade} />
            <span>{GRADE_MEANING[product.grade]}</span>
          </div>
          {product.battery !== null && (
            <div style={{ margin: "12px 0" }}>
              <BatteryFull value={product.battery} />
            </div>
          )}
          <p>Tồn kho: {product.stock}</p>
          <p style={{ fontSize: 22 }}>
            <Money value={product.price} />
          </p>
        </div>
      </div>
      <p>{product.description}</p>
      {!soldOut ? (
        <div className="qty-controls">
          <label htmlFor="qty">Số lượng</label>
          <button
            data-testid="product-qty-minus"
            onClick={() => setQty((q) => Math.max(1, q - 1))}
          >
            −
          </button>
          <span data-testid="product-qty" className="mono">
            {qty}
          </span>
          <button
            data-testid="product-qty-plus"
            onClick={() =>
              setQty((q) => Math.min(product.stock, q + 1))
            }
          >
            +
          </button>
          <button
            data-testid="product-add-to-cart"
            className="btn-primary"
            onClick={() => add(product.id, qty)}
          >
            Thêm vào giỏ
          </button>
        </div>
      ) : (
        <p data-testid="sold-out" className="sold-out" style={{ width: 100 }}>
          Sold out
        </p>
      )}
      <button
        className="btn-secondary"
        data-testid="product-back"
        onClick={() => navigate("/")}
      >
        ← Về cửa hàng
      </button>
    </div>
  );
}
