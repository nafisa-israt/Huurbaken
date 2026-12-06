export default function Logo({ light = false, className = "" }) {
  return (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      <svg width="34" height="34" viewBox="0 0 64 64" fill="none" aria-hidden="true">
        <path
          d="M8 28 L32 8 L56 28"
          stroke="#C4562F"
          strokeWidth="5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M18 30v26M46 30v26M18 43h28"
          stroke={light ? "#F6F1E7" : "#0F2A24"}
          strokeWidth="5"
          strokeLinecap="round"
        />
      </svg>
      <span className="font-display text-2xl font-semibold tracking-tight">
        Huurbaken
      </span>
    </span>
  );
}