import { accordionIds } from '../../lib/accordion.js'
import { cn } from '../../lib/cn.js'

/**
 * Collapsible region using the grid-template-rows 0fr → 1fr pattern (500ms expo);
 * content fades in 120ms after opening starts. Closed content is inert (unfocusable, hidden from AT).
 * Pair with accordionTriggerProps(id, open) from lib/accordion.js on the trigger button.
 * Reduced motion: instant toggle (global CSS rule).
 */
export function AccordionPanel({ id, open, className, innerClassName, children }) {
  const { triggerId, panelId } = accordionIds(id)
  return (
    <div
      id={panelId}
      role="region"
      aria-labelledby={triggerId}
      inert={!open}
      className={cn(
        'grid transition-[grid-template-rows] duration-ui ease-expo',
        open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]',
        className,
      )}
    >
      <div className="min-h-0 overflow-hidden">
        <div
          className={cn(
            'transition-opacity duration-ui ease-expo',
            open ? 'opacity-100 delay-[120ms]' : 'opacity-0 delay-0',
            innerClassName,
          )}
        >
          {children}
        </div>
      </div>
    </div>
  )
}
