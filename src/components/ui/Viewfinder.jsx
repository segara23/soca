import { cn } from '../../lib/cn.js'

const CORNERS = [
  'top-(--vf-inset) left-(--vf-inset) border-t border-l',
  'top-(--vf-inset) right-(--vf-inset) border-t border-r',
  'bottom-(--vf-inset) right-(--vf-inset) border-b border-r',
  'bottom-(--vf-inset) left-(--vf-inset) border-b border-l',
]

/**
 * Four L-shaped corner brackets filling the nearest positioned ancestor. Colour = currentColor,
 * so set it with a text-* class. Arm length and inset default to 28px and 1rem (1.5rem at lg).
 */
export function Viewfinder({ className = 'text-bone/60', arm, inset }) {
  const style = {}
  if (arm) style['--vf-arm'] = arm
  if (inset) style['--vf-inset'] = inset
  return (
    <span
      aria-hidden="true"
      className={cn(
        'pointer-events-none absolute inset-0 block [--vf-arm:28px] [--vf-inset:1rem] lg:[--vf-inset:1.5rem]',
        className,
      )}
      style={style}
    >
      {CORNERS.map((corner) => (
        <span key={corner} className={cn('absolute block size-(--vf-arm) border-current', corner)} />
      ))}
    </span>
  )
}
