interface WinnerModalProps {
  winner: string;
  onReset: () => void;
}

export default function WinnerModal({ winner, onReset }: WinnerModalProps) {
  return (
    <div className="modal-overlay">
      <div className="modal">
        <h2>🏆</h2>
        <h3>¡{winner} ganaron!</h3>
        <p>Partida terminada</p>
        <button className="btn btn-reset" onClick={onReset}>
          Nueva partida
        </button>
      </div>
    </div>
  );
}
