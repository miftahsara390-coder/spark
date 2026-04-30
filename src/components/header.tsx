export default function Header({ streak }: { streak: number }) {
  return (
    <header className="w-full">
      
      <div className="flex justify-between items-center p-4">
        <h1 className="text-2xl font-bold">✨ Spark</h1>

        <div className="flex items-center gap-2 bg-orange-100 text-orange-600 px-3 py-1 rounded-full">
          <span>{streak} days</span>
          <span>🔥</span>
        </div>
      </div>
      <div className="px-4 mt-2">
        <h2 className="text-xl font-bold">
          good morning, sara! 👋
        </h2>
        <p className="text-sm text-gray-500">
          ready for your daily spark?
        </p>
      </div>

    </header>
  );
}