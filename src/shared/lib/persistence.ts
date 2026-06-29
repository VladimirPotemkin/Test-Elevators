import type { SimulationState } from "../../domain/elevator/types";

const STORAGE_KEY = "elevator-sim-state";

/** Загрузка состояния. При любой проблеме — undefined (стартуем с нуля). */
export function loadState(): SimulationState | undefined {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return undefined;
    const parsed: unknown = JSON.parse(raw);
    if (
      typeof parsed === "object" &&
      parsed !== null &&
      Array.isArray((parsed as SimulationState).elevators)
    ) {
      return parsed as SimulationState;
    }
    return undefined;
  } catch {
    return undefined;
  }
}

/** Сохранение состояния. Ошибки (квота/приватный режим) глушим молча. */
export function saveState(state: SimulationState): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    /* игнорируем — персист не критичен */
  }
}
