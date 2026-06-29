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
    loadingTicksLeft: 2,
    moveProgress: 0,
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

  it("после посадки без новых целей становится idle", () => {
    const next = stepElevator(
      elevator({
        currentFloor: 5,
        status: "loading",
        loadingTicksLeft: 1,
        targets: [5],
      }),
    );
    expect(next.status).toBe("idle");
    expect(next.targets).toEqual([]);
  });

  it("после открытых дверей начинается посадка (loading)", () => {
    const next = stepElevator(
      elevator({
        currentFloor: 5,
        status: "doorsOpen",
        doorTicksLeft: 1,
        targets: [5],
      }),
    );
    expect(next.status).toBe("loading"); // двери → посадка
    expect(next.doorTicksLeft).toBe(0);
    expect(next.targets).toEqual([5]); // цель снимется только ПОСЛЕ посадки
  });

  it("после посадки переходит к следующей цели", () => {
    const next = stepElevator(
      elevator({
        currentFloor: 5,
        status: "loading",
        loadingTicksLeft: 1,
        targets: [5, 8],
      }),
    );
    expect(next.targets).toEqual([8]);
    expect(next.status).toBe("moving");
    expect(next.direction).toBe("up");
    expect(next.currentFloor).toBe(5);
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

  it("грузовой сдвигается на этаж за 2 тика, пассажирский — за 1", () => {
    // Грузовой на 0, цель 3.
    const cargo = elevator({
      id: "Cargo",
      kind: "cargo",
      currentFloor: 0,
      targets: [3],
    });
    const after1 = stepElevator(cargo);
    expect(after1.currentFloor).toBe(0); // ещё копит
    expect(after1.status).toBe("moving");
    const after2 = stepElevator(after1);
    expect(after2.currentFloor).toBe(1); // на втором тике шагнул
  });
});
