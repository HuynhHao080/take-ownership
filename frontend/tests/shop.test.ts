import { describe, expect, it } from "vitest";
import {
  cartCount,
  cartSubtotal,
  filterProducts,
  isValidEmail,
  isValidPhone,
} from "../src/lib/shop";
import type { Product } from "../src/types";

const products: Product[] = [
  {
    id: "d01",
    name: "MacBook Air M1",
    category: "laptop",
    grade: "A",
    battery: 92,
    price: 14900000,
    stock: 4,
    description: "",
    image: "images/macbook-air-m1.jpg",
  },
  {
    id: "d04",
    name: "iPhone 13 Pro",
    category: "dien-thoai",
    grade: "A",
    battery: 89,
    price: 13500000,
    stock: 3,
    description: "",
    image: null,
  },
  {
    id: "d09",
    name: "Sạc USB-C 20 W",
    category: "phu-kien",
    grade: "A",
    battery: null,
    price: 190000,
    stock: 30,
    description: "",
    image: null,
  },
];

describe("search", () => {
  it("ignores case", () => {
    const out = filterProducts(products, {
      search: "macbook",
      category: "",
      grade: "",
      sort: "",
    });
    expect(out.map((p) => p.id)).toEqual(["d01"]);
  });

  it("matches Vietnamese names case-insensitively", () => {
    const out = filterProducts(products, {
      search: "sạc",
      category: "",
      grade: "",
      sort: "",
    });
    expect(out.map((p) => p.id)).toEqual(["d09"]);
  });
});

describe("filters", () => {
  it("category filter", () => {
    const out = filterProducts(products, {
      search: "",
      category: "dien-thoai",
      grade: "",
      sort: "",
    });
    expect(out.map((p) => p.id)).toEqual(["d04"]);
  });

  it("grade filter", () => {
    const out = filterProducts(products, {
      search: "",
      category: "",
      grade: "A",
      sort: "",
    });
    expect(out).toHaveLength(3);
  });

  it("sort by price ascending", () => {
    const out = filterProducts(products, {
      search: "",
      category: "",
      grade: "",
      sort: "price-asc",
    });
    expect(out[0].id).toBe("d09");
  });

  it("sort by battery descending puts null last", () => {
    const out = filterProducts(products, {
      search: "",
      category: "",
      grade: "",
      sort: "battery-desc",
    });
    expect(out[0].battery).toBe(92);
    expect(out[out.length - 1].battery).toBeNull();
  });
});

describe("cart", () => {
  it("counts every unit", () => {
    expect(
      cartCount([
        { productId: "d01", quantity: 2 },
        { productId: "d09", quantity: 3 },
      ])
    ).toBe(5);
  });

  it("computes the subtotal from live products", () => {
    expect(
      cartSubtotal(
        [
          { productId: "d01", quantity: 1 },
          { productId: "d09", quantity: 2 },
        ],
        products
      )
    ).toBe(14900000 + 2 * 190000);
  });
});

describe("checkout validation", () => {
  it("phone must be 10 digits starting with 0", () => {
    expect(isValidPhone("0901234567")).toBe(true);
    expect(isValidPhone("901234567")).toBe(false);
    expect(isValidPhone("09012345678")).toBe(false);
  });

  it("email must look like name@domain.com", () => {
    expect(isValidEmail("an@shop.vn")).toBe(true);
    expect(isValidEmail("an.shop")).toBe(false);
  });
});
