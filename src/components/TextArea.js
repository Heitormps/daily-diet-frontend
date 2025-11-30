export default function TextArea({ label, ...rest }) {
  return (
    <div className="mb-4">
      <label className="block mb-1 font-medium">{label}</label>

      <textarea
        {...rest}
        className="
          w-full border border-gray-300 
          rounded-lg px-3 py-2 
          h-24 resize-none
          focus:outline-none focus:ring-2 focus:ring-blue-500
        "
      />
    </div>
  );
}
