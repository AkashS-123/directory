export default function SearchBar({ value, onChange, resultCount, totalCount }) {
  return (
    <div className="search-bar">
      <svg className="search-bar__icon" width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <circle cx="7" cy="7" r="5.25" stroke="currentColor" strokeWidth="1.5" />
        <line x1="10.9" y1="11" x2="14.5" y2="14.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Search by name, email, department, or role…"
        aria-label="Search employees"
      />
      {value && (
        <span className="search-bar__count">
          {resultCount} of {totalCount}
        </span>
      )}
    </div>
  )
}
