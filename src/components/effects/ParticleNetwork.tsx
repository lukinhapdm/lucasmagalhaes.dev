import { useReducedMotion } from 'framer-motion'
import { useEffect, useRef } from 'react'
import { cn } from '@/lib/cn'

interface Particle {
  x: number
  y: number
  vx: number
  vy: number
  r: number
  c: 0 | 1
}

const LINK = 130
const MOUSE = 170

/** Rede de partículas em canvas: nós conectados que reagem ao cursor. Pausa fora da tela. */
export function ParticleNetwork({ className }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null)
  const reduce = useReducedMotion()

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return

    let w = 0
    let h = 0
    let particles: Particle[] = []
    let colors: [string, string] = ['#22d3ee', '#8b5cf6']
    const mouse = { x: -9999, y: -9999 }
    let raf = 0
    let visible = true

    const readColors = () => {
      const s = getComputedStyle(document.documentElement)
      colors = [
        s.getPropertyValue('--accent-from').trim(),
        s.getPropertyValue('--accent-to').trim(),
      ]
    }

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = canvas.clientWidth
      h = canvas.clientHeight
      canvas.width = w * dpr
      canvas.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const count = Math.round(Math.min(Math.max((w * h) / 16000, 24), 80))
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        r: Math.random() * 1.2 + 0.8,
        c: Math.random() < 0.5 ? 0 : 1,
      }))
    }

    const draw = (move: boolean) => {
      ctx.clearRect(0, 0, w, h)
      for (const p of particles) {
        if (move) {
          // Leve atração ao cursor para a rede "notar" o mouse.
          const dx = mouse.x - p.x
          const dy = mouse.y - p.y
          const d = Math.hypot(dx, dy)
          if (d < MOUSE && d > 1) {
            p.x += (dx / d) * 0.25
            p.y += (dy / d) * 0.25
          }
          p.x += p.vx
          p.y += p.vy
          if (p.x < 0 || p.x > w) p.vx *= -1
          if (p.y < 0 || p.y > h) p.vy *= -1
        }
      }
      ctx.lineWidth = 1
      for (let i = 0; i < particles.length; i++) {
        const a = particles[i]
        if (!a) continue
        for (let j = i + 1; j < particles.length; j++) {
          const b = particles[j]
          if (!b) continue
          const d = Math.hypot(a.x - b.x, a.y - b.y)
          if (d < LINK) {
            ctx.globalAlpha = (1 - d / LINK) * 0.35
            ctx.strokeStyle = colors[a.c]
            ctx.beginPath()
            ctx.moveTo(a.x, a.y)
            ctx.lineTo(b.x, b.y)
            ctx.stroke()
          }
        }
        const dm = Math.hypot(a.x - mouse.x, a.y - mouse.y)
        if (dm < MOUSE) {
          ctx.globalAlpha = (1 - dm / MOUSE) * 0.6
          ctx.strokeStyle = colors[1]
          ctx.beginPath()
          ctx.moveTo(a.x, a.y)
          ctx.lineTo(mouse.x, mouse.y)
          ctx.stroke()
        }
      }
      for (const p of particles) {
        ctx.globalAlpha = 0.8
        ctx.fillStyle = colors[p.c]
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fill()
      }
      ctx.globalAlpha = 1
    }

    const loop = () => {
      draw(true)
      raf = requestAnimationFrame(loop)
    }
    const start = () => {
      cancelAnimationFrame(raf)
      if (reduce) draw(false)
      else if (visible && !document.hidden) raf = requestAnimationFrame(loop)
    }

    const onMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect()
      mouse.x = e.clientX - rect.left
      mouse.y = e.clientY - rect.top
    }
    const onLeave = () => {
      mouse.x = mouse.y = -9999
    }

    readColors()
    resize()
    start()

    const ro = new ResizeObserver(() => {
      resize()
      start()
    })
    ro.observe(canvas)
    const io = new IntersectionObserver(([entry]) => {
      visible = entry?.isIntersecting ?? true
      if (visible) start()
      else cancelAnimationFrame(raf)
    })
    io.observe(canvas)
    // Recolore ao trocar o tema (classe .light no <html>).
    const mo = new MutationObserver(() => {
      readColors()
      if (reduce) draw(false)
    })
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] })
    document.addEventListener('visibilitychange', start)
    if (!reduce) {
      window.addEventListener('pointermove', onMove, { passive: true })
      document.addEventListener('pointerleave', onLeave)
    }

    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      io.disconnect()
      mo.disconnect()
      document.removeEventListener('visibilitychange', start)
      window.removeEventListener('pointermove', onMove)
      document.removeEventListener('pointerleave', onLeave)
    }
  }, [reduce])

  return <canvas ref={ref} aria-hidden className={cn('pointer-events-none size-full', className)} />
}
