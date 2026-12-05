import { useEffect, useState } from "react";
import { listProducts } from "../api";
import { CATEGORY_NAME } from "../lib/format";
import { filterProducts, type Filters } from "../lib/shop";
import type { Product } from "../types";
import ProductCard from "../components/ProductCard";

export default function Home() {
  const [products, setProducts] = useState<Product[]>([]);
  const [filters, setFilters] = useState<Filters>({
    search: "",
    category: "",
    grade: "",
    sort: "",
  });
  const [error, setError] = useState("");

  useEffect(() => {
    listProducts()
      .then(setProducts)
      .catch((e) => setError(e.message));
  }, []);

  const shown = filterProducts(products, filters);

  return (
    <div>
      <h2 className="page-title">Thiết bị đã tân trang</h2>
      <p>
        Mỗi thiết bị hiện rõ cấp độ (grade) và độ khỏe pin, để bạn biết chính
        xác mình mua gì.
      </p>
      <div className="toolbar" role="search">
        <input
          data-testid="home-search-input"
          placeholder="Tìm theo tên..."
          value={filters.search}
          onChange={(e) => setFilters({ ...filters, search: e.target.value })}
        />
        <select
          data-testid="home-category-select"
          value={filters.category}
          onChange={(e) => setFilters({ ...filters, category: e.target.value })}
        >
          <option value="">Tất cả loại</option>
          {Object.entries(CATEGORY_NAME).map(([slug, name]) => (
            <option key={slug} value={slug}>
              {name}
            </option>
          ))}
        </select>
        <select
          data-testid="home-grade-select"
          value={filters.grade}
          onChange={(e) => setFilters({ ...filters, grade: e.target.value })}
        >
          <option value="">Tất cả grade</option>
          <option value="A">A</option>
          <option value="B">B</option>
          <option value="C">C</option>
          <option value="Parts">Parts</option>
        </select>
        <select
          data-testid="home-sort-select"
          value={filters.sort}
          onChange={(e) =>
            setFilters({ ...filters, sort: e.target.value as Filters["sort"] })
          }
        >
          <option value="">Mặc định</option>
          <option value="price-asc">Giá tăng</option>
          <option value="price-desc">Giá giảm</option>
          <option value="battery-desc">Pin cao nhất</option>
        </select>
      </div>
      {error && <p className="form-error">{error}</p>}
      <div className="product-grid" data-testid="home-product-grid">
        {shown.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
      {shown.length === 0 && !error && (
        <p className="empty">Không có thiết bị nào khớp.</p>
      )}
    </div>
  );
}
