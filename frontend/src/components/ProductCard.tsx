import { Link } from "react-router-dom";
import type { Product } from "../types";
import { imageUrl } from "../lib/format";
import GradeBadge from "./GradeBadge";
import { BatteryPercent } from "./Battery";
import Money from "./Money";

export default function ProductCard({ product }: { product: Product }) {
  const soldOut = product.stock <= 0;
  return (
    <div className="card product-panel" data-testid={`product-card-${product.id}`}>
      <Link to={`/product/${product.id}`}>
        <img src={imageUrl(product.image)} alt={product.name} />
      </Link>
      <h3>
        <Link to={`/product/${product.id}`} data-testid={`product-name-${product.id}`}>
          {product.name}
        </Link>
      </h3>
      <div className="product-meta">
        <GradeBadge grade={product.grade} />
        <BatteryPercent value={product.battery} />
      </div>
      <div className="product-meta">
        <Money value={product.price} />
        {soldOut && (
          <span data-testid="sold-out" className="sold-out">
            Sold out
          </span>
        )}
      </div>
    </div>
  );
}
