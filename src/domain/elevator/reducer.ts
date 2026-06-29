import { selectElevator } from "./dispatcher";
import { stepElevator } from "./movement";
import { createInitialState } from "./initialState";
import { clamp } from "../../shared/lib/clamp";
import { MIN_FLOOR, MAX_FLOOR } from "./constants";
import { orderTargets } from "./targets";
import type { Action } from "./actions";
import type {
  Call,
  LogEvent,
  SimulationState,
  ElevatorId,
  FloorNumber,
} from "./types";

function makeLog(tick: number, message: string): LogEvent {
  return { id: crypto.randomUUID(), tick, message };
}

// Назначение вызова: выбрать лифт, добавить ему цель, записать события в лог.
function assignCall(state: SimulationState, call: Call): SimulationState {
  const chosenId = selectElevator(state.elevators, call);
  const elevators = state.elevators.map((e) =>
    e.id === chosenId && !e.targets.includes(call.floor)
      ? {
          ...e,
          targets: orderTargets(
            [...e.targets, call.floor],
            e.currentFloor,
            e.direction,
          ),
        }
      : e,
  );

  const callMsg =
    call.kind === "passenger"
      ? `Passenger call from floor ${call.floor}, direction ${call.direction}`
      : `Cargo call from floor ${call.floor}`;
  const assignMsg = `${chosenId} assigned to floor ${call.floor}`;

  return {
    ...state,
    elevators,
    log: [
      ...state.log,
      makeLog(state.tick, callMsg),
      makeLog(state.tick, assignMsg),
    ],
  };
}

// Один тик: двигаем все лифты, диффом старое/новое пишем лог.
function tick(state: SimulationState): SimulationState {
  const nextTick = state.tick + 1;
  const messages: string[] = [];

  const elevators = state.elevators.map((e) => {
    const moved = stepElevator(e);
    if (moved.currentFloor !== e.currentFloor) {
      messages.push(`${e.id} moved to floor ${moved.currentFloor}`);
    }
    if (moved.status === "doorsOpen" && e.status !== "doorsOpen") {
      messages.push(
        `${e.id} arrived at floor ${moved.currentFloor}`,
        `${e.id} opened doors`,
      );
    }
    return moved;
  });

  return {
    ...state,
    tick: nextTick,
    elevators,
    log: [...state.log, ...messages.map((m) => makeLog(nextTick, m))],
  };
}

function requestFloor(
  state: SimulationState,
  elevatorId: ElevatorId,
  floor: FloorNumber,
): SimulationState {
  const elevators = state.elevators.map((e) =>
    e.id === elevatorId && !e.targets.includes(floor)
      ? {
          ...e,
          targets: orderTargets(
            [...e.targets, floor],
            e.currentFloor,
            e.direction,
          ),
        }
      : e,
  );
  return {
    ...state,
    elevators,
    log: [
      ...state.log,
      makeLog(state.tick, `${elevatorId} requested floor ${floor} (internal)`),
    ],
  };
}

export function simulationReducer(
  state: SimulationState,
  action: Action,
): SimulationState {
  switch (action.type) {
    case "SET_CURRENT_FLOOR":
      return {
        ...state,
        currentFloor: clamp(action.floor, MIN_FLOOR, MAX_FLOOR),
      };
    case "CALL_PASSENGER":
      return assignCall(state, {
        floor: state.currentFloor,
        direction: action.direction,
        kind: "passenger",
      });
    case "CALL_CARGO":
      return assignCall(state, {
        floor: state.currentFloor,
        direction: "idle",
        kind: "cargo",
      });
    case "TICK":
      return tick(state);
    case "SET_MODE":
      return { ...state, mode: action.mode };
    case "RESET":
      return createInitialState();
    case "REQUEST_FLOOR":
      return requestFloor(state, action.elevatorId, action.floor);
    default:
      return state;
  }
}
