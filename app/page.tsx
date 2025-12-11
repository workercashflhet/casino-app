import SlotGame from '@/components/SlotGame';

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <h1 className="text-4xl font-bold text-center mb-8">Welcome to Casino</h1>
      <SlotGame />
    </div>
  );
}
