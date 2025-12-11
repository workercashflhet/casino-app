'use client';

import { useState } from 'react';

export default function Recharge() {
  const [amount, setAmount] = useState(10);

  const handleRecharge = async () => {
    const res = await fetch('/api/stripe', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ amount }),
    });
    const data = await res.json();
    if (data.url) {
      window.location.href = data.url;
    }
  };

  return (
    <div className="min-h-screen bg-black text-white flex items-center justify-center p-4">
      <div className="bg-gray-800 p-8 rounded-lg w-full max-w-md">
        <h1 className="text-2xl mb-4 text-center">Recharge Balance</h1>
        <input
          type="number"
          value={amount}
          onChange={(e) => setAmount(Number(e.target.value))}
          className="w-full p-2 mb-4 bg-gray-700 text-white rounded"
          min="1"
        />
        <button onClick={handleRecharge} className="w-full bg-white text-black p-2 rounded">
          Pay with Stripe
        </button>
      </div>
    </div>
  );
}