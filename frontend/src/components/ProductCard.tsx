import { Link } from "react-router-dom";
import type { Product } from "../types";
import { imageUrl, CATEGORY_NAME } from "../lib/format";
import GradeBadge from "./GradeBadge";
import { BatteryPercent } from "./Battery";
import Money from "./Money";

export default function ProductCard({ product }: { product: Product }) {
  const soldOut = product.stock <= 0;
  return (
    <div className="product-panel" data-testid={`product-card-${product.id}`}>
      <div className="product-figure">
        <Link to={`/product/${product.id}`} aria-label={product.name}>
          <img src={imageUrl(product.image)} alt={product.name} loading="lazy" />
        </Link>
        {soldOut && (
          <span data-testid="sold-out" className="sold-out product-flag">
            Sold out
          </span>
        )}
      </div>
      <div className="product-body">
        <span className="product-category">
          {CATEGORY_NAME[product.category] ?? product.category}
        </span>
        <h3>
          <Link to={`/product/${product.id}`} data-testid={`product-name-${product.id}`}>
            {product.name}
          </Link>
        </h3>
        <div className="product-meta">
          <GradeBadge grade={product.grade} />
          <BatteryPercent value={product.battery} />
        </div>
        <div className="product-foot">
          <Money value={product.price} />
          {soldOut && (
            <span data-testid="sold-out-card" className="sold-out">
              Sold out
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
