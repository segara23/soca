import { useCallback, useEffect, useMemo, useState } from 'react'
import { IntroContext } from './useIntro.js'

const STORAGE_KEY = 'soca-intro'
// Safety net: if the intro never calls finish(), the page still becomes fully interactive.
const MAX_INTRO_MS = 4000

function readInitialState() {
  if (typeof window === 'undefined') return { playIntro: false, returning: false, reduced: false }
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  let seen = false
  try {
    seen = window.sessionStorage.getItem(STORAGE_KEY) === '1'
  } catch {
    seen = false
  }
  return { playIntro: !reduced && !seen, returning: !reduced && seen, reduced }
}

/** Decides once per page load whether the shutter intro plays; read it with useIntro() from ./useIntro.js. */
export function IntroProvider({ children }) {
  const [initial] = useState(readInitialState)
  const [introDone, setIntroDone] = useState(!initial.playIntro)

  useEffect(() => {
    if (!initial.playIntro) return undefined
    try {
      window.sessionStorage.setItem(STORAGE_KEY, '1')
    } catch {
      // Storage can be blocked (private mode); the intro then simply plays again next load.
    }
    const timer = window.setTimeout(() => setIntroDone(true), MAX_INTRO_MS)
    return () => window.clearTimeout(timer)
  }, [initial.playIntro])

  const finish = useCallback(() => setIntroDone(true), [])

  const value = useMemo(() => ({ ...initial, introDone, finish }), [initial, introDone, finish])

  return <IntroContext value={value}>{children}</IntroContext>
}
