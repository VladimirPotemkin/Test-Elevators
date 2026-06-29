import { useEffect, useReducer, useMemo } from "react";
import type { ReactNode } from "react";
import { simulationReducer } from "../domain/elevator/reducer";
import { createInitialState } from "../domain/elevator/initialState";
import { SimulationContext } from "./SimulationContext";

const AUTO_TICK_MS = 1000;

export function SimulationProvider({
  children,
}: Readonly<{ children: ReactNode }>) {
  const [state, dispatch] = useReducer(
    simulationReducer,
    undefined,
    createInitialState,
  );
  const value = useMemo(() => ({ state, dispatch }), [state, dispatch]);

  useEffect(() => {
    if (state.mode !== "auto") return;
    const id = setInterval(() => dispatch({ type: "TICK" }), AUTO_TICK_MS);
    return () => clearInterval(id);
  }, [state.mode]); // эффект пересоздаётся только при смене режима

  return (
    <SimulationContext.Provider value={value}>
      {children}
    </SimulationContext.Provider>
  );
}
