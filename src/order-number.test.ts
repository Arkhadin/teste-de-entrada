import { describe, expect, it } from "vitest";
import { formatOrderNumber } from "./order-number";

describe("formatOrderNumber", () => {
  it("keeps a four digit sequence as it is", () => {
    expect(formatOrderNumber(1234)).toBe("OS-1234");
  });

  it("fills a short sequence with zeros up to four digits", () => {
    expect(formatOrderNumber(7)).toBe("OS-0007");
    expect(formatOrderNumber(42)).toBe("OS-0042");
  });
});
