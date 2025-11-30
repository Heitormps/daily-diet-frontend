import { Link } from "react-router-dom";

export default function MealCard({ id, name, date, insideDiet }) {
  return (
    <Link
      to={`/meal/${id}`}
      className="block p-4 rounded-lg shadow-md bg-white border mb-3"
    >
      <div className="flex justify-between">
        <div>
          <h2 className="font-semibold text-lg">{name}</h2>
          <p className="text-gray-500 text-sm">{date}</p>
        </div>

        <div
          className={`w-3 h-3 rounded-full ${
            insideDiet ? "bg-green-500" : "bg-red-500"
          } self-center`}
        ></div>
      </div>
    </Link>
  );
}
