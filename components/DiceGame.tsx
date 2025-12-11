'use client';

import { useState } from 'react';

export default function DiceGame() {
  const [dice1, setDice1] = useState(1);
  const [dice2, setDice2] = useState(1);
  const [bet, setBet] = useState(10);
  const [balance, setBalance] = useState(1000);
  const [result, setResult] = useState('');

  const roll = () => {
    if (balance < bet) return;
    const d1 = Math.floor(Math.random() * 6) + 1;
    const d2 = Math.floor(Math.random() * 6) + 1;
    setDice1(d1);
    setDice2(d2);
    let win = 0;
    if (d1 === d2) win = bet * 2; // Double
    else if (d1 + d2 === 7) win = bet * 1.5; // Sum 7
    setBalance(balance - bet + win);
    setResult(win > 0 ? `Win ${win}!` : 'Lose');
  };

  return (
    <div className="text-center bg-gray-800 p-4 rounded-lg">
      <h2 className="text-xl mb-4">Dice Game</h2>
      <div className="flex justify-center space-x-4 mb-4">
        <div className="text-4xl">🎲{dice1}</div>
        <div className="text-4xl">🎲{dice2}</div>
      </div>
      <input
        type="number"
        value={bet}
        onChange={(e) => setBet(Number(e.target.value))}
        className="p-2 bg-gray-700 text-white rounded mb-4"
      />
      <p>Balance: {balance}</p>
      <p>{result}</p>
      <button onClick={roll} className="bg-white text-black px-4 py-2 rounded">
        Roll
      </button>
    </div>
  );
}