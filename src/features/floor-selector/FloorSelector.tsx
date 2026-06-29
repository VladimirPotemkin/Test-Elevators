import { useSimulation } from "../../app/useSimulation";

export function FloorSelector() {
  const { state, dispatch } = useSimulation();

  // Хелпер: отправить выбор этажа. Reducer сам зажмёт значение в [0..9] (clamp).
  const setFloor = (floor: number) =>
    dispatch({ type: "SET_CURRENT_FLOOR", floor });

  return (
    <div className="rounded-lg bg-slate-800 p-4">
      <h2 className="mb-2 text-sm font-semibold uppercase tracking-wide text-slate-400">
        Call from floor
      </h2>
      <div className="flex items-center gap-3">
        <button
          className="h-9 w-9 rounded bg-slate-700 text-lg hover:bg-slate-600"
          onClick={() => setFloor(state.currentFloor - 1)}
        >
          −
        </button>
        <span className="w-10 text-center text-2xl font-bold">
          {state.currentFloor}
        </span>
        <button
          className="h-9 w-9 rounded bg-slate-700 text-lg hover:bg-slate-600"
          onClick={() => setFloor(state.currentFloor + 1)}
        >
          +
        </button>
      </div>
    </div>
  );
}
