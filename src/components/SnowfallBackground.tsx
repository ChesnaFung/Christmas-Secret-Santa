const FLAKES = [
  { left: '6%', size: '10px', duration: '11s', delay: '0s', opacity: 0.45 },
  { left: '16%', size: '14px', duration: '14s', delay: '2s', opacity: 0.35 },
  { left: '28%', size: '9px', duration: '10s', delay: '4s', opacity: 0.5 },
  { left: '42%', size: '12px', duration: '15s', delay: '1s', opacity: 0.3 },
  { left: '55%', size: '10px', duration: '12s', delay: '3s', opacity: 0.45 },
  { left: '68%', size: '15px', duration: '16s', delay: '0.5s', opacity: 0.3 },
  { left: '81%', size: '11px', duration: '13s', delay: '2.5s', opacity: 0.4 },
  { left: '92%', size: '9px', duration: '11s', delay: '5s', opacity: 0.5 },
];

export function SnowfallBackground() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 overflow-hidden">
      {FLAKES.map((flake, idx) => (
        <span
          key={idx}
          className="snowflake-particle text-sky-100/70 select-none"
          style={{
            left: flake.left,
            fontSize: flake.size,
            animationDuration: flake.duration,
            animationDelay: flake.delay,
            opacity: flake.opacity,
          }}
        >
          ❄
        </span>
      ))}
    </div>
  );
}
