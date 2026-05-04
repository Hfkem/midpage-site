import { useMemo, useState } from 'react';

type GamePageProps = {
  onBack: () => void;
};

const SYMBOLS = '123456789ABCDEFG'.split('');
const SIZE = 16;
const BLOCK = 4;

function buildSolution() {
  return Array.from({ length: SIZE }, (_, r) =>
    Array.from({ length: SIZE }, (_, c) =>
      SYMBOLS[(BLOCK * (r % BLOCK) + Math.floor(r / BLOCK) + c) % SIZE]
    )
  );
}

function buildInitialGrid(solution: string[][]) {
  return Array.from({ length: SIZE }, (_, r) =>
    Array.from({ length: SIZE }, (_, c) => {
      const isFixed =
        (r % 4 === 0 && c % 2 === 0) ||
        (r % 4 === 1 && c % 3 === 0) ||
        (r % 4 === 2 && c % 5 === 0) ||
        (r % 4 === 3 && c % 7 === 0) ||
        (r % 4 === 0 && c % 7 === 0);

      return {
        value: isFixed ? solution[r][c] : '',
        fixed: isFixed,
      };
    })
  );
}

function validateBoard(grid: string[][]) {
  const validSet = new Set(SYMBOLS);

  for (let r = 0; r < SIZE; r += 1) {
    const rowSet = new Set<string>();
    for (let c = 0; c < SIZE; c += 1) {
      const value = grid[r][c];
      if (!value || !validSet.has(value)) return false;
      if (rowSet.has(value)) return false;
      rowSet.add(value);
    }
  }

  for (let c = 0; c < SIZE; c += 1) {
    const colSet = new Set<string>();
    for (let r = 0; r < SIZE; r += 1) {
      const value = grid[r][c];
      if (colSet.has(value)) return false;
      colSet.add(value);
    }
  }

  for (let br = 0; br < BLOCK; br += 1) {
    for (let bc = 0; bc < BLOCK; bc += 1) {
      const blockSet = new Set<string>();
      for (let r = br * BLOCK; r < br * BLOCK + BLOCK; r += 1) {
        for (let c = bc * BLOCK; c < bc * BLOCK + BLOCK; c += 1) {
          const value = grid[r][c];
          if (blockSet.has(value)) return false;
          blockSet.add(value);
        }
      }
    }
  }

  return true;
}

function GamePage({ onBack }: GamePageProps) {
  const solution = useMemo(buildSolution, []);
  const initialGrid = useMemo(() => buildInitialGrid(solution), [solution]);
  const [grid, setGrid] = useState(initialGrid);
  const [message, setMessage] = useState('請填入 16x16 數獨，完成後按「驗證答案」。');

  const handleChange = (r: number, c: number, raw: string) => {
    const value = raw.trim().toUpperCase();
    if (value.length > 1) return;
    if (value && !SYMBOLS.includes(value)) return;

    setGrid((prev) => {
      const next = prev.map((row) => row.map((cell) => ({ ...cell })));
      next[r][c].value = value;
      return next;
    });
  };

  const handleReset = () => {
    setGrid(initialGrid);
    setMessage('遊戲已重置，歡迎再次挑戰 16x16 數獨！');
  };

  const handleCheck = () => {
    const board = grid.map((row) => row.map((cell) => cell.value));
    const emptyCell = board.some((row) => row.some((value) => !value));
    if (emptyCell) {
      setMessage('尚有空格未填，請繼續完成所有格子。');
      return;
    }

    if (validateBoard(board)) {
      setMessage('恭喜！你成功完成 16x16 數獨，超級炫麗的挑戰完成！');
    } else {
      setMessage('答案尚未正確，請檢查每一列、每一欄與每一個 4x4 區域。');
    }
  };

  return (
    <section className="section-card game-page">
      <div className="game-page-header">
        <h2>16x16 數獨挑戰</h2>
        <p>這是華麗版數獨遊戲，使用 1-9 和 A-G 的 16 種符號。你可以隨時重玩或返回主頁。</p>
      </div>
      <div className="game-action-row">
        <button className="neon-button" type="button" onClick={handleCheck}>
          驗證答案
        </button>
        <button className="neon-button secondary" type="button" onClick={handleReset}>
          重新開始
        </button>
        <button className="neon-button secondary" type="button" onClick={onBack}>
          回到主頁
        </button>
      </div>
      <div className="sudoku-summary">
        <span>可使用符號：</span>
        <strong>{SYMBOLS.join(' ')}</strong>
      </div>
      <div className="sudoku-grid-wrapper">
        <div className="sudoku-grid">
          {grid.map((row, r) => (
            <div className="sudoku-row" key={`row-${r}`}>
              {row.map((cell, c) => (
                <input
                  key={`cell-${r}-${c}`}
                  type="text"
                  maxLength={1}
                  className={`sudoku-cell ${cell.fixed ? 'fixed-cell' : ''}`}
                  value={cell.value}
                  readOnly={cell.fixed}
                  onChange={(e) => handleChange(r, c, e.target.value)}
                />
              ))}
            </div>
          ))}
        </div>
      </div>
      <p className="game-status">{message}</p>
    </section>
  );
}

export default GamePage;
