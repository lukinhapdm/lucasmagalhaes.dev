import { useInView, useReducedMotion } from 'framer-motion'
import { useEffect, useRef } from 'react'
import { cn } from '@/lib/cn'

const GLYPHS = '!<>-_\\/[]{}=+*^?#$%&01ABCDEFXYZ'

function scramble(text: string, revealed: number) {
  let out = ''
  for (let i = 0; i < text.length; i++) {
    const ch = text[i]
    out += i < revealed || ch === ' ' ? ch : GLYPHS[(Math.random() * GLYPHS.length) | 0]
  }
  return out
}

interface DecodeTextProps {
  text: string
  className?: string
  /** Atraso em segundos antes de começar a decodificar. */
  delay?: number
}

/**
 * Texto que "decodifica" de caracteres aleatórios até o original ao entrar na tela.
 * Uma cópia invisível reserva o espaço (sem layout shift) e leitores de tela leem o texto real.
 */
export function DecodeText({ text, className, delay = 0 }: DecodeTextProps) {
  const wrapRef = useRef<HTMLSpanElement>(null)
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(wrapRef, { once: true, amount: 0.2 })
  const reduce = useReducedMotion()

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (reduce) {
      el.textContent = text
      return
    }
    if (!inView) {
      el.textContent = scramble(text, 0)
      return
    }
    const duration = Math.min(1100, 350 + text.length * 30)
    let start = 0
    let last = 0
    let raf = 0
    const tick = (t: number) => {
      if (!start) start = t + delay * 1000
      const p = Math.max(0, (t - start) / duration)
      if (p >= 1) {
        el.textContent = text
        return
      }
      if (t - last > 45) {
        el.textContent = scramble(text, Math.floor(p * text.length))
        last = t
      }
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [text, inView, reduce, delay])

  return (
    <span ref={wrapRef} className={cn('inline-grid', className)}>
      <span className="sr-only">{text}</span>
      <span aria-hidden className="invisible [grid-area:1/1]">
        {text}
      </span>
      <span aria-hidden ref={ref} className="[grid-area:1/1]" />
    </span>
  )
}
