import { useSimulation } from "../../app/useSimulation";

export function EventLog() {
  const { state } = useSimulation();
  const events = [...state.log].reverse();

  return (
    <div className="rounded-lg bg-slate-800 p-4">
      <h2 className="mb-2 text-sm font-semibold uppercase tracking-wide text-slate-400">
        Event log
      </h2>
      <div className="h-64 overflow-auto rounded bg-slate-900/60 p-2 font-mono text-xs">
        {events.length === 0 ? (
          <p className="text-slate-500">No events yet…</p>
        ) : (
          events.map((ev) => (
            <div key={ev.id} className="border-b border-slate-800/60 py-0.5">
              <span className="text-slate-500">[t{ev.tick}]</span> {ev.message}
            </div>
          ))
        )}
      </div>
    </div>
  );
}
