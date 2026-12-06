import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { listProducts } from "../api";
import type { Product } from "../types";
import { CATEGORY_NAME, imageUrl } from "../lib/format";
import { axisWinners, compareAdvice, scorePair } from "../lib/compare";
import GradeBadge from "../components/GradeBadge";
import Money from "../components/Money";
import { BatteryPercent } from "../components/Battery";

const AXI = [
  {
    label: "Giá",
    render: (p: Product) => <Money value={p.price} />,
  },
  {
    label: "Cấp tình trạng",
    render: (p: Product) => <GradeBadge grade={p.grade} />,
  },
  {
    label: "Độ khỏe pin",
    render: (p: Product) =>
      p.battery === null ? (
        <span style={{ color: "var(--midnight-soft)" }}>—</span>
      ) : (
        <BatteryPercent value={p.battery} />
      ),
  },
  {
    label: "Tình trạng kho",
    render: (p: Product) =>
      p.stock <= 0 ? (
        <span className="chip chip-out">Hết hàng</span>
      ) : p.stock <= 3 ? (
        <span className="chip chip-low">Còn {p.stock} (sắp hết)</span>
      ) : (
        <span className="mono">Còn {p.stock}</span>
      ),
  },
];

export default function Compare() {
  const [products, setProducts] = useState<Product[]>([]);
  const [a, setA] = useState("");
  const [b, setB] = useState("");

  useEffect(() => {
    listProducts().then((all) => {
      setProducts(all);
      if (all.length >= 2) {
        setA(all[0].id);
        setB(all[1].id);
      }
    });
  }, []);

  const pa = products.find((p) => p.id === a);
  const pb = products.find((p) => p.id === b);

  if (products.length < 2) {
    return (
      <div>
        <h2 className="page-title">So sánh thiết bị</h2>
        <div className="empty">
          <span className="empty-icon" aria-hidden="true">/</span>
          Cần ít nhất hai thiết bị để so sánh.
        </div>
      </div>
    );
  }

  const sameDevice = !!pa && !!pb && pa.id === pb.id;
  const winners = pa && pb && !sameDevice ? axisWinners(pa, pb) : null;
  const wins = pa && pb && !sameDevice ? scorePair(pa, pb) : { aWins: 0, bWins: 0 };
  const aIsWinner = !sameDevice && wins.aWins > wins.bWins;
  const bIsWinner = !sameDevice && wins.bWins > wins.aWins;

  return (
    <div>
      <h2 className="page-title">So sánh thiết bị</h2>
      <p className="page-subtitle">
        Chọn hai thiết bị để xem khác biệt về giá, tình trạng, pin và sẵn có.
        Ô được đánh dấu là ô tốt hơn.
      </p>

      <div className="toolbar" style={{ marginTop: 0 }}>
        <div className="field" style={{ flex: "1 1 260px", margin: 0 }}>
          <label htmlFor="compare-a">Thiết bị thứ nhất</label>
          <select
            id="compare-a"
            data-testid="compare-select-a"
            value={a}
            onChange={(e) => setA(e.target.value)}
          >
            {products.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name}
              </option>
            ))}
          </select>
        </div>
        <div className="field" style={{ flex: "1 1 260px", margin: 0 }}>
          <label htmlFor="compare-b">Thiết bị thứ hai</label>
          <select
            id="compare-b"
            data-testid="compare-select-b"
            value={b}
            onChange={(e) => setB(e.target.value)}
          >
            {products.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {sameDevice && (
        <div className="empty" style={{ marginTop: 24 }}>
          <span className="empty-icon" aria-hidden="true">=</span>
          Hai thiết bị giống nhau. Chọn hai thiết bị khác để so sánh.
        </div>
      )}

      {pa && pb && !sameDevice && (
        <>
          <div className="compare-layout" data-testid="compare-layout">
            {[pa, pb].map((p, i) => {
              const isWinner = i === 0 ? aIsWinner : bIsWinner;
              return (
                <div
                  key={p.id}
                  className={`compare-col${isWinner ? " winner" : ""}`}
                  data-testid={`compare-col-${i === 0 ? "a" : "b"}`}
                >
                  <div className="compare-head">
                    <img src={imageUrl(p.image)} alt={p.name} />
                    <div>
                      <span className="product-category">
                        {CATEGORY_NAME[p.category] ?? p.category}
                      </span>
                      <h3>
                        <Link to={`/product/${p.id}`}>{p.name}</Link>
                      </h3>
                    </div>
                  </div>
                  <ul className="compare-rows">
                    {AXI.map((axis, idx) => {
                      const aBetter = winners?.[idx] === (i === 0);
                      return (
                        <li
                          key={axis.label}
                          className={aBetter ? "better" : undefined}
                        >
                          <span className="label">{axis.label}</span>
                          <span className="value">{axis.render(p)}</span>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              );
            })}
          </div>

          <div className="compare-advice-panel">
            <span className="advice-title">Khuyến nghị</span>
            <p data-testid="compare-advice" style={{ margin: 0 }}>
              {compareAdvice(pa, pb, wins)}
            </p>
          </div>
        </>
      )}
    </div>
  );
}
