import { FloorSelector } from "./features/floor-selector/FloorSelector";
import { SimulationControls } from "./features/simulation-controls/SimulationControls";
import { ElevatorPanel } from "./features/elevator-panel/ElevatorPanel";
import { ElevatorShaft } from "./features/elevator-shaft/ElevatorShaft";
import { EventLog } from "./features/event-log/EventLog";
import { CarControls } from "./features/car-controls/CarControls";

function App() {
  return (
    <div className="min-h-screen bg-slate-900 p-6 text-slate-100">
      <h1 className="mb-4 text-2xl font-bold">Elevator Dispatch Simulator</h1>
      <div className="grid gap-4 lg:grid-cols-[280px_1fr_340px]">
        <div className="space-y-4">
          <FloorSelector />
          <SimulationControls />
          <ElevatorPanel />
          <CarControls />
        </div>
        <ElevatorShaft />
        <EventLog />
      </div>
    </div>
  );
}

export default App;
