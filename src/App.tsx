import AppInit from "./components/app-init";
import GameController from "./components/game-controller";

function App() {
  return (
    <div className="w-full h-full min-h-screen flex items-center justify-center bg-gray-100">
      <h1>Price Is Right</h1>
      <AppInit>
        <GameController />
      </AppInit>
    </div>
  );
}

export default App;
