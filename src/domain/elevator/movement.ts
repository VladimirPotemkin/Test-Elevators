import { DOORS_OPEN_TICKS, LOADING_TICKS, TICKS_PER_FLOOR } from "./constants";
import type { Elevator } from "./types";

function handleDoorsOpen(e: Elevator): Elevator {
  const doorTicksLeft = e.doorTicksLeft - 1;
  if (doorTicksLeft > 0) {
    return { ...e, doorTicksLeft };
  }
  return {
    ...e,
    doorTicksLeft: 0,
    status: "loading",
    loadingTicksLeft: LOADING_TICKS,
  };
}

function handleLoading(e: Elevator): Elevator {
  const loadingTicksLeft = e.loadingTicksLeft - 1;
  if (loadingTicksLeft > 0) {
    return { ...e, loadingTicksLeft }; // посадка ещё идёт
  }

  const remaining = e.targets.slice(1); // снимаем обслуженную цель
  if (remaining.length === 0) {
    return {
      ...e,
      loadingTicksLeft: 0,
      targets: [],
      status: "idle",
      direction: "idle",
    };
  }

  const next = remaining[0];
  return {
    ...e,
    loadingTicksLeft: 0,
    targets: remaining,
    status: "moving",
    direction: next > e.currentFloor ? "up" : "down",
    moveProgress: 0,
  };
}

function moveOrOpenDoors(e: Elevator): Elevator {
  const target = e.targets[0];
  const direction: Elevator["direction"] =
    target > e.currentFloor ? "up" : "down";

  // Уже на этаже цели (например, вызов с того же этажа) → сразу двери.
  if (e.currentFloor === target) {
    return {
      ...e,
      status: "doorsOpen",
      direction: "idle",
      doorTicksLeft: DOORS_OPEN_TICKS,
      moveProgress: 0,
    };
  }

  const progress = e.moveProgress + 1;

  if (progress < TICKS_PER_FLOOR[e.kind])
    return { ...e, status: "moving", direction, moveProgress: progress };

  // Накопили норму → шагаем на один этаж и сбрасываем прогресс.
  const step = direction === "up" ? 1 : -1;
  const nextFloor = e.currentFloor + step;

  if (nextFloor === target) {
    return {
      ...e,
      currentFloor: nextFloor,
      status: "doorsOpen",
      direction: "idle",
      doorTicksLeft: DOORS_OPEN_TICKS,
      moveProgress: 0,
    };
  }
  return {
    ...e,
    currentFloor: nextFloor,
    status: "moving",
    direction,
    moveProgress: 0,
  };
}

export function stepElevator(e: Elevator): Elevator {
  if (e.status === "doorsOpen" && e.doorTicksLeft > 0) {
    return handleDoorsOpen(e);
  }
  if (e.status === "loading" && e.loadingTicksLeft > 0) {
    return handleLoading(e);
  }
  if (e.targets.length === 0) {
    return { ...e, status: "idle", direction: "idle" };
  }
  return moveOrOpenDoors(e);
}
