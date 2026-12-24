import { useConfig } from '../context'
import { useBasemap } from '../hooks/useBasemap'

/**
 * Mentions légales des tuiles affichées, en bas à droite.
 *
 * Toujours visibles, jamais derrière un bouton : c'est la condition d'usage des données
 * OpenStreetMap. Elles suivent le fond : rien sous Google, qui porte les siennes.
 */
export function Attribution() {
  const { credits } = useBasemap()
  const { enabled } = useConfig().watermark
  if (credits.length === 0) return null
  return (
    <div className={enabled ? 'm3d-credits m3d-credits-marked' : 'm3d-credits'}>
      {credits.map((c) => (
        <a key={c.label} href={c.url} target="_blank" rel="noopener noreferrer">
          {c.label}
        </a>
      ))}
    </div>
  )
}
