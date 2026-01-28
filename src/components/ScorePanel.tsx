import MatchSticks from "./MatchSticks";

interface ScorePanelProps {
  score: number;
}

export default function ScorePanel({ score }: ScorePanelProps) {
  const buenas = Math.max(score - 15, 0);
  const malas = Math.min(score, 15);
  const phase = score < 15 ? "Malas" : "Buenas";

  return (
    <div className="score-panel">
      <div className="score-number">
        {score} <small>{phase}</small>
      </div>

      <div className="score-section">
        <span className={`section-label ${score >= 15 ? "active" : ""}`}>Buenas</span>
        <MatchSticks count={buenas} />
      </div>

      <div className="score-divider" />

      <div className="score-section">
        <span className={`section-label ${score < 15 ? "active" : ""}`}>Malas</span>
        <MatchSticks count={malas} />
      </div>
    </div>
  );
}
