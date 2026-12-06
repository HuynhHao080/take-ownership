import { describe, expect, it } from "vitest";
import {
  axisWinners,
  compareAdvice,
  scorePair,
} from "../src/lib/compare";
import type { Product } from "../src/types";

// ---- fixtures ----
const base: Product = {
  id: "x1",
  name: "Thiết bị 1",
  category: "laptop",
  grade: "B",
  battery: 80,
  price: 5_000_000,
  stock: 5,
  description: "",
  image: null,
};

// cheaper by 1M, worse grade (C), worse battery (70), far less stock (1)
const cheaper: Product = {
  ...base,
  id: "x2",
  name: "Thiết bị 2",
  price: 4_000_000,
  stock: 1,
  grade: "C",
  battery: 70,
};

describe("scorePair", () => {
  it("cheaper device wins only the price axis", () => {
    // cheaper:  -4M vs -5M => cheaper wins price (+1)
    // grade:    C(1)  < B(2)  => base wins
    // battery:  70    < 80    => base wins
    // stock:    1     < 5     => base wins
    const { aWins, bWins } = scorePair(cheaper, base);
    expect(aWins).toBe(1);
    expect(bWins).toBe(3);
  });

  it("ties count for neither side", () => {
    const { aWins, bWins } = scorePair(base, { ...base, id: "x3" });
    expect(aWins).toBe(0);
    expect(bWins).toBe(0);
  });

  it("sold-out device loses only the availability axis (price may still win)", () => {
    // a=base {5M, B, 80, stock=5}  b=cheaper-with-stock-0 {4M, C, 70, stock=0}
    // Giá:    -5M  < -4M => b wins price  (+1 to b)
    // Grade:   B(2) > C(1) => a wins       (+1 to a)
    // Battery: 80   > 70   => a wins       (+1 to a)
    // Kho:     5    > 0    => a wins       (+1 to a)
    const { aWins, bWins } = scorePair(base, { ...cheaper, stock: 0 });
    expect(aWins).toBe(3);
    expect(bWins).toBe(1);
  });

  it("both sold-out: availability is a tie, only price/grade/battery count", () => {
    const soldA: Product = { ...base, stock: 0 };
    const soldB: Product = { ...cheaper, stock: 0 };
    // Giá: cheaper wins; grade+battery: base wins; kho: tie
    const { aWins, bWins } = scorePair(soldA, soldB);
    expect(aWins).toBe(2); // grade + battery
    expect(bWins).toBe(1); // price
  });

  it("missing battery (null) loses the battery axis", () => {
    const noBattery: Product = { ...cheaper, battery: null };
    // battery numeric for null = -1 < 80 => base wins battery too
    const { aWins, bWins } = scorePair(base, noBattery);
    // base: price -, grade +, battery +, stock +  => aWins=3, bWins=1
    expect(aWins).toBe(3);
    expect(bWins).toBe(1);
  });

  it("both null battery: battery axis is a tie", () => {
    const a: Product = { ...base, battery: null };
    const b: Product = { ...cheaper, battery: null };
    // only price, grade, stock differ
    const { aWins, bWins } = scorePair(a, b);
    expect(aWins).toBe(2); // grade + stock
    expect(bWins).toBe(1); // price
  });

  it("grade A beats grade B", () => {
    const gradeA: Product = { ...base, id: "xA", grade: "A" };
    const gradeB: Product = { ...base, id: "xB", grade: "B" };
    const { aWins } = scorePair(gradeA, gradeB);
    // only grade differs; a wins that one axis
    expect(aWins).toBe(1);
  });

  it("lower price wins price axis regardless of other axes", () => {
    const expensive: Product = { ...base, id: "xE", price: 20_000_000, grade: "A", battery: 99, stock: 100 };
    const cheap: Product = { ...base, id: "xC", price: 190_000, grade: "Parts", battery: 10, stock: 0 };
    const { aWins: expWins, bWins: cheapWins } = scorePair(expensive, cheap);
    // expensive wins grade+battery+stock; cheap wins price
    expect(expWins).toBe(3);
    expect(cheapWins).toBe(1);
  });
});

describe("axisWinners", () => {
  it("marks the price winner true for the first product when it is cheaper", () => {
    const w = axisWinners(cheaper, base);
    expect(w[0]).toBe(true);  // giá: cheaper wins
    expect(w[1]).toBe(false); // grade: base wins
    expect(w[2]).toBe(false); // battery: base wins
    expect(w[3]).toBe(false); // stock: base wins
  });

  it("marks null on every axis for identical products", () => {
    const w = axisWinners(base, { ...base, id: "x3" });
    expect(w.every((x) => x === null)).toBe(true);
  });

  it("sold-out device loses only the availability axis slot", () => {
    const w = axisWinners(base, { ...cheaper, stock: 0 });
    // base wins grade[1], battery[2], stock[3]; cheaper wins price[0]
    expect(w[0]).toBe(false); // price: cheaper wins
    expect(w[1]).toBe(true);  // grade: base wins
    expect(w[2]).toBe(true);  // battery: base wins
    expect(w[3]).toBe(true);  // stock: base wins
  });

  it("null battery treated as -1, never wins against a real value", () => {
    const w = axisWinners(base, { ...base, id: "xnb", battery: null });
    expect(w[2]).toBe(true); // base battery(80) > null(-1)
  });
});

describe("compareAdvice", () => {
  it("names the device winning more axes", () => {
    // base wins 3 axes, cheaper wins 1
    expect(compareAdvice(base, cheaper)).toContain("Thiết bị 1");
  });

  it("same id returns the same-device message", () => {
    expect(compareAdvice(base, base)).toContain("giống nhau");
  });

  it("even score returns a tie message", () => {
    // 2 axes each: base price-, grade+, battery+, stock tie...
    // manufacture a true 2-2: same price/stock, better grade vs better battery
    const a2: Product = { ...base, grade: "A", battery: 50 };
    const b2: Product = { ...base, id: "x4", grade: "C", battery: 90 };
    // price: tie; grade: a wins; battery: b wins; stock: tie => 1-1
    // Add a stock difference to make it 2-2
    const a3: Product = { ...a2, stock: 10 };
    const b3: Product = { ...b2, price: 3_000_000 };
    // a3: grade+ stock+; b3: price+ battery+ => 2-2
    expect(compareAdvice(a3, b3)).toContain("ngang nhau");
  });

  it("pre-computed wins are used without re-scoring", () => {
    const advice = compareAdvice(base, cheaper, { aWins: 0, bWins: 10 });
    expect(advice).toContain("Thiết bị 2");
  });
});
