import { CheckCircle } from "lucide-react";

export default function HistoryList() {
  const data = [
    { task: "Draw something using only triangles", date: "12 May", color: "purple" },
    { task: "Drink a glass of water mindfully", date: "11 May", color: "green" },
    { task: "Send a kind message to someone", date: "10 May", color: "blue" },
  ];

  return (
    <div className="mt-6 bg-[#f3d9a7] rounded-2xl p-4">

      <h3 className="font-bold mb-4">History</h3>

      <div className="space-y-3">
        {data.map((item, i) => (
          <div key={i} className="flex justify-between items-center">

            <div className="flex items-center gap-2">
              <CheckCircle size={18} className="text-green-500" />
              <span className="text-sm">{item.task}</span>
            </div>

            <span className="text-xs text-gray-600">
              {item.date}
            </span>

          </div>
        ))}
      </div>

    </div>
  );
}