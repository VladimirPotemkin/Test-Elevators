import { useSimulation } from "../../app/useSimulation";
import type { Direction, ElevatorStatus } from "../../domain/elevator/types";

// Карта «статус → цвет». Record заставляет покрыть ВСЕ статусы.
const STATUS_STYLES: Record<ElevatorStatus, string> = {
  idle: "bg-slate-600",
  moving: "bg-sky-600",
  doorsOpen: "bg-emerald-600",
  loading: "bg-amber-600",
};

const DIRECTION_ARROW: Record<Direction, string> = {
  up: "↑",
  down: "↓",
  idle: "•",
};

export function ElevatorPanel() {
  const { state } = useSimulation();

  return (
    <div className="rounded-lg bg-slate-800 p-4">
      <h2 className="mb-3 text-sm font-semibold uppercase tracking-wide text-slate-400">
        Elevators
      </h2>
      <div className="space-y-2">
        {state.elevators.map((e) => (
          <div
            key={e.id}
            className="flex items-center justify-between rounded bg-slate-700/50 px-3 py-2"
          >
            <div>
              <div className="font-semibold">{e.id}</div>
              <div className="text-xs text-slate-400">{e.kind}</div>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-sm">
                floor <b>{e.currentFloor}</b>
              </span>
              <span className="text-lg">{DIRECTION_ARROW[e.direction]}</span>
              <span
                className={`rounded px-2 py-0.5 text-xs font-medium ${STATUS_STYLES[e.status]}`}
              >
                {e.status}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
