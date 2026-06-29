import { useSimulation } from "../../app/useSimulation";

export function SimulationControls() {
  const { state, dispatch } = useSimulation();
  const isAuto = state.mode === "auto";

  return (
    <div className="space-y-3 rounded-lg bg-slate-800 p-4">
      <h2 className="text-sm font-semibold uppercase tracking-wide text-slate-400">
        Controls
      </h2>

      <div className="flex flex-wrap gap-2">
        <button
          className="rounded bg-sky-600 px-3 py-1.5 font-medium hover:bg-sky-500"
          onClick={() => dispatch({ type: "CALL_PASSENGER", direction: "up" })}
        >
          Call passenger ↑
        </button>
        <button
          className="rounded bg-sky-600 px-3 py-1.5 font-medium hover:bg-sky-500"
          onClick={() =>
            dispatch({ type: "CALL_PASSENGER", direction: "down" })
          }
        >
          Call passenger ↓
        </button>
        <button
          className="rounded bg-amber-600 px-3 py-1.5 font-medium hover:bg-amber-500"
          onClick={() => dispatch({ type: "CALL_CARGO" })}
        >
          Call cargo
        </button>
      </div>

      <div className="flex flex-wrap gap-2 border-t border-slate-700 pt-3">
        <button
          className="rounded bg-slate-700 px-3 py-1.5 hover:bg-slate-600 disabled:opacity-40"
          disabled={isAuto}
          onClick={() => dispatch({ type: "TICK" })}
        >
          Next tick
        </button>
        <button
          className="rounded bg-emerald-600 px-3 py-1.5 hover:bg-emerald-500"
          onClick={() =>
            dispatch({ type: "SET_MODE", mode: isAuto ? "manual" : "auto" })
          }
        >
          {isAuto ? "Pause" : "Play"}
        </button>
        <button
          className="rounded bg-rose-600 px-3 py-1.5 hover:bg-rose-500"
          onClick={() => dispatch({ type: "RESET" })}
        >
          Reset
        </button>
      </div>
    </div>
  );
}
