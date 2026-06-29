import { DOORS_OPEN_TICKS } from "./constants";
import type { Elevator } from "./types";

export function stepElevator(e: Elevator): Elevator {
  // CASE A — двери открыты: досчитываем таймер, потом освобождаем текущую цель.
  if (e.doorTicksLeft > 0) {
    const doorTicksLeft = e.doorTicksLeft - 1;
    if (doorTicksLeft > 0) {
      return { ...e, doorTicksLeft }; // ещё держим двери
    }
    const remaining = e.targets.slice(1); // снимаем обслуженную цель
    if (remaining.length === 0) {
      return {
        ...e,
        doorTicksLeft: 0,
        targets: [],
        status: "idle",
        direction: "idle",
      };
    }
    const next = remaining[0];
    return {
      ...e,
      doorTicksLeft: 0,
      targets: remaining,
      status: "moving",
      direction: next > e.currentFloor ? "up" : "down",
    };
  }

  // CASE B — целей нет: стоим.
  if (e.targets.length === 0) {
    return { ...e, status: "idle", direction: "idle" };
  }

  // CASE C — есть цель targets[0].
  const target = e.targets[0];
  const step = target > e.currentFloor ? 1 : -1;
  const nextFloor = e.currentFloor === target ? target : e.currentFloor + step;

  if (nextFloor === target) {
    return {
      ...e,
      currentFloor: nextFloor,
      status: "doorsOpen",
      direction: "idle",
      doorTicksLeft: DOORS_OPEN_TICKS,
    };
  } else {
    return {
      ...e,
      currentFloor: nextFloor,
      status: "moving",
      direction: target > e.currentFloor ? "up" : "down",
    };
  }
}
