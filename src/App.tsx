import { useState } from 'react';
import './App.css';
import Intro from './components/Intro';
import Bio from './components/Bio';
import Game from './components/Game';
import GamePage from './components/GamePage';

function App() {
  const [page, setPage] = useState<'home' | 'game'>('home');

  return (
    <div className="app-shell">
      <header className="app-header">
        <h1>Midpage React TypeScript 華麗網站</h1>
        <p>滿版霓虹、耀眼動畫與 16x16 數獨遊戲，讓網站變得超級炫目。</p>
      </header>

      <main>
        {page === 'home' ? (
          <>
            <Intro />
            <Bio />
            <Game onEnter={() => setPage('game')} />
          </>
        ) : (
          <GamePage onBack={() => setPage('home')} />
        )}
      </main>
    </div>
  );
}

export default App;
