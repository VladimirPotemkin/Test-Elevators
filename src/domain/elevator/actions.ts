import type { SimulationMode } from "./types";

export type Action =
  | { type: "SET_CURRENT_FLOOR"; floor: number }
  | { type: "CALL_PASSENGER"; direction: "up" | "down" }
  | { type: "CALL_CARGO" }
  | { type: "TICK" }
  | { type: "SET_MODE"; mode: SimulationMode }
  | { type: "RESET" };
