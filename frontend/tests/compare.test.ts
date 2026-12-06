import { describe, expect, it } from "vitest";
import {
  axisWinners,
  compareAdvice,
  scorePair,
} from "../src/lib/compare";
import type { Product } from "../src/types";

const base: Product = {
  id: "x1",
  name: "Thiết bị 1",
  category: "laptop",
  grade: "B",
  battery: 80,
  price: 5000000,
  stock: 5,
  description: "",
  image: null,
};

const cheaper: Product = { ...base, id: "x2", name: "Thiết bị 2", price: 4000000, stock: 1, grade: "C", battery: 70 };

describe("scorePair", () => {
  it("cheaper device wins the price axis", () => {
    const { aWins, bWins } = scorePair(cheaper, base);
    // cheaper: price +, stock -, grade -, battery - => 1 vs 3
    expect(aWins).toBe(1);
    expect(bWins).toBe(3);
  });

  it("ties count for neither side", () => {
    const { aWins, bWins } = scorePair(base, { ...base, id: "x3" });
    expect(aWins).toBe(0);
    expect(bWins).toBe(0);
  });

  it("sold-out loses the availability axis", () => {
    const { bWins } = scorePair(base, { ...cheaper, stock: 0 });
    // price +, stock +, grade +, battery + for base
    expect(bWins).toBe(4);
  });
});

describe("axisWinners", () => {
  it("marks the price winner true for the first product", () => {
    const w = axisWinners(cheaper, base);
    expect(w[0]).toBe(true); // giá
    expect(w[3]).toBe(false); // kho
  });

  it("marks null on ties", () => {
    const w = axisWinners(base, { ...base, id: "x3" });
    expect(w.every((x) => x === null)).toBe(true);
  });
});

describe("compareAdvice", () => {
  it("names the stronger device", () => {
    expect(compareAdvice(base, cheaper)).toContain("Thiết bị 1");
  });

  it("same device asks to pick two different devices", () => {
    expect(compareAdvice(base, base)).toContain("giống nhau");
  });

  it("even match is a tie message", () => {
    const msg = compareAdvice(base, { ...base, id: "x3" });
    expect(msg).toContain("ngang nhau");
  });
});
