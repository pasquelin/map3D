import { useEffect, useState } from 'react'
import type { BasemapState } from '../../core/MapEngine'
import { useMapContext } from '../context'

/** Fond de carte publié par le moteur. L'objet est stable : pas de rendu sans vrai changement. */
export function useBasemap(): BasemapState {
  const { engine } = useMapContext()
  const [basemap, setBasemap] = useState(() => engine.getBasemap())
  useEffect(() => engine.on('basemap', setBasemap), [engine])
  return basemap
}
