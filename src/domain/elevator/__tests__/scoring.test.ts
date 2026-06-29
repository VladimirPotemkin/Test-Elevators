import { describe, it, expect } from "vitest";
import { scoreElevator } from "../scoring";
import type { Call, Elevator } from "../types";

function elevator(
  over: Partial<Elevator> & Pick<Elevator, "id" | "currentFloor">,
): Elevator {
  return {
    kind: "passenger",
    direction: "idle",
    status: "idle",
    targets: [],
    doorTicksLeft: 0,
    loadingTicksLeft: 0,
    moveProgress: 0,
    ...over,
  };
}

const callUpFrom = (floor: number): Call => ({
  floor,
  direction: "up",
  kind: "passenger",
});

describe("scoreElevator", () => {
  it("ближайший свободный лифт получает меньший score (Сценарий 1)", () => {
    const a = elevator({ id: "A", currentFloor: 2 });
    const b = elevator({ id: "B", currentFloor: 8 });
    const call = callUpFrom(3);
    expect(scoreElevator(a, call)).toBeLessThan(scoreElevator(b, call));
  });

  it("лифт, едущий от вызова, проигрывает дальнему свободному", () => {
    // A ближе (этаж 5, вызов с 7), НО едет вниз — прочь от вызова.
    const a = elevator({
      id: "A",
      currentFloor: 5,
      direction: "down",
      status: "moving",
    });
    // B дальше (этаж 0) и свободен.
    const b = elevator({ id: "B", currentFloor: 0 });
    const call = callUpFrom(7);
    expect(scoreElevator(b, call)).toBeLessThan(scoreElevator(a, call));
  });

  it("лифт, едущий К вызову в ту же сторону, не хуже равноудалённого свободного (бонус)", () => {
    const movingToward = elevator({
      id: "A",
      currentFloor: 1,
      direction: "up",
      status: "moving",
    });
    const idleSame = elevator({ id: "B", currentFloor: 1 });
    const call = callUpFrom(4);

    expect(scoreElevator(movingToward, call)).toBeLessThanOrEqual(
      scoreElevator(idleSame, call),
    );
  });
});
