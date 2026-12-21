import type { MapTheme } from '../../theme/types'

/**
 * Position du menu « … » d'une ligne, dans le repère de la carte : sous le bouton, aligné
 * sur son bord droit, sans dépasser les bords. Partagé par la recherche et la sélection.
 */
export function rowMenuPosition(root: Element, btn: Element, theme: MapTheme): { left: number; top: number } {
  const rr = root.getBoundingClientRect()
  const r = btn.getBoundingClientRect()
  const width = theme.sizing.rowMenuW
  const edge = theme.spacing.edge
  const left = Math.min(r.right - rr.left - width, rr.width - width - edge)
  return { left: Math.max(edge, left), top: r.bottom - rr.top + theme.spacing.rowMenuGap }
}
