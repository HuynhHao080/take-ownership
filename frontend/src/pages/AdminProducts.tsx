import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { deleteProduct, listImages, listProducts, saveProduct } from "../api";
import { CATEGORY_NAME, imageUrl } from "../lib/format";
import type { Product } from "../types";
import GradeBadge from "../components/GradeBadge";
import Money from "../components/Money";

interface Draft {
  id: string;
  name: string;
  category: string;
  grade: string;
  battery: string; // "" = none
  price: string;
  stock: string;
  description: string;
  image: string;
}

const BLANK: Draft = {
  id: "",
  name: "",
  category: "laptop",
  grade: "A",
  battery: "",
  price: "",
  stock: "",
  description: "",
  image: "",
};

export default function AdminProducts() {
  const [products, setProducts] = useState<Product[]>([]);
  const [images, setImages] = useState<string[]>([]);
  const [draft, setDraft] = useState<Draft | null>(null);
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<string[]>([]);

  const refresh = useCallback(() => {
    listProducts().then(setProducts).catch(() => {});
  }, []);

  useEffect(() => {
    refresh();
    listImages().then(setImages).catch(() => {});
  }, [refresh]);

  function edit(p: Product) {
    setErrors([]);
    setMessage("");
    setDraft({
      id: p.id,
      name: p.name,
      category: p.category,
      grade: p.grade,
      battery: p.battery === null ? "" : String(p.battery),
      price: String(p.price),
      stock: String(p.stock),
      description: p.description,
      image: p.image ?? "",
    });
  }

  async function save() {
    if (!draft) return;
    const battery =
      draft.battery === "" ? null : Number.parseInt(draft.battery, 10);
    const payload: Product = {
      id: draft.id,
      name: draft.name,
      category: draft.category,
      grade: draft.grade,
      battery,
      price: Number.parseInt(draft.price || "0", 10),
      stock: Number.parseInt(draft.stock || "0", 10),
      description: draft.description,
      image: draft.image || null,
    };
    try {
      await saveProduct(payload);
      setDraft(null);
      setMessage("Đã lưu.");
      refresh();
    } catch (err) {
      setErrors([err instanceof Error ? err.message : "Lưu thất bại."]);
    }
  }

  async function remove(p: Product) {
    const ok = window.confirm(`Xóa "${p.name}"? Không thể hoàn tác.`);
    if (!ok) return;
    await deleteProduct(p.id).catch(() => {});
    refresh();
  }

  return (
    <div>
      <div className="admin-tabs">
        <Link to="/admin/products" className="active">
          Sản phẩm
        </Link>
        <Link to="/admin/orders">Đơn hàng</Link>
        <Link to="/admin/overview">Tổng quan</Link>
      </div>
      <h2 className="page-title">Sản phẩm</h2>
      {message && (
        <p className="mono" role="status" style={{ color: "var(--sea-green-ink)" }}>
          {message}
        </p>
      )}

      {draft ? (
        <div className="panel" style={{ marginBottom: 20 }}>
          <h3>{draft.id ? "Sửa sản phẩm" : "Thêm sản phẩm"}</h3>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
              gap: 12,
            }}
          >
            <div className="field">
              <label>Tên</label>
              <input
                data-testid="admin-name-input"
                value={draft.name}
                onChange={(e) => setDraft({ ...draft, name: e.target.value })}
              />
            </div>
            <div className="field">
              <label>Loại</label>
              <select
                data-testid="admin-category-select"
                value={draft.category}
                onChange={(e) => setDraft({ ...draft, category: e.target.value })}
              >
                {Object.entries(CATEGORY_NAME).map(([slug, name]) => (
                  <option key={slug} value={slug}>
                    {name}
                  </option>
                ))}
              </select>
            </div>
            <div className="field">
              <label>Grade</label>
              <select
                data-testid="admin-grade-select"
                value={draft.grade}
                onChange={(e) => setDraft({ ...draft, grade: e.target.value })}
              >
                <option value="A">A</option>
                <option value="B">B</option>
                <option value="C">C</option>
                <option value="Parts">Parts</option>
              </select>
            </div>
            <div className="field">
              <label>Pin (%)</label>
              <input
                data-testid="admin-battery-input"
                type="number"
                value={draft.battery}
                onChange={(e) => setDraft({ ...draft, battery: e.target.value })}
              />
            </div>
            <div className="field">
              <label>Giá (VND)</label>
              <input
                data-testid="admin-price-input"
                type="number"
                value={draft.price}
                onChange={(e) => setDraft({ ...draft, price: e.target.value })}
              />
            </div>
            <div className="field">
              <label>Tồn kho</label>
              <input
                data-testid="admin-stock-input"
                type="number"
                value={draft.stock}
                onChange={(e) => setDraft({ ...draft, stock: e.target.value })}
              />
            </div>
            <div className="field">
              <label>Ảnh</label>
              <select
                data-testid="admin-image-select"
                value={draft.image}
                onChange={(e) => setDraft({ ...draft, image: e.target.value })}
              >
                <option value="">(không có ảnh)</option>
                {images.map((f) => (
                  <option key={f} value={`images/${f}`}>
                    {f}
                  </option>
                ))}
              </select>
            </div>
          </div>
          <div className="field" style={{ marginTop: 8 }}>
            <label>Mô tả</label>
            <textarea
              data-testid="admin-description-input"
              rows={2}
              value={draft.description}
              onChange={(e) =>
                setDraft({ ...draft, description: e.target.value })
              }
            />
          </div>
          {errors.map((e) => (
            <p key={e} className="form-error">
              {e}
            </p>
          ))}
          <div style={{ display: "flex", gap: 10 }}>
            <button
              className="btn-primary"
              data-testid="admin-save-button"
              onClick={save}
            >
              Lưu
            </button>
            <button
              className="btn-secondary"
              data-testid="admin-cancel-button"
              onClick={() => setDraft(null)}
            >
              Hủy
            </button>
          </div>
        </div>
      ) : (
        <p>
          <button
            className="btn-primary"
            data-testid="admin-add-button"
            onClick={() => setDraft({ ...BLANK })}
          >
            + Thêm sản phẩm
          </button>
        </p>
      )}

      <div className="table-wrap">
        <table data-testid="admin-product-table">
          <thead>
            <tr>
              <th>Ảnh</th>
              <th>Tên</th>
              <th>Loại</th>
              <th>Grade</th>
              <th>Pin</th>
              <th>Giá</th>
              <th>Tồn</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {products.map((p) => (
              <tr key={p.id} data-testid={`admin-row-${p.id}`}>
                <td>
                  <img
                    src={imageUrl(p.image)}
                    alt={p.name}
                    style={{ width: 56, borderRadius: 8, display: "block" }}
                  />
                </td>
                <td style={{ fontWeight: 600 }}>{p.name}</td>
                <td>{CATEGORY_NAME[p.category]}</td>
                <td>
                  <GradeBadge grade={p.grade} />
                </td>
                <td className="mono">
                  {p.battery === null ? "—" : `${p.battery}%`}
                </td>
                <td>
                  <Money value={p.price} />
                </td>
                <td>
                  {p.stock <= 0 ? (
                    <span className="chip chip-out">{p.stock}</span>
                  ) : p.stock <= 3 ? (
                    <span className="chip chip-low">{p.stock}</span>
                  ) : (
                    <span className="mono">{p.stock}</span>
                  )}
                </td>
                <td>
                  <div style={{ display: "flex", gap: 6 }}>
                    <button
                      className="btn-secondary"
                      style={{ padding: "6px 12px" }}
                      data-testid={`admin-edit-${p.id}`}
                      onClick={() => edit(p)}
                    >
                      Sửa
                    </button>
                    <button
                      data-testid={`admin-delete-${p.id}`}
                      className="btn-danger"
                      style={{ padding: "6px 12px" }}
                      onClick={() => remove(p)}
                    >
                      Xóa
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
