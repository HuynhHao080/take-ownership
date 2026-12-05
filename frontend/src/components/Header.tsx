import { Link } from "react-router-dom";
import { useCart } from "../cart";

export default function Header() {
  const { count } = useCart();

  return (
    <header className="site-header">
      <div className="container">
        <h1 className="site-title">
          Take <span>Ownership</span>
        </h1>
        <nav className="header-nav">
          <a data-testid="header-store-link" href="/">
            Cửa hàng
          </a>
          <Link data-testid="header-compare-link" to="/compare">
            So sánh
          </Link>
          <Link data-testid="header-lookup-link" to="/lookup">
            Tra cứu
          </Link>
          <a data-testid="header-admin-link" href="/admin/products">
            Quản lý
          </a>
          <Link data-testid="header-cart-link" className="cart-link" to="/cart">
            Giỏ hàng
            <span data-testid="header-cart-count" className="cart-count">
              {count}
            </span>
          </Link>
        </nav>
      </div>
    </header>
  );
}
