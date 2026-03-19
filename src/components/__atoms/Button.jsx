export default function Button({ children, onClick }) {
  return (
    <button
      onClick={onClick}
      className="px-6 py-3 text-white rounded bg-[#5357B6] hover:bg-[#4349a0] transition"
    >
      {children}
    </button>
  );
}
