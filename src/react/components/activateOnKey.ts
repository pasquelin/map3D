import type { KeyboardEvent } from 'react'

/** Entrée ou Espace déclenche `action`, comme sur un vrai bouton — pour un `role="button"`. */
export function activateOnKey(action: () => void): (e: KeyboardEvent) => void {
  return (e) => {
    if (e.key !== 'Enter' && e.key !== ' ') return
    e.preventDefault()
    action()
  }
}
