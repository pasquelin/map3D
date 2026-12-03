import { useState } from 'react'
import { formatLabel, symbolText } from '../../labels/mergeLabels'
import { useLabels } from '../context'
import { useDrawing } from '../hooks/useDrawing'

/**
 * Barre de pose d'un graphique tactique **multi-points** : nom de l'entrée, points posés
 * sur le minimum exigé, nom (commentaire) facultatif, valider / annuler.
 *
 * Montée par `<DrawLayer>` pendant la pose seulement, avec `key` = clé de l'entrée : un
 * autre graphique choisi pendant la pose repart d'un nom vide. Rien à câbler côté hôte. Les
 * gestes clavier (Entrée, Échap) et le double-clic agissent sur la carte sans elle : la
 * barre rend visibles des commandes qui, sans elle, resteraient à deviner.
 */
export function SymbolGraphicBar() {
  const labels = useLabels()
  const { symbols } = useDrawing()
  const [title, setTitle] = useState('')
  const g = symbols.graphic
  if (!g) return null
  const entry = symbols.catalog.entries.find((e) => e.key === g.key)
  const name = entry ? symbolText(labels, entry).label : g.key
  // Couleur résolue à l'armement (catalogue, sinon affiliation) : la même que le trait.
  const color = g.color ?? 'currentColor'
  const enough = g.points >= g.minPoints

  return (
    <div className="m3d-panel m3d-symgraphic-bar" role="group" aria-label={name}>
      <div className="m3d-symgraphic-head">
        <span className="m3d-tagdot" style={{ background: color }} />
        <span className="m3d-symgraphic-name">{name}</span>
        <button type="button" className="m3d-confirm-cancel" onClick={symbols.cancelGraphic}>
          {labels.symbols.graphicCancel}
        </button>
        <button type="button" className="m3d-confirm-ok" disabled={!enough} onClick={() => symbols.finishGraphic()}>
          {labels.symbols.graphicFinish}
        </button>
      </div>
      <div className="m3d-symgraphic-progress" role="status">
        {formatLabel(labels.symbols.graphicProgress, { count: g.points, min: g.minPoints })}
        {' · '}
        {labels.symbols.graphicInstructions}
      </div>
      <input
        className="m3d-symgraphic-title"
        value={title}
        placeholder={labels.symbols.graphicTitle}
        aria-label={labels.symbols.graphicTitle}
        onChange={(e) => {
          setTitle(e.target.value)
          symbols.setGraphicTitle(e.target.value)
        }}
        // Les raccourcis de la carte ignorent un champ de saisie : Entrée et Échap y
        // sont donc relayés ici, sinon valider exigerait de quitter le champ.
        onKeyDown={(e) => {
          if (e.key === 'Enter') symbols.finishGraphic()
          else if (e.key === 'Escape') symbols.cancelGraphic()
        }}
      />
    </div>
  )
}
