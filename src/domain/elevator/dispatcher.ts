import type { Call, Elevator, ElevatorId } from "./types";
import { scoreElevator } from "./scoring";

export function selectElevator(elevators: Elevator[], call: Call): ElevatorId {
  const candidates = elevators.filter((e) => e.kind === call.kind);

  if (candidates.length === 0) {
    throw new Error(`Нет лифта типа "${call.kind}" для обработки вызова`);
  }

  let best = candidates[0];
  let bestScore = scoreElevator(best, call);
  for (const candidate of candidates.slice(1)) {
    const score = scoreElevator(candidate, call);
    if (score < bestScore) {
      best = candidate;
      bestScore = score;
    }
  }
  return best.id;
}
