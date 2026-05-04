type GameProps = {
  onEnter: () => void;
};

function Game({ onEnter }: GameProps) {
  return (
    <section className="section-card game-entry">
      <h2>小遊戲入口</h2>
      <p>準備好進入超酷的 16x16 數獨遊戲了嗎？按下按鈕進入遊戲頁面。</p>
      <button type="button" className="neon-button large" onClick={onEnter}>
        進入 16x16 數獨
      </button>
    </section>
  );
}

export default Game;
