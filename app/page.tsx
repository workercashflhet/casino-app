import SlotGame from '@/components/SlotGame';
import DiceGame from '@/components/DiceGame';
import MinesGame from '@/components/MinesGame';
import CoinFlipGame from '@/components/CoinFlipGame';

export default function Home() {
  return (
    <div className="min-h-screen bg-black text-white p-8">
      <h1 className="text-4xl font-bold text-center mb-8">Welcome to Casino</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        <SlotGame />
        <DiceGame />
        <MinesGame />
        <CoinFlipGame />
      </div>
      <div className="text-center mt-8">
        <a href="/register" className="bg-white text-black px-4 py-2 rounded mr-4">Register</a>
        <a href="/login" className="bg-white text-black px-4 py-2 rounded mr-4">Login</a>
        <a href="/recharge" className="bg-white text-black px-4 py-2 rounded mr-4">Recharge</a>
        <a href="/admin" className="bg-white text-black px-4 py-2 rounded">Admin</a>
      </div>
    </div>
  );
}
