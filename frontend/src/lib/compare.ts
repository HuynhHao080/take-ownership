import type { Product } from "../types";

export const GRADE_ORDER: Record<string, number> = { A: 3, B: 2, C: 1, Parts: 0 };

/** Score for one comparison axis; higher is better. */
export type Axis = {
  label: string;
  numeric: (p: Product) => number;
};

export const AXES: Axis[] = [
  { label: "Giá", numeric: (p) => -p.price }, // lower price is better
  { label: "Cấp tình trạng", numeric: (p) => GRADE_ORDER[p.grade] ?? 0 },
  { label: "Độ khỏe pin", numeric: (p) => p.battery ?? -1 },
  { label: "Tình trạng kho", numeric: (p) => p.stock },
];

/** Number of axes where `a` beats `b`, and where `b` beats `a`. */
export function scorePair(a: Product, b: Product): { aWins: number; bWins: number } {
  let aWins = 0;
  let bWins = 0;
  for (const axis of AXES) {
    const va = axis.numeric(a);
    const vb = axis.numeric(b);
    if (va > vb) aWins++;
    else if (vb > va) bWins++;
  }
  return { aWins, bWins };
}

/** Which device wins each axis, for highlighting: true = a, false = b, null = tie. */
export function axisWinners(a: Product, b: Product): (boolean | null)[] {
  return AXES.map((axis) => {
    const va = axis.numeric(a);
    const vb = axis.numeric(b);
    if (va > vb) return true;
    if (vb > va) return false;
    return null;
  });
}

export function compareAdvice(
  a: Product,
  b: Product,
  wins?: { aWins: number; bWins: number }
): string {
  if (a.id === b.id)
    return "Hai thiết bị giống nhau. Chọn hai thiết bị khác để so sánh.";
  const { aWins, bWins } = wins ?? scorePair(a, b);
  if (aWins > bWins)
    return `${a.name} có giá, tình trạng, pin và sẵn có tốt hơn ở phần nhiều tiêu chí.`;
  if (bWins > aWins)
    return `${b.name} có giá, tình trạng, pin và sẵn có tốt hơn ở phần nhiều tiêu chí.`;
  return "Hai thiết bị ngang nhau về giá, tình trạng và pin. Chọn theo nhu cầu sử dụng của bạn.";
}
