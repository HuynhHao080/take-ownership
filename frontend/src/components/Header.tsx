import { Link, NavLink } from "react-router-dom";
import { useCart } from "../cart";

const navClass = ({ isActive }: { isActive: boolean }) =>
  isActive ? "active" : undefined;

export default function Header() {
  const { count } = useCart();

  return (
    <>
      <a className="skip-link" href="#main">
        Tới nội dung chính
      </a>
      <header className="site-header">
        <div className="container">
          <h1 className="site-title">
            <Link data-testid="header-store-link" to="/">
              Take <span>Ownership</span>
            </Link>
          </h1>
          <nav className="header-nav" aria-label="Điều hướng chính">
            <NavLink data-testid="header-compare-link" to="/compare" className={navClass}>
              So sánh
            </NavLink>
            <NavLink data-testid="header-lookup-link" to="/lookup" className={navClass}>
              Tra cứu
            </NavLink>
            <a data-testid="header-admin-link" href="/admin/products">
              Quản lý
            </a>
            <Link
              data-testid="header-cart-link"
              className="cart-link"
              to="/cart"
              aria-label={`Giỏ hàng, ${count} sản phẩm`}
            >
              Giỏ hàng
              <span data-testid="header-cart-count" className="cart-count">
                {count}
              </span>
            </Link>
          </nav>
        </div>
      </header>
    </>
  );
}
