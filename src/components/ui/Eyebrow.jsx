import { cn } from '../../lib/cn.js'

/** Mono pill label such as "02 — Layanan". tone="paper" for the Sewa section. */
export function Eyebrow({ tone = 'dark', className, children }) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-pill border px-3 py-1 mono-caps',
        tone === 'paper' ? 'border-paper-line text-paper-mute' : 'border-line text-mute',
        className,
      )}
    >
      {children}
    </span>
  )
}
