import { CheckCircle } from "lucide-react";

function StreakCard() {
  const days = [
    { day: "Tue", done: true },
    { day: "Wed", done: true },
    { day: "Thu", done: true },
    { day: "Fri", done: true },
    { day: "Sat", done: true },
    { day: "Sun", done: false },
    { day: "Mon", done: false },
  ];

  return (
    <div className="bg-[#f3d9a7] rounded-2xl p-4 mt-4">

      <div className="flex justify-between items-center">
        <h3>Your streak</h3>
        <span className="bg-orange-200 px-2 py-1 rounded-full text-sm">
          5 days 🔥
        </span>
      </div>

      <h2 className="text-2xl font-bold mt-2">
        5 DAYS IN A ROW!
      </h2>

      <div className="flex justify-between mt-4">
        {days.map((d, i) => (
          <div key={i} className="flex flex-col items-center">
            <span className="text-xs">{d.day}</span>

            <div className={`mt-1 w-8 h-8 rounded-full flex items-center justify-center ${
              d.done ? "bg-yellow-400" : "bg-gray-300"
            }`}>
              {d.done && <CheckCircle size={16} />}
            </div>
          </div>
        ))}
      </div>

    </div>
  );
}

export default StreakCard;