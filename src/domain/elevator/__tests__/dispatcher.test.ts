import { describe, it, expect } from "vitest";
import { selectElevator } from "../dispatcher";
import type { Call, Elevator } from "../types";

function elevator(
  over: Partial<Elevator> & Pick<Elevator, "id" | "currentFloor" | "kind">,
): Elevator {
  return {
    direction: "idle",
    status: "idle",
    targets: [],
    doorTicksLeft: 0,
    loadingTicksLeft: 0,
    moveProgress: 0,
    ...over,
  };
}

const passengerUp = (floor: number): Call => ({
  floor,
  direction: "up",
  kind: "passenger",
});
const cargoCall = (floor: number): Call => ({
  floor,
  direction: "idle",
  kind: "cargo",
});

describe("selectElevator", () => {
  it("Сценарий 1: два свободных — выбирается ближний (A@0, B@8, вызов с 2↑) → A", () => {
    const elevators = [
      elevator({ id: "A", kind: "passenger", currentFloor: 0 }),
      elevator({ id: "B", kind: "passenger", currentFloor: 8 }),
      elevator({ id: "Cargo", kind: "cargo", currentFloor: 0 }),
    ];
    expect(selectElevator(elevators, passengerUp(2))).toBe("A");
  });

  it("Сценарий 2: A едет вверх @0, B свободен @9, вызов с 3↑ → приоритет A", () => {
    const elevators = [
      elevator({
        id: "A",
        kind: "passenger",
        currentFloor: 0,
        direction: "up",
        status: "moving",
      }),
      elevator({ id: "B", kind: "passenger", currentFloor: 9 }),
      elevator({ id: "Cargo", kind: "cargo", currentFloor: 0 }),
    ];
    expect(selectElevator(elevators, passengerUp(3))).toBe("A");
  });

  it("Сценарий 3: грузовой вызов с 6 → только Cargo", () => {
    const elevators = [
      elevator({ id: "A", kind: "passenger", currentFloor: 6 }),
      elevator({ id: "B", kind: "passenger", currentFloor: 6 }),
      elevator({ id: "Cargo", kind: "cargo", currentFloor: 0 }),
    ];
    expect(selectElevator(elevators, cargoCall(6))).toBe("Cargo");
  });

  it("Сценарий 4: пассажирский вызов — Cargo не участвует", () => {
    const elevators = [
      elevator({ id: "A", kind: "passenger", currentFloor: 4 }),
      elevator({ id: "B", kind: "passenger", currentFloor: 4 }),
      elevator({ id: "Cargo", kind: "cargo", currentFloor: 4 }), // даже стоя на этаже вызова
    ];
    const chosen = selectElevator(elevators, passengerUp(4));
    expect(chosen).not.toBe("Cargo");
    expect(["A", "B"]).toContain(chosen);
  });
});
