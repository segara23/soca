import { createContext, useContext } from 'react'

export const IntroContext = createContext({
  playIntro: false,
  returning: false,
  reduced: false,
  introDone: true,
  finish: () => {},
})

/**
 * playIntro: the full shutter intro runs this load (first visit in the session, motion allowed).
 * returning: intro already seen this session → short timeline (letters from 0.1s, nav at 0.6s).
 * reduced: prefers-reduced-motion at load.
 * introDone: false only while the shutter intro is running; finish() sets it true
 * (a 4s safety timer also does, so nothing waits forever).
 */
export function useIntro() {
  return useContext(IntroContext)
}
