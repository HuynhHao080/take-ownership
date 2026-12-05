import type { CartLine, Product } from "../types";

export function matchesSearch(p: Product, q: string): boolean {
  return p.name.toLowerCase().includes(q.trim().toLowerCase());
}

export interface Filters {
  search: string;
  category: string; // "" = all
  grade: string; // "" = all
  sort: "" | "price-asc" | "price-desc" | "battery-desc";
}

export function filterProducts(list: Product[], f: Filters): Product[] {
  let out = list.filter((p) => (f.search ? matchesSearch(p, f.search) : true));
  if (f.category) out = out.filter((p) => p.category === f.category);
  if (f.grade) out = out.filter((p) => p.grade === f.grade);
  if (f.sort === "price-asc") out = [...out].sort((a, b) => a.price - b.price);
  if (f.sort === "price-desc") out = [...out].sort((a, b) => b.price - a.price);
  if (f.sort === "battery-desc")
    out = [...out].sort((a, b) => (b.battery ?? -1) - (a.battery ?? -1));
  return out;
}

export function cartCount(items: CartLine[]): number {
  return items.reduce((sum, l) => sum + l.quantity, 0);
}

export function cartSubtotal(items: CartLine[], products: Product[]): number {
  const byId = new Map(products.map((p) => [p.id, p]));
  return items.reduce(
    (sum, l) => sum + (byId.get(l.productId)?.price ?? 0) * l.quantity,
    0
  );
}

export function isValidPhone(phone: string): boolean {
  return /^0\d{9}$/.test(phone.trim());
}

export function isValidEmail(email: string): boolean {
  return /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email.trim());
}
