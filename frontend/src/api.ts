import type { CartLine, OrderSummary, Product, Quote } from "./types";

async function json<T>(res: Response): Promise<T> {
  if (!res.ok) {
    let detail: string[] = [];
    try {
      const body = await res.json();
      detail = Array.isArray(body.detail) ? body.detail : [String(body.detail)];
    } catch {
      detail = ["Có lỗi xảy ra."];
    }
    throw new Error(detail.join(" ") || `Lỗi ${res.status}`);
  }
  return res.json() as Promise<T>;
}

export async function listProducts(): Promise<Product[]> {
  return json<Product[]>(await fetch("/api/products"));
}

export async function getProduct(id: string): Promise<Product> {
  return json<Product>(await fetch(`/api/products/${id}`));
}

const toApiLines = (lines: CartLine[]) =>
  lines.map((l) => ({ product_id: l.productId, quantity: l.quantity }));

export async function quote(lines: CartLine[]): Promise<Quote> {
  return json<Quote>(
    await fetch("/api/quote", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ lines: toApiLines(lines) }),
    })
  );
}

export interface Customer {
  name: string;
  phone: string;
  email: string;
  address: string;
}

export async function placeOrder(
  customer: Customer,
  lines: CartLine[]
): Promise<Quote & { code: string }> {
  return json(
    await fetch("/api/orders", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ customer, lines: toApiLines(lines) }),
    })
  );
}

export async function listOrders(): Promise<OrderSummary[]> {
  return json<OrderSummary[]>(await fetch("/api/orders"));
}

export async function setOrderStatus(id: number, status: string): Promise<void> {
  await json(
    await fetch(`/api/orders/${id}/status`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    })
  );
}

export async function saveProduct(p: Product): Promise<string> {
  const body = {
    name: p.name,
    category: p.category,
    grade: p.grade,
    battery: p.battery,
    price: p.price,
    stock: p.stock,
    description: p.description,
    image: p.image,
  };
  if (p.id) {
    await json(
      await fetch(`/api/products/${p.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      })
    );
    return p.id;
  }
  const res = await json<{ id: string }>(
    await fetch("/api/products", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    })
  );
  return res.id;
}

export async function deleteProduct(id: string): Promise<void> {
  await json(await fetch(`/api/products/${id}`, { method: "DELETE" }));
}

export interface Overview {
  revenue: number;
  order_count: number;
  low_stock: Product[];
}

export async function adminOverview(): Promise<Overview> {
  return json<Overview>(await fetch("/api/admin/overview"));
}

export async function lookupOrders(phone: string): Promise<OrderSummary[]> {
  return json<OrderSummary[]>(
    await fetch(`/api/orders/lookup?phone=${encodeURIComponent(phone)}`)
  );
}

export async function listImages(): Promise<string[]> {
  return json<string[]>(await fetch("/api/images"));
}
