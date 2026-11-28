export function ScoreRing({ value, size = 40, label }: { value: number; size?: number; label?: string }) {
  const r = 15.5;
  const c = 2 * Math.PI * r;
  const color = value >= 85 ? "#16a34a" : value >= 70 ? "#f59e0b" : "#ef4444";
  return (
    <span className="relative inline-grid shrink-0 place-items-center" style={{ width: size, height: size }}>
      <svg viewBox="0 0 36 36" className="absolute inset-0 -rotate-90" aria-hidden="true">
        <circle cx="18" cy="18" r={r} fill="none" stroke="#eceae6" strokeWidth="3.5" />
        <circle cx="18" cy="18" r={r} fill="none" stroke={color} strokeWidth="3.5" strokeLinecap="round" strokeDasharray={`${(value / 100) * c} ${c}`} />
      </svg>
      <span className="relative text-[0.72em] font-bold text-ink" style={{ fontSize: size * 0.3 }}>
        {value}
      </span>
      {label && <span className="sr-only">{label}</span>}
    </span>
  );
}
