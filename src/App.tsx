import { useState, useEffect } from "react";
import ScorePanel from "./components/ScorePanel";
import WinnerModal from "./components/WinnerModal";
import ConfirmModal from "./components/ConfirmModal";
import "./App.css";

const MAX_SCORE = 30;
const STORAGE_KEY = "truco-state";

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw) as { nosotros: number; ellos: number; winner: string | null };
  } catch { /* ignore */ }
  return null;
}

function App() {
  const saved = loadState();
  const [nosotros, setNosotros] = useState(saved?.nosotros ?? 0);
  const [ellos, setEllos] = useState(saved?.ellos ?? 0);
  const [winner, setWinner] = useState<string | null>(saved?.winner ?? null);
  const [showConfirm, setShowConfirm] = useState(false);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ nosotros, ellos, winner }));
  }, [nosotros, ellos, winner]);

  const vibrate = (ms = 15) => navigator.vibrate?.(ms);

  const addScore = (
    current: number,
    setter: React.Dispatch<React.SetStateAction<number>>,
    team: string
  ) => {
    if (winner) return;
    vibrate();
    const next = Math.min(current + 1, MAX_SCORE);
    setter(next);
    if (next >= MAX_SCORE) setWinner(team);
  };

  const subtractScore = (
    current: number,
    setter: React.Dispatch<React.SetStateAction<number>>
  ) => {
    if (winner) return;
    vibrate();
    setter(Math.max(current - 1, 0));
  };

  const reset = () => {
    vibrate(30);
    setNosotros(0);
    setEllos(0);
    setWinner(null);
    setShowConfirm(false);
  };

  return (
    <div className="app">
      <header className="app-header">
        <span className="header-team">Nosotros</span>
        <span className="header-team">Ellos</span>
      </header>

      <main className="game">
        <ScorePanel score={nosotros} />

        <div className="divider-vertical" />

        <ScorePanel score={ellos} />
      </main>

      <footer className="app-footer">
        <button className="btn btn-add-footer" onClick={() => addScore(nosotros, setNosotros, "Nosotros")}>+</button>
        <button className="btn btn-subtract-footer" onClick={() => subtractScore(nosotros, setNosotros)}>−</button>
        <button className="btn btn-reset-footer" onClick={() => setShowConfirm(true)} aria-label="Nueva partida">↻</button>
        <button className="btn btn-subtract-footer" onClick={() => subtractScore(ellos, setEllos)}>−</button>
        <button className="btn btn-add-footer" onClick={() => addScore(ellos, setEllos, "Ellos")}>+</button>
      </footer>

      {showConfirm && <ConfirmModal onConfirm={reset} onCancel={() => setShowConfirm(false)} />}
      {winner && <WinnerModal winner={winner} onReset={reset} />}
    </div>
  );
}

export default App;
