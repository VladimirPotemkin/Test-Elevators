export type FloorNumber = number;

export type ElevatorKind = "passenger" | "cargo";

export type ElevatorStatus = "idle" | "moving" | "doorsOpen" | "loading";

export type Direction = "up" | "down" | "idle";

export type ElevatorId = "A" | "B" | "Cargo";

export interface Elevator {
  id: ElevatorId;
  kind: ElevatorKind;
  currentFloor: FloorNumber;
  direction: Direction;
  status: ElevatorStatus;
  targets: FloorNumber[];
  doorTicksLeft: number;
  loadingTicksLeft: number;
  moveProgress: number;
}

export interface Call {
  floor: FloorNumber;
  direction: Direction;
  kind: ElevatorKind;
}

export interface LogEvent {
  id: string;
  tick: number;
  message: string;
}

export type SimulationMode = "manual" | "auto";

export interface SimulationState {
  tick: number;
  currentFloor: FloorNumber;
  elevators: Elevator[];
  log: LogEvent[];
  mode: SimulationMode;
}
