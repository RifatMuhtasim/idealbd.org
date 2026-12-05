import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import { useReducedMotion } from '../hooks/useReducedMotion'

const COLORS = ['#ffc93c', '#ff6b6b', '#4cc9f0', '#52b788', '#7b5cd6']

type Piece = { x: number; y: number; vx: number; vy: number; r: number; vr: number; w: number; h: number; c: string }

/** A short confetti shower on a canvas. With reduced motion it shows a calm, static sprinkle instead. */
export default function Confetti({ durationMs = 2600 }: { durationMs?: number }) {
  const ref = useRef<HTMLCanvasElement>(null)
  const reduced = useReducedMotion()

  useEffect(() => {
    if (reduced) return
    const canvas = ref.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return
    const dpr = Math.min(2, window.devicePixelRatio || 1)
    const resize = () => {
      canvas.width = window.innerWidth * dpr
      canvas.height = window.innerHeight * dpr
    }
    resize()
    const W = () => canvas.width
    const pieces: Piece[] = Array.from({ length: 110 }, () => ({
      x: Math.random() * W(),
      y: -Math.random() * canvas.height * 0.5,
      vx: (Math.random() - 0.5) * 3 * dpr,
      vy: (2 + Math.random() * 3.5) * dpr,
      r: Math.random() * Math.PI,
      vr: (Math.random() - 0.5) * 0.2,
      w: (6 + Math.random() * 6) * dpr,
      h: (10 + Math.random() * 8) * dpr,
      c: COLORS[Math.floor(Math.random() * COLORS.length)],
    }))
    const start = performance.now()
    let raf = 0
    const frame = (now: number) => {
      const elapsed = now - start
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      ctx.globalAlpha = elapsed > durationMs - 600 ? Math.max(0, (durationMs - elapsed) / 600) : 1
      for (const p of pieces) {
        p.x += p.vx
        p.y += p.vy
        p.vy += 0.04 * dpr
        p.r += p.vr
        ctx.save()
        ctx.translate(p.x, p.y)
        ctx.rotate(p.r)
        ctx.fillStyle = p.c
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h)
        ctx.restore()
      }
      if (elapsed < durationMs) raf = requestAnimationFrame(frame)
      else ctx.clearRect(0, 0, canvas.width, canvas.height)
    }
    raf = requestAnimationFrame(frame)
    window.addEventListener('resize', resize)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
    }
  }, [reduced, durationMs])

  if (reduced) {
    return (
      <p aria-hidden className="pointer-events-none text-center text-3xl tracking-[0.5em]">
        🎊✨🎉
      </p>
    )
  }
  return createPortal(
    <canvas ref={ref} aria-hidden className="pointer-events-none fixed inset-0 z-[55] h-full w-full" />,
    document.body,
  )
}
