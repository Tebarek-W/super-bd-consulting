// src/components/TestTailwind.tsx
export default function TestTailwind() {
  return (
    <div className="p-8">
      <h1 className="text-4xl font-bold text-blue-600 bg-yellow-200 p-4 rounded-lg mb-4">
        Tailwind Basic Test - This should be styled
      </h1>
      <div className="grid grid-cols-3 gap-4">
        <div className="bg-red-500 text-white p-4 rounded">Red Box</div>
        <div className="bg-green-500 text-white p-4 rounded">Green Box</div>
        <div className="bg-blue-500 text-white p-4 rounded">Blue Box</div>
      </div>
      <button className="mt-4 bg-purple-500 hover:bg-purple-600 text-white px-6 py-3 rounded-lg">
        Test Button
      </button>
    </div>
  );
}