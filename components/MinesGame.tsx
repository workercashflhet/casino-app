'use client';

import { useState } from 'react';

export default function MinesGame() {
  const [field, setField] = useState(Array(16).fill(false));
  const [revealed, setRevealed] = useState(Array(16).fill(false));
  const [mines, setMines] = useState<number[]>([]);
  const [bet, setBet] = useState(10);
  const [balance, setBalance] = useState(1000);
  const [gameOver, setGameOver] = useState(false);

  const startGame = () => {
    const newMines: number[] = [];
    while (newMines.length < 3) {
      const pos = Math.floor(Math.random() * 16);
      if (!newMines.includes(pos)) newMines.push(pos);
    }
    setMines(newMines);
    setRevealed(Array(16).fill(false));
    setGameOver(false);
    setBalance(balance - bet);
  };

  const reveal = (index: number) => {
    if (gameOver || revealed[index]) return;
    const newRevealed = [...revealed];
    newRevealed[index] = true;
    setRevealed(newRevealed);
    if (mines.includes(index)) {
      setGameOver(true);
    } else {
      const opened = newRevealed.filter(Boolean).length;
      if (opened === 13) {
        const win = bet * 2;
        setBalance(balance + win);
      }
    }
  };

  return (
    <div className="text-center bg-gray-800 p-4 rounded-lg">
      <h2 className="text-xl mb-4">Mines Game</h2>
      <input
        type="number"
        value={bet}
        onChange={(e) => setBet(Number(e.target.value))}
        className="p-2 bg-gray-700 text-white rounded mb-4"
      />
      <p>Balance: {balance}</p>
      <button onClick={startGame} className="bg-white text-black px-4 py-2 rounded mb-4">
        Start
      </button>
      <div className="grid grid-cols-4 gap-2 mb-4">
        {field.map((_, i) => (
          <button
            key={i}
            onClick={() => reveal(i)}
            className={`w-12 h-12 ${revealed[i] ? (mines.includes(i) ? 'bg-red-500' : 'bg-green-500') : 'bg-gray-600'}`}
            disabled={gameOver}
          >
            {revealed[i] ? (mines.includes(i) ? '💣' : '✅') : '?'}
          </button>
        ))}
      </div>
      {gameOver && <p className="text-red-500">Game Over!</p>}
    </div>
  );
}