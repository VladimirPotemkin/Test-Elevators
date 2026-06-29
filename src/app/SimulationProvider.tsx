import { useEffect, useReducer, useMemo } from "react";
import type { ReactNode } from "react";
import { simulationReducer } from "../domain/elevator/reducer";
import { createInitialState } from "../domain/elevator/initialState";
import { SimulationContext } from "./SimulationContext";
import { loadState, saveState } from "../shared/lib/persistence";

const AUTO_TICK_MS = 1000;
function initState() {
  return loadState() ?? createInitialState();
}
export function SimulationProvider({
  children,
}: Readonly<{ children: ReactNode }>) {
  const [state, dispatch] = useReducer(simulationReducer, undefined, initState);

  const value = useMemo(() => ({ state, dispatch }), [state, dispatch]);

  useEffect(() => {
    if (state.mode !== "auto") return;
    const id = setInterval(() => dispatch({ type: "TICK" }), AUTO_TICK_MS);
    return () => clearInterval(id);
  }, [state.mode]);
  useEffect(() => {
    saveState(state);
  }, [state]);

  return (
    <SimulationContext.Provider value={value}>
      {children}
    </SimulationContext.Provider>
  );
}
