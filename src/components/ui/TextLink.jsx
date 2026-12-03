import { cn } from '../../lib/cn.js'

function isExternal(href) {
  return /^(https?:)?\/\//.test(href)
}

/**
 * Inline text link with a hairline underline (44px tall hit area). Arrows live in the copy itself.
 * tone="paper" for links on the Sewa section.
 */
export function TextLink({ href, tone = 'dark', className, children, ...rest }) {
  const external = isExternal(href)
  return (
    <a
      href={href}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      className={cn(
        'inline-flex min-h-11 items-center gap-2 font-medium underline underline-offset-[6px] transition-opacity duration-tap ease-soft active:opacity-75',
        tone === 'paper'
          ? 'text-paper-ink decoration-paper-line pointer-fine:hover:decoration-paper-ink'
          : 'text-bone decoration-line pointer-fine:hover:decoration-brass',
        className,
      )}
      {...rest}
    >
      {children}
    </a>
  )
}
