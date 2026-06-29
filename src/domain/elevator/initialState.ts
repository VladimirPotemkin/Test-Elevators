import { MIN_FLOOR, MAX_FLOOR } from "./constants";
import type { SimulationState } from "./types";

export function createInitialState(): SimulationState {
  return {
    tick: 0,
    currentFloor: MIN_FLOOR,
    mode: "manual",
    log: [],
    elevators: [
      {
        id: "A",
        kind: "passenger",
        currentFloor: MIN_FLOOR,
        direction: "idle",
        status: "idle",
        targets: [],
        doorTicksLeft: 0,
        moveProgress: 0,
        loadingTicksLeft: 0,
      },
      {
        id: "B",
        kind: "passenger",
        currentFloor: MAX_FLOOR,
        direction: "idle",
        status: "idle",
        targets: [],
        doorTicksLeft: 0,
        moveProgress: 0,
        loadingTicksLeft: 0,
      },
      {
        id: "Cargo",
        kind: "cargo",
        currentFloor: MIN_FLOOR,
        direction: "idle",
        status: "idle",
        targets: [],
        doorTicksLeft: 0,
        moveProgress: 0,
        loadingTicksLeft: 0,
      },
    ],
  };
}
