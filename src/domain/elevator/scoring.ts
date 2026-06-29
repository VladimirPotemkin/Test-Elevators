import type { Elevator, Call } from "./types";

const OPPOSITE_DIRECTION_PENALTY = 100;
const SAME_DIRECTION_BONUS = 1;

export function scoreElevator(elevator: Elevator, call: Call): number {
  const distance = Math.abs(elevator.currentFloor - call.floor);

  if (elevator.direction === "idle") {
    return distance;
  }

  //   вверх и вызов выше/на уровне  ИЛИ  вниз и вызов ниже/на уровне.
  const movingToward =
    (elevator.direction === "up" && call.floor >= elevator.currentFloor) ||
    (elevator.direction === "down" && call.floor <= elevator.currentFloor);
  const sameDirection = elevator.direction === call.direction;

  if (movingToward && sameDirection) {
    return distance - SAME_DIRECTION_BONUS; // «по пути» — приоритет
  }
  return distance + OPPOSITE_DIRECTION_PENALTY; // едет прочь / встречно — вниз по приоритету
}
