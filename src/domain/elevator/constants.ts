import type { ElevatorKind } from "./types";

export const MIN_FLOOR = 0;
export const MAX_FLOOR = 9;
export const DOORS_OPEN_TICKS = 1;
export const LOADING_TICKS = 2;

export const TICKS_PER_FLOOR: Record<ElevatorKind, number> = {
  passenger: 1,
  cargo: 2,
};
