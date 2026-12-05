/** A friendly timer: the sun travels across the sky while a soft bar fills. No numbers. */
export default function SunTimer({ progress, label }: { progress: number; label: string }) {
  const p = Math.max(0, Math.min(1, progress))
  const left = 6 + p * 88
  const lift = Math.sin(Math.PI * p) * 18
  return (
    <div
      className="relative h-16"
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(p * 100)}
    >
      <div className="absolute inset-x-0 bottom-2 h-3 overflow-hidden rounded-full bg-white/80 ring-1 ring-ink/5">
        <div
          className="h-full rounded-full bg-gradient-to-r from-sun to-coral transition-[width] duration-300 ease-linear"
          style={{ width: `${p * 100}%` }}
        />
      </div>
      <span aria-hidden className="absolute right-0 bottom-5 text-2xl opacity-80">
        🌈
      </span>
      <span
        aria-hidden
        className="absolute text-4xl drop-shadow transition-[left,bottom] duration-300 ease-linear"
        style={{ left: `${left}%`, bottom: `${12 + lift}px`, transform: 'translateX(-50%)' }}
      >
        ☀️
      </span>
    </div>
  )
}
