import { describe, it, expect } from "vitest";
import { orderTargets } from "../targets";

describe("orderTargets", () => {
  it("движение вверх: сначала цели выше по возрастанию, потом ниже по убыванию", () => {
    expect(orderTargets([5, 2, 7], 4, "up")).toEqual([5, 7, 2]);
  });

  it("движение вниз: сначала цели ниже по убыванию, потом выше по возрастанию", () => {
    expect(orderTargets([5, 2, 8], 6, "down")).toEqual([5, 2, 8]);
  });

  it("убирает дубликаты", () => {
    expect(orderTargets([3, 3, 1], 0, "up")).toEqual([1, 3]);
  });

  it("цель на текущем этаже относится к группе 'вверх' (>=)", () => {
    expect(orderTargets([4, 6, 1], 4, "up")).toEqual([4, 6, 1]);
  });
});
