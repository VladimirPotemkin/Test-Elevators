import { createContext } from "react";
import type { Dispatch } from "react";
import type { Action } from "../domain/elevator/actions";
import type { SimulationState } from "../domain/elevator/types";

export interface SimulationContextValue {
  state: SimulationState;
  dispatch: Dispatch<Action>;
}

export const SimulationContext = createContext<
  SimulationContextValue | undefined
>(undefined);
