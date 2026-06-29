import { useSimulation } from "../../app/useSimulation";
import { MAX_FLOOR, MIN_FLOOR } from "../../domain/elevator/constants";
import type { Elevator, ElevatorStatus } from "../../domain/elevator/types";

const STATUS_CELL: Record<ElevatorStatus, string> = {
  idle: "bg-slate-500",
  moving: "bg-sky-500",
  doorsOpen: "bg-emerald-500",
};

const floors = Array.from(
  { length: MAX_FLOOR - MIN_FLOOR + 1 },
  (_, i) => MAX_FLOOR - i,
);

export function ElevatorShaft() {
  const { state } = useSimulation();

  return (
    <div className="rounded-lg bg-slate-800 p-4">
      <h2 className="mb-3 text-sm font-semibold uppercase tracking-wide text-slate-400">
        Building
      </h2>
      <div className="flex gap-3">
        {/* колонка с номерами этажей слева */}
        <div className="flex flex-col">
          {floors.map((f) => (
            <div
              key={f}
              className="flex h-10 w-6 items-center justify-end pr-1 text-xs text-slate-500"
            >
              {f}
            </div>
          ))}
        </div>

        {/* по колонке-шахте на каждый лифт */}
        {state.elevators.map((elevator) => (
          <ShaftColumn key={elevator.id} elevator={elevator} />
        ))}
      </div>
    </div>
  );
}

function ShaftColumn({ elevator }: Readonly<{ elevator: Elevator }>) {
  return (
    <div className="flex flex-1 flex-col">
      <div className="mb-1 text-center text-xs font-semibold text-slate-300">
        {elevator.id}
      </div>
      {floors.map((floor) => {
        const here = floor === elevator.currentFloor;

        return (
          <div
            key={floor}
            className={`flex h-10 items-center justify-center rounded border border-slate-700/40 text-xs ${
              here
                ? `${STATUS_CELL[elevator.status]} font-bold text-white`
                : "bg-slate-900/40"
            }`}
          >
            {here ? elevator.id : ""}
          </div>
        );
      })}
    </div>
  );
}
