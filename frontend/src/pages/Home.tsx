import { useEffect, useState } from "react";
import { listProducts } from "../api";
import { CATEGORY_NAME } from "../lib/format";
import { filterProducts, type Filters } from "../lib/shop";
import type { Product } from "../types";
import ProductCard from "../components/ProductCard";

function SkeletonGrid() {
  return (
    <div className="skeleton-grid" aria-label="Đang tải thiết bị">
      {Array.from({ length: 8 }).map((_, i) => (
        <div className="skeleton-card" key={i}>
          <div className="skeleton sk-img" />
          <div className="skeleton sk-line" />
          <div className="skeleton sk-line short" />
        </div>
      ))}
    </div>
  );
}

export default function Home() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState<Filters>({
    search: "",
    category: "",
    grade: "",
    sort: "",
  });
  const [error, setError] = useState("");

  useEffect(() => {
    listProducts()
      .then((all) => {
        setProducts(all);
        setLoading(false);
      })
      .catch((e) => {
        setError(e.message);
        setLoading(false);
      });
  }, []);

  const shown = filterProducts(products, filters);

  return (
    <div>
      <section className="hero" aria-labelledby="hero-title">
        <p className="hero-eyebrow">Thiết bị tân trang, minh bạch</p>
        <h2 id="hero-title">
          Biết rõ bạn mua gì, từ khi mở hộp.
        </h2>
        <p>
          Mỗi laptop, điện thoại và máy tính bảng tại Take Ownership đều được
          kiểm định, hiện rõ cấp độ tình trạng và độ khỏe pin. Không đoán
          mò, không bất ngờ.
        </p>
        <div className="hero-actions">
          <a className="btn-primary" href="#catalog">
            Xem thiết bị
          </a>
        </div>
        <div className="hero-facts">
          <div className="hero-fact">
            <strong>4</strong>
            <span>cấp tình trạng từ A đến Parts</span>
          </div>
          <div className="hero-fact">
            <strong>0–100%</strong>
            <span>độ khỏe pin, ghi trên từng thiết bị</span>
          </div>
          <div className="hero-fact">
            <strong>10</strong>
            <span>thiết bị đã kiểm định, trong kho hoặc theo đặt hàng</span>
          </div>
        </div>
      </section>

      <section id="catalog" aria-labelledby="catalog-title">
        <h2 className="page-title" id="catalog-title" style={{ marginTop: 48 }}>
          Thiết bị đã tân trang
        </h2>
        <div className="toolbar" role="search">
          <input
            data-testid="home-search-input"
            placeholder="Tìm theo tên thiết bị…"
            aria-label="Tìm theo tên"
            value={filters.search}
            onChange={(e) => setFilters({ ...filters, search: e.target.value })}
          />
          <select
            data-testid="home-category-select"
            aria-label="Lọc theo loại"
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
            aria-label="Lọc theo grade"
            value={filters.grade}
            onChange={(e) => setFilters({ ...filters, grade: e.target.value })}
          >
            <option value="">Tất cả grade</option>
            <option value="A">A — Như mới</option>
            <option value="B">B — Ít sử dụng</option>
            <option value="C">C — Có dấu sử dụng</option>
            <option value="Parts">Parts — Lấy linh kiện</option>
          </select>
          <select
            data-testid="home-sort-select"
            aria-label="Sắp xếp"
            value={filters.sort}
            onChange={(e) =>
              setFilters({ ...filters, sort: e.target.value as Filters["sort"] })
            }
          >
            <option value="">Mặc định</option>
            <option value="price-asc">Giá tăng dần</option>
            <option value="price-desc">Giá giảm dần</option>
            <option value="battery-desc">Pin cao nhất</option>
          </select>
        </div>

        {error && <p className="form-error" role="alert">{error}</p>}

        {!error && (
          <p className="result-count" aria-live="polite">
            {loading
              ? "Đang tải danh sách thiết bị…"
              : `${shown.length} thiết bị`}
          </p>
        )}

        {loading ? (
          <SkeletonGrid />
        ) : (
          <div className="product-grid" data-testid="home-product-grid">
            {shown.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        )}

        {shown.length === 0 && !error && !loading && (
          <div className="empty">
            <span className="empty-icon" aria-hidden="true">
              ∅
            </span>
            Không có thiết bị nào khớp bộ lọc hiện tại.
          </div>
        )}
      </section>
    </div>
  );
}
