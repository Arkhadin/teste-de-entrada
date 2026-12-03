import { describe, expect, it } from "vitest";
import { formatOrderNumber } from "./order-number";

describe("formatOrderNumber", () => {
  it("mantém uma sequência de quatro dígitos como está", () => {
    expect(formatOrderNumber(1234)).toBe("OS-1234");
  });

  it("completa uma sequência curta com zeros até quatro dígitos", () => {
    expect(formatOrderNumber(7)).toBe("OS-0007");
    expect(formatOrderNumber(42)).toBe("OS-0042");
  });
});
