import { mdiDotsHorizontal } from '@mdi/js'
import { type ReactNode, useCallback, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { useMapContext } from '../context'
import type { MenuItem } from '../../menu'
import { ContextMenu } from './ContextMenu'
import { useMergedRefs, useNudgeInside } from './panelFit'
import { rowMenuPosition } from './rowMenuPosition'
import { UiIcon } from './UiIcon'
import { useDismiss } from './useDismiss'

type RowKey = string | number

/**
 * Menu « … » d'une liste de lignes (recherche, sélection, loupe) : UN seul ouvert à la
 * fois, rendu en PORTAL à la racine de la carte (jamais rogné par le défilement de la
 * liste), rabattu dans le conteneur et fermé au clic extérieur / molette / Échap.
 *
 * `button` et `panel` sont séparés pour que la ligne place le bouton où elle veut.
 */
export function useRowMenu(): {
  close: () => void
  button: (key: RowKey, label: string | undefined) => ReactNode
  panel: (key: RowKey, items: () => MenuItem[]) => ReactNode
} {
  const { overlay, theme } = useMapContext()
  const root = overlay.parentElement
  const [menu, setMenu] = useState<{ key: RowKey; left: number; top: number } | null>(null)
  const close = useCallback(() => setMenu(null), [])
  // Le nœud du menu sert à DEUX choses : le rabattre dans le conteneur (nudge) et
  // décider si un clic tombe dedans (dismiss). D'où les deux refs fusionnées.
  const menuRef = useRef<HTMLDivElement | null>(null)
  const [, setNudge] = useNudgeInside()
  const setMenuEl = useMergedRefs(setNudge, (el) => {
    menuRef.current = el as HTMLDivElement | null
  })
  useDismiss(menuRef, menu !== null, close, { wheel: true, captureEscape: true })

  const button = (key: RowKey, label: string | undefined) => (
    <button
      type="button"
      className="m3d-mlact"
      aria-haspopup="menu"
      aria-label={label}
      onPointerDown={(e) => e.stopPropagation()}
      onClick={(e) => {
        e.stopPropagation()
        if (menu?.key === key) close()
        else if (root) setMenu({ key, ...rowMenuPosition(root, e.currentTarget, theme) })
      }}
    >
      <UiIcon path={mdiDotsHorizontal} />
    </button>
  )

  const panel = (key: RowKey, items: () => MenuItem[]) =>
    menu?.key === key &&
    root &&
    createPortal(
      // Le menu est PORTALÉ hors du panneau qui le porte, donc hors des zones que surveille
      // son `useDismiss` : sans arrêter le `pointerdown` ici, cliquer une entrée refermait
      // le panneau et démontait le menu AVANT que le `click` n'arrive. `ContextMenu`
      // n'arrête que `click` et `keydown`.
      <div onPointerDown={(e) => e.stopPropagation()}>
        <ContextMenu
          items={items()}
          onClose={close}
          className="m3d-mlmenu"
          style={{ left: menu.left, top: menu.top }}
          panelRef={setMenuEl}
        />
      </div>,
      root,
    )

  return { close, button, panel }
}
