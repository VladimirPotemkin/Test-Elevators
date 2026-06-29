import { useSimulation } from "../../app/useSimulation";
import { MAX_FLOOR, MIN_FLOOR } from "../../domain/elevator/constants";

const floors = Array.from(
  { length: MAX_FLOOR - MIN_FLOOR + 1 },
  (_, i) => MIN_FLOOR + i,
);

export function CarControls() {
  const { state, dispatch } = useSimulation();

  return (
    <div className="rounded-lg bg-slate-800 p-4">
      <h2 className="mb-3 text-sm font-semibold uppercase tracking-wide text-slate-400">
        Car buttons (internal)
      </h2>
      <div className="space-y-3">
        {state.elevators.map((e) => (
          <div key={e.id}>
            <div className="mb-1 text-xs text-slate-400">{e.id}</div>
            <div className="flex flex-wrap gap-1">
              {floors.map((f) => {
                const active = e.targets.includes(f); // уже заказан
                return (
                  <button
                    key={f}
                    onClick={() =>
                      dispatch({
                        type: "REQUEST_FLOOR",
                        elevatorId: e.id,
                        floor: f,
                      })
                    }
                    className={`h-7 w-7 rounded text-xs ${
                      active
                        ? "bg-sky-600 font-bold text-white"
                        : "bg-slate-700 hover:bg-slate-600"
                    }`}
                  >
                    {f}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
