const PIECES = ['⭐', '✨', '🌟', '⭐', '✨', '🌟', '⭐', '✨']

/** Stars flying out of the tapped answer. Rendered only when motion is allowed. */
export default function StarBurst() {
  return (
    <span aria-hidden className="pointer-events-none absolute inset-0">
      {PIECES.map((p, i) => (
        <span
          key={i}
          className="absolute top-1/2 left-1/2 animate-burst text-2xl"
          style={{ ['--r' as string]: `${i * 45}deg`, animationDelay: `${(i % 2) * 60}ms` }}
        >
          {p}
        </span>
      ))}
    </span>
  )
}
