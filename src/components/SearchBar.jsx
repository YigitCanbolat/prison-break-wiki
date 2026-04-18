// components/SearchBar.jsx
export default function SearchBar({ value, onChange, placeholder = 'Search...' }) {
  return (
    <div className="relative group">
      <div className="absolute left-4 top-1/2 -translate-y-1/2 text-prison-fog group-focus-within:text-prison-gold transition-colors duration-300 z-10">
        <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <circle cx="11" cy="11" r="8" />
          <path d="m21 21-4.35-4.35" />
        </svg>
      </div>
      <input
        type="text"
        value={value}
        onChange={e => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full relative z-0 bg-prison-gray border border-prison-steel focus:border-prison-gold focus:ring-1 focus:ring-prison-gold focus:shadow-[0_0_15px_rgba(201,168,76,0.3)] outline-none
                   pl-11 pr-4 py-3 font-mono text-sm text-prison-cream placeholder-prison-bar
                   transition-all duration-300"
      />
    </div>
  );
}
