import { describe, it, expect } from "vitest";
import { stepElevator } from "../movement";
import type { Elevator } from "../types";

function elevator(
  over: Partial<Elevator> & Pick<Elevator, "currentFloor">,
): Elevator {
  return {
    id: "A",
    kind: "passenger",
    direction: "idle",
    status: "idle",
    targets: [],
    doorTicksLeft: 0,
    ...over,
  };
}

describe("stepElevator", () => {
  it("едет на один этаж к цели за тик (вверх)", () => {
    const next = stepElevator(elevator({ currentFloor: 2, targets: [5] }));
    expect(next.currentFloor).toBe(3);
    expect(next.status).toBe("moving");
    expect(next.direction).toBe("up");
  });

  it("едет вниз, если цель ниже", () => {
    const next = stepElevator(elevator({ currentFloor: 8, targets: [5] }));
    expect(next.currentFloor).toBe(7);
    expect(next.direction).toBe("down");
  });

  it("на этаже цели открывает двери, не перелетая (Сценарий 5)", () => {
    const next = stepElevator(
      elevator({
        currentFloor: 4,
        status: "moving",
        direction: "up",
        targets: [5],
      }),
    );
    expect(next.currentFloor).toBe(5);
    expect(next.status).toBe("doorsOpen");
    expect(next.doorTicksLeft).toBe(1);
    expect(next.direction).toBe("idle");
  });

  it("после открытых дверей без новых целей становится idle", () => {
    const next = stepElevator(
      elevator({
        currentFloor: 5,
        status: "doorsOpen",
        doorTicksLeft: 1,
        targets: [5],
      }),
    );
    expect(next.status).toBe("idle");
    expect(next.targets).toEqual([]);
    expect(next.doorTicksLeft).toBe(0);
  });

  it("после открытых дверей переходит к следующей цели", () => {
    const next = stepElevator(
      elevator({
        currentFloor: 5,
        status: "doorsOpen",
        doorTicksLeft: 1,
        targets: [5, 8],
      }),
    );
    expect(next.targets).toEqual([8]);
    expect(next.status).toBe("moving");
    expect(next.direction).toBe("up");
    expect(next.currentFloor).toBe(5); // на тике освобождения дверей ещё не двигаемся
  });

  it("без целей просто стоит idle", () => {
    const next = stepElevator(
      elevator({
        currentFloor: 3,
        status: "moving",
        direction: "up",
        targets: [],
      }),
    );
    expect(next.status).toBe("idle");
    expect(next.direction).toBe("idle");
  });
});
