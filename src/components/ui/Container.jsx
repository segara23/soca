import { cn } from '../../lib/cn.js'

/** Centred page width (max 1440px) with the responsive gutter. Same as the `page-container` class. */
export function Container({ as: Tag = 'div', className, children, ...rest }) {
  return (
    <Tag className={cn('page-container', className)} {...rest}>
      {children}
    </Tag>
  )
}

/** 4 / 6 / 12-column grid (base / md / lg). Same as the `page-grid` class. */
export function Grid({ as: Tag = 'div', className, children, ...rest }) {
  return (
    <Tag className={cn('page-grid', className)} {...rest}>
      {children}
    </Tag>
  )
}
