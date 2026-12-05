import { useEffect, useMemo, useState } from "react";
import { listProducts } from "../api";
import type { Product } from "../types";
import GradeBadge from "../components/GradeBadge";
import Money from "../components/Money";
import { BatteryPercent } from "../components/Battery";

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

  const rows = useMemo(
    () => [
      {
        label: "Tên",
        render: (p: Product) => p.name,
      },
      {
        label: "Giá",
        render: (p: Product) => <Money value={p.price} />,
        note: (p: Product) => `price:${p.price}`,
      },
      {
        label: "Grade",
        render: (p: Product) => <GradeBadge grade={p.grade} />,
      },
      {
        label: "Pin",
        render: (p: Product) => <BatteryPercent value={p.battery} />,
      },
      {
        label: "Tình trạng",
        render: (p: Product) =>
          p.stock <= 0 ? (
            <span data-testid="sold-out" className="sold-out">
              Sold out
            </span>
          ) : (
            <span className="mono">
              Còn {p.stock}
            </span>
          ),
        note: (p: Product) => `stock:${p.stock}`,
      },
    ],
    []
  );

  return (
    <div>
      <h2 className="page-title">So sánh thiết bị</h2>
      <div className="panel" style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
        <div className="field">
          <label>Thiết bị 1</label>
          <select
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
        <div className="field">
          <label>Thiết bị 2</label>
          <select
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

      {pa && pb && (
        <table data-testid="compare-table">
          <thead>
            <tr>
              <th></th>
              <th data-testid="compare-name-a">{pa.name}</th>
              <th data-testid="compare-name-b">{pb.name}</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.label}>
                <th scope="row">{row.label}</th>
                <td>{row.render(pa)}</td>
                <td>{row.render(pb)}</td>
              </tr>
            ))}
            <tr>
              <th scope="row">Khuyến nghị</th>
              <td colSpan={2} className="mono" data-testid="compare-advice">
                {advice(pa, pb)}
              </td>
            </tr>
          </tbody>
        </table>
      )}
    </div>
  );
}

const GRADE_ORDER: Record<string, number> = { A: 3, B: 2, C: 1, Parts: 0 };

function advice(pa: Product, pb: Product): string {
  if (pa.id === pb.id) return "Hai thiết bị giống nhau, chọn thiết bị khác để so sánh.";
  // Compare on price (lower is better), grade and battery (higher is better).
  let aScore = 0;
  let bScore = 0;
  if (pa.price < pb.price) aScore++;
  else if (pb.price < pa.price) bScore++;
  const ga = GRADE_ORDER[pa.grade] ?? 0;
  const gb = GRADE_ORDER[pb.grade] ?? 0;
  if (ga > gb) aScore++;
  else if (gb > ga) bScore++;
  if ((pa.battery ?? 0) > (pb.battery ?? 0)) aScore++;
  else if ((pb.battery ?? 0) > (pa.battery ?? 0)) bScore++;
  if (pa.stock > 0 && pb.stock <= 0) aScore++;
  else if (pb.stock > 0 && pa.stock <= 0) bScore++;
  if (aScore > bScore) return `${pa.name} phù hợp hơn: giá, grade, pin và sẵn có tốt hơn.`;
  if (bScore > aScore) return `${pb.name} phù hợp hơn: giá, grade, pin và sẵn có tốt hơn.`;
  return "Hai thiết bị ngang nhau về giá, grade và pin; chọn theo nhu cầu.";
}
