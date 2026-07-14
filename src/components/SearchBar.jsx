export function SearchBar({ value, onChange }) {
  return (
    <div className="relative">
      <svg
        className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={2}
      >
        <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.35-4.35M17 10a7 7 0 11-14 0 7 7 0 0114 0z" />
      </svg>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Search users by name..."
        aria-label="Search users by name"
        className="w-full rounded-lg border border-slate-300 bg-surface py-2.5 pl-9 pr-3 text-sm
                   font-body text-navy-900 placeholder:text-slate-500
                   focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-teal-500
                   transition-shadow"
      />
    </div>
  );
}
