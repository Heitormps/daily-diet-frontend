export default function Input({ label, ...rest }) {
  return (
    <div className="mb-4">
      <label className="block mb-1 font-medium">{label}</label>
      <input
        {...rest}
        className="
          w-full border border-gray-300 
          rounded-lg px-3 py-2 
          focus:outline-none focus:ring-2 focus:ring-blue-500
        "
      />
    </div>
  );
}
