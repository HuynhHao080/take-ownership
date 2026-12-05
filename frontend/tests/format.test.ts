import { describe, expect, it } from "vitest";
import { formatVnd } from "../src/lib/format";

describe("formatVnd", () => {
  it("formats the example from the requirements", () => {
    expect(formatVnd(190000)).toBe("190.000 ₫");
  });

  it("formats millions", () => {
    expect(formatVnd(14900000)).toBe("14.900.000 ₫");
  });

  it("formats zero", () => {
    expect(formatVnd(0)).toBe("0 ₫");
  });
});
