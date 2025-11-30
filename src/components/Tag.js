export default function Tag({ type = "default", children }) {
  const baseStyles =
    "px-3 py-1 text-xs font-semibold rounded-full inline-block";

  const variants = {
    default: "bg-gray-200 text-gray-700",
    success: "bg-green-200 text-green-700",
    danger: "bg-red-200 text-red-700",
    warning: "bg-yellow-200 text-yellow-700",
  };

  const selectedStyle = variants[type] || variants.default;

  return <span className={`${baseStyles} ${selectedStyle}`}>{children}</span>;
}
