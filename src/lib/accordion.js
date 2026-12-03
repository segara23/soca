import { useCallback, useState } from 'react'

/** ids for one accordion item: `${id}-trigger` and `${id}-panel`. */
export function accordionIds(id) {
  return { triggerId: `${id}-trigger`, panelId: `${id}-panel` }
}

/** Spread onto the trigger <button>: id, aria-expanded, aria-controls. */
export function accordionTriggerProps(id, open) {
  const { triggerId, panelId } = accordionIds(id)
  return { id: triggerId, 'aria-expanded': open, 'aria-controls': panelId }
}

/** One-open-at-a-time state: const [openId, toggle, setOpenId] = useSingleOpen(); toggle(id). */
export function useSingleOpen(initial = null) {
  const [openId, setOpenId] = useState(initial)
  const toggle = useCallback((id) => setOpenId((current) => (current === id ? null : id)), [])
  return [openId, toggle, setOpenId]
}
