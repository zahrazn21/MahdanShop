const confetti: [number, number, string, number][] = [
  [8, 18, "#f9a8d4", 30], [12, 70, "#86efac", -40], [17, 34, "#fcd34d", 60],
  [5, 50, "#93c5fd", 10], [47, 12, "#fcd34d", -30], [46, 82, "#c4b5fd", 45],
  [50, 48, "#86efac", 20], [23, 90, "#f9a8d4", -60], [90, 16, "#f9a8d4", 35],
  [94, 68, "#c4b5fd", -20], [83, 88, "#fcd34d", 50], [3, 84, "#f472b6", -15],
];

export default function HeroDecor() {
  return (
    <>
      <div aria-hidden className="pointer-events-none absolute inset-0">
        {confetti.map(([left, top, color, rotate], i) => (
          <span
            key={i}
            className="absolute h-3 w-1.5 animate-float rounded-full"
            style={{
              left: `${left}%`,
              top: `${top}%`,
              backgroundColor: color,
              rotate: `${rotate}deg`,
              animationDelay: `${-i * 0.5}s`,
            }}
          />
        ))}
      </div>
    </>
  );
}

export function HeroDots() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 850 410"
      className="pointer-events-none absolute inset-0 size-full overflow-visible"
      fill="none"
      stroke="white"
      strokeWidth="4"
      strokeLinecap="round"
      strokeDasharray="0 12"
    >
      <path d="M580 52 Q648 20 716 53 Q800 70 815 148 L799 270 Q770 345 684 353 Q590 390 483 318" />
    </svg>
  );
}