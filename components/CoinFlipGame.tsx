'use client';

import { useState } from 'react';

export default function CoinFlipGame() {
  const [result, setResult] = useState<'heads' | 'tails' | null>(null);
  const [choice, setChoice] = useState<'heads' | 'tails' | null>(null);
  const [bet, setBet] = useState(10);
  const [balance, setBalance] = useState(1000);
  const [message, setMessage] = useState('');

  const flip = () => {
    if (!choice || balance < bet) return;
    const flipResult = Math.random() < 0.5 ? 'heads' : 'tails';
    setResult(flipResult);
    if (flipResult === choice) {
      setBalance(balance - bet + bet * 1.95);
      setMessage('Win!');
    } else {
      setBalance(balance - bet);
      setMessage('Lose!');
    }
  };

  return (
    <div className="text-center bg-gray-800 p-4 rounded-lg">
      <h2 className="text-xl mb-4">Coin Flip</h2>
      <div className="mb-4">
        <button onClick={() => setChoice('heads')} className={`px-4 py-2 rounded mr-2 ${choice === 'heads' ? 'bg-blue-500' : 'bg-gray-600'}`}>
          Heads
        </button>
        <button onClick={() => setChoice('tails')} className={`px-4 py-2 rounded ${choice === 'tails' ? 'bg-blue-500' : 'bg-gray-600'}`}>
          Tails
        </button>
      </div>
      <input
        type="number"
        value={bet}
        onChange={(e) => setBet(Number(e.target.value))}
        className="p-2 bg-gray-700 text-white rounded mb-4"
      />
      <p>Balance: {balance}</p>
      <button onClick={flip} className="bg-white text-black px-4 py-2 rounded mb-4">
        Flip
      </button>
      {result && <p className="text-4xl mb-4">{result === 'heads' ? '🪙 Heads' : '🪙 Tails'}</p>}
      <p>{message}</p>
    </div>
  );
}