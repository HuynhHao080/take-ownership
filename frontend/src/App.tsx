import { Navigate, Route, Routes } from "react-router-dom";
import Header from "./components/Header";
import Home from "./pages/Home";
import ProductPage from "./pages/Product";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import Confirmation from "./pages/Confirmation";
import AdminProducts from "./pages/AdminProducts";
import AdminOrders from "./pages/AdminOrders";
import AdminOverview from "./pages/AdminOverview";
import Lookup from "./pages/Lookup";
import Compare from "./pages/Compare";

export default function App() {
  return (
    <div className="app-shell">
      <Header />
      <main id="main" className="page-wrap">
        <div className="container">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/product/:id" element={<ProductPage />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route path="/confirmation" element={<Confirmation />} />
            <Route path="/admin" element={<Navigate to="/admin/products" replace />} />
            <Route path="/admin/products" element={<AdminProducts />} />
            <Route path="/admin/orders" element={<AdminOrders />} />
            <Route path="/admin/overview" element={<AdminOverview />} />
            <Route path="/lookup" element={<Lookup />} />
            <Route path="/compare" element={<Compare />} />
          </Routes>
        </div>
      </main>
      <footer className="site-footer">
        <div className="container">
          <p>
            Take <span style={{ color: "var(--sea-green)" }}>Ownership</span> —
            thiết bị tân trang, minh bạch tình trạng.
          </p>
          <p className="mono" style={{ opacity: 0.7 }}>
            Giá bằng VND. Vận chuyển miễn phí từ 500.000 ₫.
          </p>
        </div>
      </footer>
    </div>
  );
}
