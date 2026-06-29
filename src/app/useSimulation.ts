import { useContext } from "react";
import { SimulationContext } from "./SimulationContext";

export function useSimulation() {
  const ctx = useContext(SimulationContext);
  if (ctx === undefined) {
    throw new Error(
      "useSimulation должен использоваться внутри <SimulationProvider>",
    );
  }
  return ctx;
}
