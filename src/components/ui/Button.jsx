import { cn } from '../../lib/cn.js'
import { ArrowUpRight } from './Icons.jsx'

const BASE =
  'group/btn relative isolate inline-flex min-h-13 select-none items-center gap-4 whitespace-nowrap rounded-pill font-sans text-button active:scale-[.98]'

const VARIANTS = {
  primary: 'bg-brass py-2 pr-2 pl-6 text-ink transition-transform duration-tap ease-soft',
  paper: 'bg-paper-ink py-2 pr-2 pl-6 text-paper transition-transform duration-tap ease-soft',
  secondary:
    'overflow-hidden border border-line px-6 py-3 text-bone [transition:transform_120ms_var(--ease-soft),color_500ms_var(--ease-soft)] pointer-fine:hover:text-ink',
}

const CIRCLE = {
  primary: 'bg-ink text-bone',
  paper: 'bg-paper text-paper-ink',
}

function isExternal(href) {
  return /^(https?:)?\/\//.test(href)
}

/**
 * Pill button. primary = brass fill + ink icon circle; paper = paper-ink fill for the Sewa section;
 * secondary = hairline outline with a bone fill wiping in from the left on hover.
 * Renders <a> when `href` is given (external http links open in a new tab), otherwise <button>.
 * `icon`: a component from Icons.jsx; defaults to ArrowUpRight for primary/paper, none for secondary;
 * pass null to remove it.
 */
export function Button({
  variant = 'primary',
  href,
  icon,
  full = false,
  type = 'button',
  className,
  children,
  ...rest
}) {
  const Icon = icon === undefined ? (variant === 'secondary' ? null : ArrowUpRight) : icon
  const filled = variant !== 'secondary'
  const Tag = href ? 'a' : 'button'
  const tagProps = href
    ? { href, ...(isExternal(href) ? { target: '_blank', rel: 'noopener noreferrer' } : {}) }
    : { type }

  return (
    <Tag
      className={cn(
        BASE,
        VARIANTS[variant],
        full && 'w-full',
        full && Icon ? 'justify-between' : 'justify-center',
        filled && !Icon && 'pr-6',
        className,
      )}
      {...tagProps}
      {...rest}
    >
      {variant === 'secondary' && (
        <span
          aria-hidden="true"
          className="absolute inset-0 -z-10 block origin-left scale-x-0 rounded-pill bg-bone transition-transform duration-ui ease-soft pointer-fine:group-hover/btn:scale-x-100"
        />
      )}
      <span>{children}</span>
      {Icon &&
        (filled ? (
          <span
            aria-hidden="true"
            className={cn(
              'grid size-9 shrink-0 place-items-center rounded-pill transition-transform duration-short ease-soft pointer-fine:group-hover/btn:translate-x-[2px] pointer-fine:group-hover/btn:-translate-y-[2px] pointer-fine:group-hover/btn:scale-105',
              CIRCLE[variant],
            )}
          >
            <Icon size={18} />
          </span>
        ) : (
          <Icon size={18} />
        ))}
    </Tag>
  )
}
