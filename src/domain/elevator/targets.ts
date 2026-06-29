import type { Direction, FloorNumber } from "./types";

/**
 * Упорядочивает цели в порядке обслуживания (sweep по направлению).
 * Правило: группа "по пути" в текущем направлении идёт первой, затем — обратная.
 */
export function orderTargets(
  targets: FloorNumber[],
  currentFloor: FloorNumber,
  direction: Direction,
): FloorNumber[] {
  const unique = [...new Set(targets)];
  const up = unique.filter((f) => f >= currentFloor).sort((a, b) => a - b);
  const down = unique.filter((f) => f < currentFloor).sort((a, b) => b - a);
  return direction === "down" ? [...down, ...up] : [...up, ...down];
}
