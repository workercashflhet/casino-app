'use client';

import { useState } from 'react';

const symbols = ['🍒', '🍋', '🍇', '💎', '7️⃣'];

export default function SlotGame() {
  const [reels, setReels] = useState(['🍒', '🍒', '🍒']);
  const [bet, setBet] = useState(10);
  const [balance, setBalance] = useState(1000);

  const spin = () => {
    if (balance < bet) return;

    const newReels = reels.map(() => symbols[Math.floor(Math.random() * symbols.length)]);
    setReels(newReels);

    let win = 0;
    if (newReels[0] === newReels[1] && newReels[1] === newReels[2]) {
      win = bet * 5; // Jackpot
    } else if (newReels[0] === newReels[1] || newReels[1] === newReels[2]) {
      win = bet * 2;
    }

    setBalance(balance - bet + win);
  };

  return (
    <div className="text-center">
      <h2 className="text-2xl mb-4">Slot Machine</h2>
      <div className="flex justify-center space-x-4 mb-4">
        {reels.map((symbol, i) => (
          <div key={i} className="text-6xl border p-4">{symbol}</div>
        ))}
      </div>
      <div className="mb-4">
        <label>Bet: </label>
        <input
          type="number"
          value={bet}
          onChange={(e) => setBet(Number(e.target.value))}
          className="border p-2"
        />
      </div>
      <p>Balance: {balance}</p>
      <button onClick={spin} className="bg-blue-500 text-white px-4 py-2 rounded">
        Spin
      </button>
    </div>
  );
}