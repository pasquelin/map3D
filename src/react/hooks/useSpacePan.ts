import { useCallback, useEffect, useRef } from 'react'
import type { DragMode, MapEngine } from '../../core/MapEngine'
import { isActiveMap } from '../activeMap'
import { inTextInput } from '../components/shortcuts'

export type SpacePanOptions = {
  /** Un outil capte-t-il les gestes ? Sinon la barre espace garde son rôle dans la page. */
  canHold: () => boolean
  /** Gèle (`true`) puis reprend (`false`) le geste de l'outil. */
  onHold: (held: boolean) => void
  /** Maj enfoncée ou relâchée, barre espace tenue ou non. */
  onShift?: (down: boolean) => void
}

/**
 * Barre espace maintenue = déplacement temporaire de la caméra ; Espace+Maj = rotation.
 * Relâcher (ou défocaliser la fenêtre) rend la main à l'outil, geste intact. Partagé par
 * les outils de dessin et la loupe.
 *
 * Rend la fonction de relâchement, d'identité stable : l'appelant la joue quand l'outil
 * s'éteint barre enfoncée.
 */
export function useSpacePan(engine: MapEngine, overlay: HTMLElement, opts: SpacePanOptions): () => void {
  const latest = useRef(opts)
  latest.current = opts
  const prevMode = useRef<DragMode | null>(null)

  const release = useCallback(() => {
    latest.current.onShift?.(false)
    if (prevMode.current === null) return
    engine.setDrawingSuspended(false)
    latest.current.onHold(false)
    engine.setDragMode(prevMode.current)
    prevMode.current = null
    overlay.parentElement?.classList.remove('m3d-space-pan')
  }, [engine, overlay])

  useEffect(() => {
    const onDown = (e: KeyboardEvent) => {
      if (inTextInput(e) || !isActiveMap(engine)) return
      if (e.code === 'Space' && !e.repeat && latest.current.canHold()) {
        e.preventDefault()
        if (prevMode.current !== null) return
        prevMode.current = engine.getDragMode()
        engine.setDrawingSuspended(true)
        latest.current.onHold(true)
        overlay.parentElement?.classList.add('m3d-space-pan')
        if (e.shiftKey) engine.setDragMode('rotate')
      } else if (e.key === 'Shift') {
        if (prevMode.current !== null) engine.setDragMode('rotate')
        latest.current.onShift?.(true)
      }
    }
    const onUp = (e: KeyboardEvent) => {
      if (e.code === 'Space') release()
      else if (e.key === 'Shift') {
        if (prevMode.current !== null) engine.setDragMode(prevMode.current)
        latest.current.onShift?.(false)
      }
    }
    window.addEventListener('keydown', onDown)
    window.addEventListener('keyup', onUp)
    window.addEventListener('blur', release)
    return () => {
      window.removeEventListener('keydown', onDown)
      window.removeEventListener('keyup', onUp)
      window.removeEventListener('blur', release)
      release()
    }
  }, [engine, overlay, release])

  return release
}
