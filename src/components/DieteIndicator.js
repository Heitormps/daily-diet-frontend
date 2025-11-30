export default function DietIndicator({ insideDiet }) {
  return (
    <div className="flex items-center gap-2">
      <div
        className={`w-4 h-4 rounded-full ${
          insideDiet ? "bg-green-500" : "bg-red-500"
        }`}
      ></div>

      <span className="font-medium">
        {insideDiet ? "Dentro da dieta" : "Fora da dieta"}
      </span>
    </div>
  );
}
