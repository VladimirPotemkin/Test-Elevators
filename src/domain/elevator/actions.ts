import type { ElevatorId, FloorNumber, SimulationMode } from "./types";

export type Action =
  | { type: "SET_CURRENT_FLOOR"; floor: number }
  | { type: "CALL_PASSENGER"; direction: "up" | "down" }
  | { type: "CALL_CARGO" }
  | { type: "REQUEST_FLOOR"; elevatorId: ElevatorId; floor: FloorNumber }
  | { type: "TICK" }
  | { type: "SET_MODE"; mode: SimulationMode }
  | { type: "RESET" };
