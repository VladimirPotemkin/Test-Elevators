import { describe, it, expect } from "vitest";
import { simulationReducer } from "../reducer";
import { createInitialState } from "../initialState";
import type { Action } from "../actions";

const run = (actions: Action[]) =>
  actions.reduce(
    (accumulator, element) => simulationReducer(accumulator, element),
    createInitialState(),
  );

describe("simulationReducer", () => {
  it("SET_CURRENT_FLOOR зажимает этаж в [0..9]", () => {
    expect(run([{ type: "SET_CURRENT_FLOOR", floor: 99 }]).currentFloor).toBe(
      9,
    );
    expect(run([{ type: "SET_CURRENT_FLOOR", floor: -5 }]).currentFloor).toBe(
      0,
    );
  });

  it("CALL_PASSENGER назначает ближайший пассажирский, грузовой не трогает", () => {
    // A@0, B@9 (из initialState). Вызов с этажа 2 → ближе A.
    const state = run([
      { type: "SET_CURRENT_FLOOR", floor: 2 },
      { type: "CALL_PASSENGER", direction: "up" },
    ]);
    const byId = (id: string) => state.elevators.find((e) => e.id === id)!;
    expect(byId("A").targets).toContain(2);
    expect(byId("Cargo").targets).toEqual([]); // изоляция грузового
    expect(state.log.length).toBeGreaterThanOrEqual(2); // call + assigned
  });

  it("CALL_CARGO назначает только Cargo", () => {
    const state = run([
      { type: "SET_CURRENT_FLOOR", floor: 6 },
      { type: "CALL_CARGO" },
    ]);
    const byId = (id: string) => state.elevators.find((e) => e.id === id)!;
    expect(byId("Cargo").targets).toContain(6);
    expect(byId("A").targets).toEqual([]);
    expect(byId("B").targets).toEqual([]);
  });

  it("TICK двигает лифт и пишет в лог", () => {
    const state = run([
      { type: "SET_CURRENT_FLOOR", floor: 2 },
      { type: "CALL_PASSENGER", direction: "up" },
      { type: "TICK" },
    ]);
    const a = state.elevators.find((e) => e.id === "A")!;
    expect(a.currentFloor).toBe(1);
    expect(a.status).toBe("moving");
    expect(state.tick).toBe(1);
    expect(state.log.some((l) => l.message.includes("moved to floor 1"))).toBe(
      true,
    );
  });

  it("полный цикл: вызов → доехал → двери → idle (Сценарий 5)", () => {
    const actions: Action[] = [
      { type: "SET_CURRENT_FLOOR", floor: 2 },
      { type: "CALL_PASSENGER", direction: "up" },
      { type: "TICK" }, // A: 0 → 1
      { type: "TICK" }, // A: 1 → 2, двери открыты
    ];
    let state = run(actions);
    let a = state.elevators.find((e) => e.id === "A")!;
    expect(a.currentFloor).toBe(2);
    expect(a.status).toBe("doorsOpen");

    // прогоняем двери + посадку до полного освобождения (с запасом)
    for (let i = 0; i < 5; i++) {
      state = simulationReducer(state, { type: "TICK" });
    }
    a = state.elevators.find((e) => e.id === "A")!;
    expect(a.status).toBe("idle");
    expect(a.targets).toEqual([]);
  });

  it("RESET возвращает стартовое состояние", () => {
    const dirty = run([
      { type: "SET_CURRENT_FLOOR", floor: 5 },
      { type: "CALL_CARGO" },
      { type: "TICK" },
    ]);
    expect(simulationReducer(dirty, { type: "RESET" })).toEqual(
      createInitialState(),
    );
  });
  it("REQUEST_FLOOR ведёт конкретный лифт, не трогая остальных", () => {
    const state = run([{ type: "REQUEST_FLOOR", elevatorId: "B", floor: 4 }]);
    const byId = (id: string) => state.elevators.find((e) => e.id === id)!;
    expect(byId("B").targets).toContain(4);
    expect(byId("A").targets).toEqual([]);
    expect(byId("Cargo").targets).toEqual([]);
  });
});
