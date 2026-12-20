import { AnimatePresence, m, useReducedMotion } from 'framer-motion'
import { useEffect, useRef, useState, type KeyboardEvent } from 'react'
import { useTranslation } from 'react-i18next'
import type { ContactCommand } from '@/components/contact/contactCommands'
import { cn } from '@/lib/cn'

type Entry = { id: number; command: string; output: string[]; error?: boolean }

const PROMPT = (
  <span className="shrink-0 text-accent">
    lucas@dev<span className="text-muted">:</span>
    <span className="text-[var(--accent-to)]">~</span>
    <span className="text-muted">$</span>
  </span>
)

/** Terminal interativo: digite ou clique num comando para abrir redes e baixar o CV. */
export function ContactTerminal({ commands }: { commands: ContactCommand[] }) {
  const { t } = useTranslation()
  const reduce = useReducedMotion()
  const [entries, setEntries] = useState<Entry[]>([])
  const [value, setValue] = useState('')
  const [cursor, setCursor] = useState<number | null>(null)
  const nextId = useRef(0)
  const inputRef = useRef<HTMLInputElement>(null)
  const bodyRef = useRef<HTMLDivElement>(null)
  const names = [...commands.map((c) => c.name), 'help', 'clear']

  // Mantém a última saída visível, sem rolar a página.
  useEffect(() => {
    const el = bodyRef.current
    if (el) el.scrollTop = el.scrollHeight
  }, [entries])

  function resolve(name: string): Omit<Entry, 'id' | 'command'> {
    if (name === 'help') {
      const width = Math.max(...names.map((n) => n.length)) + 2
      return {
        output: [
          t('contact.terminal.helpTitle'),
          ...commands.map((c) => `  ${c.name.padEnd(width)}${c.description}`),
          `  ${'help'.padEnd(width)}${t('contact.terminal.helpDesc')}`,
          `  ${'clear'.padEnd(width)}${t('contact.terminal.clearDesc')}`,
        ],
      }
    }
    const cmd = commands.find((c) => c.name === name)
    if (cmd) return { output: cmd.run() }
    return { output: [t('contact.terminal.notFound', { cmd: name })], error: true }
  }

  function execute(raw: string) {
    const name = raw.trim().toLowerCase()
    setValue('')
    setCursor(null)
    if (!name) return
    if (name === 'clear') {
      setEntries([])
      return
    }
    setEntries((prev) => [...prev, { id: nextId.current++, command: name, ...resolve(name) }])
  }

  // Enter executa, Tab completa, ↑/↓ navegam pelo histórico.
  function handleKey(e: KeyboardEvent<HTMLInputElement>) {
    if (e.key === 'Enter') return execute(value)
    if (e.key === 'Tab') {
      const match = value && names.find((n) => n.startsWith(value.trim().toLowerCase()))
      if (match) {
        e.preventDefault()
        setValue(match)
      }
      return
    }
    if (e.key !== 'ArrowUp' && e.key !== 'ArrowDown') return
    const history = entries.map((en) => en.command)
    if (!history.length) return
    e.preventDefault()
    const base = cursor ?? history.length
    const next = Math.min(history.length, Math.max(0, base + (e.key === 'ArrowUp' ? -1 : 1)))
    setCursor(next)
    setValue(history[next] ?? '')
  }

  return (
    <div className="overflow-hidden rounded-xl border border-border bg-bg/60">
      <div className="flex items-center gap-2 border-b border-border px-4 py-2.5">
        <span className="size-2.5 rounded-full bg-[#ff5f57]" />
        <span className="size-2.5 rounded-full bg-[#febc2e]" />
        <span className="size-2.5 rounded-full bg-[#28c840]" />
        <span className="ml-2 font-mono text-xs text-muted">lucas@dev — contact</span>
      </div>

      <div
        ref={bodyRef}
        onClick={() => inputRef.current?.focus({ preventScroll: true })}
        className="h-56 cursor-text overflow-y-auto p-4 font-mono text-[12.5px] leading-6 sm:text-[13px]"
      >
        <p className="text-muted">{t('contact.terminal.welcome')}</p>
        <div role="log" aria-live="polite">
          <AnimatePresence initial={false}>
            {entries.map((en) => (
              <m.div
                key={en.id}
                initial={reduce ? false : { opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2 }}
              >
                <div className="flex gap-2">
                  {PROMPT}
                  <span className="text-fg">{en.command}</span>
                </div>
                {en.output.map((line, i) => (
                  <div
                    key={i}
                    className={cn('whitespace-pre', en.error ? 'text-warning' : 'text-muted')}
                  >
                    {line}
                  </div>
                ))}
              </m.div>
            ))}
          </AnimatePresence>
        </div>
        <label className="flex items-center gap-2">
          {PROMPT}
          <span className="sr-only">{t('contact.terminal.label')}</span>
          <input
            ref={inputRef}
            value={value}
            onChange={(e) => setValue(e.target.value)}
            onKeyDown={handleKey}
            placeholder={t('contact.terminal.placeholder')}
            spellCheck={false}
            autoCapitalize="off"
            autoComplete="off"
            className="min-w-0 flex-1 bg-transparent text-fg caret-accent outline-none placeholder:text-muted/50"
          />
        </label>
      </div>

      <div className="flex flex-wrap gap-2 border-t border-border p-3">
        {[...commands.map((c) => c.name), 'help'].map((name) => (
          <button
            key={name}
            type="button"
            onClick={() => execute(name)}
            className="rounded-lg border border-border bg-surface-2 px-2.5 py-1 font-mono text-xs text-muted transition-colors duration-200 hover:border-accent/60 hover:text-accent"
          >
            <span className="text-accent">$</span> {name}
          </button>
        ))}
      </div>
    </div>
  )
}
