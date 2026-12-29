export default function SearchBar({ value, onChange, onSubmit }) {
  return (
    <form onSubmit={onSubmit} className="flex gap-2 w-full max-w-md">
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Search CIty... "
        aria-label="City Name"
        className="flex-1 px-4 py-2 rounded-lg border border-slate-300 bg-white/80 focus:outline-none focus:ring-2 focus:ring-slate-400"
      />
      <button
        type="submit"
        className="px-4 py-2 rounded-lg bg-slate-800 text-white hover:bg-slate-700 transition"
      >
        Cek
      </button>
    </form>
  )
}