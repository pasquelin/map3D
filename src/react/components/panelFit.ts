import { useCallback, useLayoutEffect, useRef, useState } from 'react'
import { clamp } from '../../core/math'
import { useConfig, useTheme } from '../context'

// `theme.spacing` est la source de ces deux valeurs. `themeToVars` publie `--m3d-gap`
// en variable CSS (feuille de styles) ; `spacing.edge`, lui, n'est PAS émis en CSS —
// il est lu ici en JS pour le calcul de place disponible. Un seul et même nombre des
// deux côtés qui le consomment, et une charte peut le changer sans qu'ils divergent.
// Les défauts vivent dans `style/panelGeometry`.

/**
 * Placement des surfaces flottantes (panneaux ancrés, flyouts, menus, listes de
 * résultats, barres d'outils) : toutes doivent rester DANS le conteneur de carte,
 * jamais coupées par un bord. Quatre hooks selon le mode d'ancrage, tous bâtis sur
 * le même socle (`usePlacement`) — la mesure, les bornes et la contrainte de
 * hauteur sont écrites une fois ici plutôt que par surface.
 *
 * Chacun rend une **callback ref** (et non un `RefObject`) : la plupart de ces
 * surfaces sont montées/démontées par un parent qui, lui, reste monté. Un objet
 * ref ne notifie pas ce montage — la callback, si, et le placement se rejoue à
 * chaque ouverture sans dépendance artificielle.
 */

/** Callback ref à poser sur la surface à placer (`ref={setEl}`). */
export type PanelRef = (el: HTMLElement | null) => void

/**
 * Compose deux callback refs sur un même élément (une surface qui cumule deux
 * comportements de placement). Arité fixe : un tableau de dépendances de longueur
 * variable est interdit par React.
 */
export function useMergedRefs(a: PanelRef, b: PanelRef): PanelRef {
  return useCallback(
    (el: HTMLElement | null) => {
      a(el)
      b(el)
    },
    [a, b],
  )
}

/** Côté de la barre hôte = suffixe de classe (`m3d-right` → panneau ouvert à gauche). */
export type PanelSide = 'left' | 'right'

type Box = { top: number; bottom: number; left: number; right: number; width: number; height: number }

/** Conteneur de carte englobant, seul repère de placement (jamais le viewport). */
function rootOf(el: HTMLElement): HTMLElement | null {
  return el.closest('.m3d-root')
}

/**
 * Bornes de placement = le conteneur de carte, PAS le viewport : une carte
 * encadrée dans une page ne doit pas laisser ses panneaux déborder hors d'elle.
 * Hors carte (composants exportés seuls), le viewport sert de repli.
 */
function boundsOf(root: HTMLElement | null): Box {
  if (root) return root.getBoundingClientRect()
  return { top: 0, bottom: innerHeight, left: 0, right: innerWidth, width: innerWidth, height: innerHeight }
}

/**
 * Boîte de LAYOUT de `el` en coordonnées viewport : position et dimensions hors
 * transform propre. Les surfaces s'ouvrent sur une animation `scale()/translate()`
 * dont `getBoundingClientRect()` renverrait la géométrie transitoire — on mesure
 * donc via `offset*` (insensible au transform de l'élément), rebasé sur le rect de
 * l'offsetParent (qui, lui, doit inclure les transforms des ancêtres).
 */
function layoutBox(el: HTMLElement): Box {
  const p = el.offsetParent as HTMLElement | null
  const width = el.offsetWidth
  const height = el.offsetHeight
  if (!p) {
    const r = el.getBoundingClientRect()
    return { top: r.top, bottom: r.top + height, left: r.left, right: r.left + width, width, height }
  }
  const pr = p.getBoundingClientRect()
  // `offset*` part du padding-box de l'offsetParent : `client*` compense sa bordure.
  const left = pr.left + p.clientLeft - p.scrollLeft + el.offsetLeft
  const top = pr.top + p.clientTop - p.scrollTop + el.offsetTop
  return { top, bottom: top + height, left, right: left + width, width, height }
}

/**
 * Applique un `max-height` bornant la hauteur RENDUE à `avail`. Écrit deux fois si
 * nécessaire : `max-height` ne borne que la boîte de contenu en `box-sizing:content-box`
 * (le défaut ici), padding et bordure débordent encore — corriger sur `offsetHeight`
 * rend le calcul indépendant du box-sizing effectif.
 */
function fitHeight(el: HTMLElement, avail: number, cap = Number.POSITIVE_INFINITY): number {
  const write = (v: number) => {
    const px = `${Math.round(Math.max(0, v))}px`
    if (el.style.maxHeight !== px) el.style.maxHeight = px
  }
  const target = Math.min(cap, avail)
  write(target)
  let height = el.offsetHeight
  const over = height - avail
  if (over > 0) {
    write(target - over)
    height = el.offsetHeight
  }
  // Rendue à l'appelant : il en a besoin juste après, et la relire lui coûterait un
  // reflux de plus (le style vient d'être écrit).
  return height
}

/** Ce qu'un hook de placement installe une fois l'élément monté. */
type Placement = {
  /** Le placement lui-même, rejoué à chaque redimensionnement observé. */
  run: () => void
  /** Cibles supplémentaires à observer, en plus de l'élément et du conteneur. */
  targets?: Array<Element | null | undefined>
  /** Libère ce que le setup a alloué (boucle d'animation…). */
  cleanup?: () => void
}

/**
 * Socle des hooks de placement : garde l'élément monté, rejoue le placement quand
 * une cible observée change de taille, nettoie tout au démontage.
 *
 * Le conteneur est observé plutôt que la fenêtre : un `resize` de page le
 * redimensionne déjà (double notification inutile), et une carte à taille fixe n'a
 * pas de bornes qui bougent. Le listener `resize` ne sert qu'au repli hors carte,
 * où il n'y a pas de conteneur à observer.
 *
 * @param setup construit le placement pour un élément donné
 * @param deps  valeurs qui, en changeant, doivent le reconstruire
 * @param onRun reçoit le `run` installé, pour le rejouer hors redimensionnement
 */
function usePlacement(
  setup: (el: HTMLElement, root: HTMLElement | null) => Placement,
  deps: unknown[] = [],
  onRun?: (run: (() => void) | null) => void,
): PanelRef {
  const [el, setEl] = useState<HTMLElement | null>(null)

  useLayoutEffect(() => {
    if (!el) return
    const root = rootOf(el)
    const { run, targets = [], cleanup } = setup(el, root)
    onRun?.(run)
    run()
    const ro = new ResizeObserver(run)
    for (const t of [el, root, ...targets]) if (t) ro.observe(t)
    if (!root) addEventListener('resize', run)
    return () => {
      ro.disconnect()
      if (!root) removeEventListener('resize', run)
      cleanup?.()
      onRun?.(null)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [el, ...deps])

  return setEl
}

export type AnchoredOptions = {
  /** Décalage vertical souhaité par rapport au haut de l'ancre (px) — 0 = aligné. */
  desiredTop?: number
  /**
   * Bord de l'ancre sur lequel le CSS cale le panneau. `'bottom'` (ex. le panneau
   * Réglages, en `bottom:0`) le fait grandir vers le haut : le hook écrit alors
   * `bottom` et non `top`, pour ne pas se battre avec la feuille de style.
   */
  edge?: 'top' | 'bottom'
  /** Plafond de hauteur souhaité quand la place le permet (px). */
  maxHeight?: number
  /**
   * `false` : placer sans borner la hauteur. Pour une surface sans `overflow` (le
   * flyout de sélection n'en a pas), un `max-height` ne masquerait rien — le
   * contenu déborderait quand même — mais fausserait la hauteur mesurée, donc le
   * placement vertical. Ces surfaces sont courtes par construction.
   */
  clampHeight?: boolean
  /**
   * `false` : NE PAS observer l'ancre en continu, placer une seule fois. Pour une
   * ancre RÉÉCRITE à chaque frame (l'emprise SVG d'une sélection change de taille dès
   * que la caméra bouge), l'observer déclencherait un `getBoundingClientRect` — donc un
   * reflow — par frame de navigation. On veut « s'ouvrir près d'elle », pas la suivre :
   * l'hôte force le replacement en remontant la surface (`key`) quand la cible change.
   */
  observeAnchor?: boolean
}

/**
 * Côté où ouvrir un panneau de largeur `width` : `side` s'il y tient, sinon le côté qui offre
 * le plus de place. Comparé à la PRÉFÉRENCE, jamais au côté courant : pas d'oscillation.
 */
function sideWithRoom(
  a: Pick<DOMRect, 'left' | 'right'>,
  b: Pick<DOMRect, 'left' | 'right'>,
  side: PanelSide,
  gap: number,
  width: number,
): PanelSide {
  const room = (s: PanelSide) => (s === 'right' ? a.left - gap - b.left : b.right - (a.right + gap))
  const other: PanelSide = side === 'right' ? 'left' : 'right'
  return room(side) >= width || room(side) >= room(other) ? side : other
}

/**
 * Garde un panneau latéral ancré à un bouton (ou à une ligne) entièrement visible :
 *
 * - **hauteur** bornée à la place disponible — c'est la zone scrollable interne qui
 *   se réduit, aucune ligne n'est coupée ;
 * - **vertical** : position souhaitée d'abord, puis remontée/descente pour ne
 *   dépasser ni le haut ni le bas du conteneur ;
 * - **horizontal** : bascule du côté opposé si le côté demandé manque de place
 *   (conteneur étroit, barre proche d'un bord).
 *
 * Les styles sont mutés directement — pas de re-render, et l'écriture conditionnelle
 * évite les boucles de `ResizeObserver`.
 *
 * @param side côté de la barre hôte, préférence de départ
 * @returns `[côté effectif à appliquer en classe, callback ref du panneau]`
 */
export function useAnchoredPanel(
  side: PanelSide,
  { desiredTop = 0, edge = 'top', maxHeight, clampHeight = true }: AnchoredOptions = {},
): [PanelSide, PanelRef] {
  const [effective, setEffective] = useState<PanelSide>(side)
  // Le décalage change à chaque ligne survolée : le garder hors des dépendances
  // évite de reconstruire l'observation (et ses 3 `observe`) à chaque survol.
  const top = useRef(desiredTop)
  top.current = desiredTop
  const replace = useRef<(() => void) | null>(null)
  const { gap, edge: edgeGap } = useTheme().spacing

  const ref = usePlacement(
    (el, root) => {
      const anchor = (el.offsetParent as HTMLElement | null) ?? el.parentElement
      const place = () => {
        if (!anchor) return
        const b = boundsOf(root)
        const a = anchor.getBoundingClientRect()

        // 1. Hauteur : le panneau ne peut pas être plus haut que le conteneur — sur
        //    une carte très courte il rétrécit plutôt que de déborder.
        const h = clampHeight ? fitHeight(el, Math.max(0, b.height - 2 * edgeGap), maxHeight) : el.offsetHeight
        // Largeur lue AVANT l'écriture de l'étape 2 : après, elle coûterait un
        // reflux, et un décalage vertical ne peut pas la changer.
        const w = el.offsetWidth

        // 2. Vertical.
        const wanted = edge === 'bottom' ? a.bottom - h : a.top + top.current
        const y = clamp(wanted, b.top + edgeGap, Math.max(b.top + edgeGap, b.bottom - edgeGap - h))
        const offset = edge === 'bottom' ? `${Math.round(a.bottom - y - h)}px` : `${Math.round(y - a.top)}px`
        if (el.style[edge] !== offset) el.style[edge] = offset

        // 3. Horizontal : `m3d-right` ouvre à gauche du bouton, `m3d-left` à droite.
        setEffective(sideWithRoom(a, b, side, gap, w))
      }
      // L'ancre suffit : elle est enfant de la barre, donc toute recomposition de
      // celle-ci (compactage, bouton ajouté) la redimensionne ou la déplace aussi.
      return { run: place, targets: [anchor] }
    },
    [side, edge, maxHeight, clampHeight, gap, edgeGap],
    (run) => {
      replace.current = run
    },
  )

  // Replacement seul quand la ligne d'ancrage change, sans reconstruire
  // l'observation : `desiredTop` varie à chaque ligne survolée du panneau Réglages.
  useLayoutEffect(() => {
    replace.current?.()
  }, [desiredTop])

  return [effective, ref]
}

/**
 * Même placement que `useAnchoredPanel`, mais pour un panneau **porté à la racine de
 * la carte** au lieu d'être rendu dans la barre qui l'ouvre.
 *
 * Pourquoi le portail : une barre porte `backdrop-filter`, ce qui en fait une **racine
 * de fond**. Un panneau rendu dedans ne peut plus flouter la carte — il ne floute que
 * la barre. Deux panneaux au CSS rigoureusement identique n'avaient donc pas le même
 * fond selon l'endroit d'où ils sortaient, et aucune valeur calculée ne le montrait.
 *
 * La différence avec `useAnchoredPanel` tient à ce que le parent n'est plus l'ancre :
 * les deux axes s'écrivent en coordonnées CONTENEUR, là où l'autre pouvait laisser
 * l'horizontal au CSS (`left: calc(100% + gap)`). Le reste — bornage de hauteur,
 * clamp vertical, bascule de côté — est le même code, appelé depuis le même socle.
 *
 * @param anchor le bouton déclencheur, dont le rect fixe la position
 */
export function useAnchoredPortal(
  /** L'ancre peut être un SVG (l'emprise écran d'une sélection), pas seulement un bouton. */
  anchor: Element | null,
  side: PanelSide,
  { edge = 'top', maxHeight, clampHeight = true, observeAnchor = true }: AnchoredOptions = {},
): [PanelSide, PanelRef] {
  const [effective, setEffective] = useState<PanelSide>(side)
  const { gap, edge: edgeGap } = useTheme().spacing

  const ref = usePlacement(
    (el, root) => {
      const place = () => {
        if (!anchor) return
        const b = boundsOf(root)
        const a = anchor.getBoundingClientRect()

        const h = clampHeight ? fitHeight(el, Math.max(0, b.height - 2 * edgeGap), maxHeight) : el.offsetHeight
        const w = el.offsetWidth

        // Vertical — identique à l'ancré, à ceci près que l'offset est relatif au
        // conteneur et non à l'ancre.
        const wanted = edge === 'bottom' ? a.bottom - h : a.top
        const y = clamp(wanted, b.top + edgeGap, Math.max(b.top + edgeGap, b.bottom - edgeGap - h))
        const topPx = `${Math.round(y - b.top)}px`
        if (el.style.top !== topPx) el.style.top = topPx

        // Horizontal — même arbitrage de côté, mais la coordonnée est écrite ici : le
        // panneau n'est plus voisin du bouton, le CSS ne peut plus la déduire.
        const eff = sideWithRoom(a, b, side, gap, w)
        setEffective(eff)
        const x = eff === 'right' ? a.left - gap - w : a.right + gap
        const cx = clamp(x, b.left + edgeGap, Math.max(b.left + edgeGap, b.right - edgeGap - w))
        const leftPx = `${Math.round(cx - b.left)}px`
        if (el.style.left !== leftPx) el.style.left = leftPx
      }
      // L'ancre stable est observée : la barre qui se compacte ou passe en deux colonnes
      // la déplace, et le panneau doit suivre sans être remonté. Une ancre mutée par frame
      // (`observeAnchor: false`) ne l'est PAS — sinon un reflow par frame de navigation.
      return { run: place, targets: observeAnchor ? [anchor] : [] }
    },
    [anchor, side, edge, maxHeight, clampHeight, observeAnchor, gap, edgeGap],
  )

  return [effective, ref]
}

/**
 * Borne la hauteur d'une surface qui ne peut pas bouger (elle est dans le flux ou
 * centrée par le CSS) : seule sa zone scrollable interne se réduit.
 *
 * @param mode `'dropdown'` = place restante SOUS la surface (liste déroulante sous
 *   un champ) ; `'centered'` = hauteur du conteneur (surface centrée verticalement).
 * @param cap  plafond souhaité quand la place le permet (px)
 * @returns la callback ref à poser sur la surface
 */
export function useFitHeight(mode: 'dropdown' | 'centered', cap?: number): PanelRef {
  const edgeGap = useTheme().spacing.edge
  return usePlacement(
    (el, root) => ({
      run: () => {
        const b = boundsOf(root)
        // 'dropdown' part de la position courante ; 'centered' ne le peut pas —
        // réduire une surface centrée la recentre, sa position n'est pas un point fixe.
        const avail = mode === 'dropdown' ? b.bottom - edgeGap - layoutBox(el).top : b.height - 2 * edgeGap
        fitHeight(el, Math.max(0, avail), cap)
      },
    }),
    [mode, cap, edgeGap],
  )
}

export type ColumnsOptions = {
  /**
   * `true` pour une surface que le CSS centre verticalement (`top:50%`) : le hook
   * réécrit son `top` pour la centrer sur l'espace réellement libre. À laisser
   * faux pour une surface ancrée à un point (menu au curseur), qu'un `top` écrit
   * décrocherait de son ancre.
   */
  recenter?: boolean
  /**
   * Surface ancrée à un bord que la barre ne doit pas recouvrir (la boîte de
   * recherche) : quand elle croise la barre, celle-ci démarre en dessous. Cherchée
   * DANS le conteneur — deux cartes sur une page ne doivent pas s'éviter l'une
   * l'autre — et re-résolue à chaque passe, l'obstacle pouvant être monté après.
   */
  avoid?: string
}

/**
 * Fait tenir dans le conteneur une surface en colonne qui ne peut PAS recevoir
 * d'`overflow` — barres d'outils (flyouts et panneaux en sortent) et menus
 * (sous-menus en sortent) : un scroll les clipperait. Deux temps :
 *
 * 1. **compactage** — `--m3d-bar-scale` réduit boutons, gaps et paddings des
 *    surfaces dont le CSS l'utilise (sans effet sur les autres) ;
 * 2. **colonnes** — si ça dépasse encore, `flex-wrap` étale la surface sur autant
 *    de colonnes que nécessaire, à parts égales.
 *
 * Rien n'est jamais coupé, au prix de la largeur.
 *
 * @returns la callback ref à poser sur la surface
 */
export function useFitColumns({ recenter = false, avoid }: ColumnsOptions = {}): PanelRef {
  const edgeGap = useTheme().spacing.edge
  // Plancher de compactage d'une barre. Volontairement haut : les icônes ne sont pas
  // mises à l'échelle, un bouton beaucoup plus petit les rend illisibles. Le
  // compactage n'absorbe donc qu'un léger dépassement — au-delà, ce sont les
  // colonnes qui prennent le relais, jamais un rapetissement agressif.
  const barMinScale = useConfig().interaction.barMinScale
  return usePlacement(
    (el, root) => {
      const scope = root ?? document
      const fit = () => {
        const b = boundsOf(root)
        let top = b.top + edgeGap
        const bottom = b.bottom - edgeGap

        // Re-résolu à chaque passe : l'obstacle peut être monté après la barre, et un
        // `querySelector` est négligeable devant les mesures qui suivent.
        const obstacle = avoid !== undefined ? scope.querySelector(avoid) : null
        if (obstacle) {
          const o = obstacle.getBoundingClientRect()
          // `layoutBox` et non le rect : masquée, la drawbar est translatée hors
          // écran (`m3d-hidden`) et paraîtrait ne croiser personne.
          const box = layoutBox(el)
          // Obstacle pris en compte seulement s'il croise la barre horizontalement :
          // celle du bord opposé n'est jamais gênée.
          if (o.right > box.left && o.left < box.right && o.bottom > top) top = o.bottom + edgeGap
        }

        const avail = Math.max(0, bottom - top)
        // Retour à l'état de référence (une colonne, échelle 1) avant de mesurer :
        // la hauteur naturelle n'est pas déductible d'une surface déjà contrainte.
        el.style.removeProperty('--m3d-bar-scale')
        el.style.removeProperty('flex-wrap')
        el.style.removeProperty('max-height')
        const natural = el.offsetHeight

        if (natural > avail) {
          el.style.setProperty(
            '--m3d-bar-scale',
            String(Math.round(clamp(avail / natural, barMinScale, 1) * 1000) / 1000),
          )
          // Bordures et marges fixes ne se compactent pas : la hauteur réelle peut
          // rester au-dessus de la cible même à l'échelle calculée.
          if (el.offsetHeight > avail) {
            // Colonnes ÉQUILIBRÉES : `flex-wrap` remplit gloutonnement, ce qui donnerait
            // une colonne pleine et une avec un seul item. Viser `hauteur / nb colonnes`
            // répartit les items à parts égales.
            el.style.flexWrap = 'wrap'
            const height = el.offsetHeight
            const columns = Math.max(2, Math.ceil(height / avail))
            // `fitHeight` et non un `max-height` brut : sans la correction box-sizing,
            // le padding et la bordure débordent encore de la zone.
            fitHeight(el, Math.min(avail, Math.ceil(height / columns)))
          }
        }

        // Recentrage APRÈS le compactage : la hauteur à placer est celle qu'on vient
        // d'obtenir, pas la naturelle.
        //
        // La cible est le milieu du CONTENEUR, pas celui de la zone libre : amputer la
        // zone d'un obstacle en haut (la boîte de recherche) sans obstacle en bas
        // descendait la barre de la moitié de cet obstacle — visiblement désalignée de
        // la colonne opposée, qui n'est jamais gênée et reste, elle, au centre. On ne
        // s'écarte du centre que si la barre ne tient pas : le `clamp` ne mord alors
        // que de ce qu'il faut pour dégager l'obstacle.
        if (recenter) {
          const half = el.offsetHeight / 2
          const center = clamp((b.top + b.bottom) / 2, top + half, Math.max(top + half, bottom - half))
          const wanted = `${Math.round(center - b.top)}px`
          // Le CSS pose `translateY(-50%)` : cette valeur est un CENTRE, pas un bord.
          if (el.style.top !== wanted) el.style.top = wanted
        }
      }
      // L'obstacle présent au montage est observé : la liste de résultats qui s'ouvre
      // agrandit la boîte de recherche, la barre doit se recaler.
      return { run: fit, targets: [avoid !== undefined ? scope.querySelector(avoid) : null] }
    },
    [recenter, avoid, edgeGap, barMinScale],
  )
}

/**
 * Où lire la boîte de la surface à rabattre.
 *
 * - `'layout'` (défaut) — `offset*`, donc **hors transform propre** : la surface est posée
 *   par ses coordonnées, et son `transform` n'est que l'animation d'ouverture, dont la
 *   géométrie transitoire fausserait la mesure.
 * - `'visual'` — le rect réel, transform compris : pour une surface que le `transform`
 *   PLACE (l'infobulle, centrée sur son ancre), dont la boîte de layout n'est qu'un point
 *   sur cette ancre. ⚠️ Impose une animation d'entrée qui ne touche PAS à la position :
 *   une surface immobile n'est mesurée qu'une fois, et garderait ce décalage à vie.
 */
export type NudgeMeasure = 'layout' | 'visual'

/**
 * Rabat une surface ancrée à un point libre (menu contextuel ouvert au curseur,
 * sous-menu, infobulle d'un marker) dans le conteneur, par marges correctives — pas de
 * `transform`, qui appartient à l'animation d'ouverture, ni de `max-height`, qui
 * exigerait un `overflow` clippant les sous-menus.
 *
 * @param flipX bascule la surface de l'autre côté de son parent (classe renvoyée)
 *   au lieu de la faire glisser par-dessus lui — comportement des sous-menus.
 * @param measure d'où lire la boîte de la surface — cf. `NudgeMeasure`.
 * @returns `[surface à ouvrir du côté opposé (classe `m3d-flip`), callback ref]`
 */
export function useNudgeInside(flipX = false, measure: NudgeMeasure = 'layout'): [boolean, PanelRef] {
  const [flipped, setFlipped] = useState(false)
  const edgeGap = useTheme().spacing.edge

  const ref = usePlacement(
    (el, root) => {
      // Marges déjà posées, mémorisées plutôt que remises à zéro avant chaque
      // mesure : ce reset invaliderait le layout et coûterait un reflux de plus.
      const applied = { x: 0, y: 0 }
      const nudge = () => {
        // TOUTES les lectures d'abord, écritures ensuite : intercaler l'une force un
        // reflux, et cette fonction tourne à chaque frame de mouvement de la carte.
        const b = boundsOf(root)
        // Un `DOMRect` satisfait `Box` — comme celui que rend `boundsOf`, rien à recopier.
        const box = measure === 'visual' ? el.getBoundingClientRect() : layoutBox(el)
        // Surface momentanément hors flux — l'ancre d'un marker culled passe en
        // `display:none` sans que l'infobulle soit démontée. Son rect est alors tout à zéro,
        // et le rabattre reviendrait à lui poser une marge calculée sur du vide, qu'elle
        // garderait en réapparaissant.
        if (box.width === 0 && box.height === 0) return
        // Lu SEULEMENT pour la bascule, qui est la seule à s'en servir : c'est une lecture
        // dépendante du layout, et elle tombait à chaque frame sans consommateur.
        const p = flipX ? (el.offsetParent as HTMLElement | null) : null
        const pr = p?.getBoundingClientRect()
        const refTop = box.top - applied.y
        const refBottom = box.bottom - applied.y

        // Débordement bas d'abord, puis haut : d'une surface plus haute que le
        // conteneur, mieux vaut montrer le début que la fin.
        let dy = Math.min(0, b.bottom - edgeGap - refBottom)
        dy += Math.max(0, b.top + edgeGap - (refTop + dy))
        dy = Math.round(dy)
        if (dy !== applied.y) {
          applied.y = dy
          el.style.marginTop = `${dy}px`
        }

        if (flipX) {
          // Verdict mesuré sur la place autour de l'ANCRE, jamais sur la position
          // courante de la surface : basculée, elle rentrerait — et rebasculerait au
          // calcul suivant, indéfiniment.
          if (!pr || !p) return
          const anchorLeft = pr.left + p.clientLeft
          const roomRight = b.right - edgeGap - (anchorLeft + p.clientWidth)
          const roomLeft = anchorLeft - (b.left + edgeGap)
          setFlipped(roomRight < box.width && roomLeft >= box.width)
          return
        }
        const refLeft = box.left - applied.x
        let dx = Math.min(0, b.right - edgeGap - (refLeft + box.width))
        dx += Math.max(0, b.left + edgeGap - (refLeft + dx))
        dx = Math.round(dx)
        if (dx !== applied.x) {
          applied.x = dx
          el.style.marginLeft = `${dx}px`
        }
      }

      // Ces surfaces sont ancrées à un objet 3D que le moteur repositionne à chaque
      // frame. Le déplacement passe par le `transform` inline des nœuds ancêtres :
      // le comparer est une simple lecture de propriété, sans reflux — contrairement
      // à une mesure de rect, qui en coûterait un par frame même carte immobile.
      const movers: HTMLElement[] = []
      for (let n = el.parentElement; n && n !== root; n = n.parentElement) movers.push(n)
      // Aucun ancêtre entre la surface et le conteneur : elle est PORTÉE à la racine (dock,
      // panneau de sélection), donc rien ne peut la déplacer sans la remonter. La boucle
      // n'aurait eu que du vide à comparer, soixante fois par seconde de survol.
      if (movers.length === 0) return { run: nudge }
      // Comparaison sur un tableau PRÉALLOUÉ, initialisé à l'état COURANT : `map().join()`
      // allouait un tableau et une chaîne par frame et par surface montée, pour une
      // comparaison qui n'a besoin ni de l'un ni de l'autre — et la surface la plus
      // fréquente est maintenant l'infobulle, montée à chaque survol de marker. Le remplir
      // de chaînes vides ferait voir « bougé » à la première image, donc une mesure de plus
      // juste après celle que `run()` vient de faire.
      const last = movers.map((m) => m.style.transform)
      let frame = 0
      const follow = () => {
        let moved = false
        let i = 0
        for (const m of movers) {
          const t = m.style.transform
          if (t !== last[i]) {
            last[i] = t
            moved = true
          }
          i++
        }
        if (moved) nudge()
        frame = requestAnimationFrame(follow)
      }
      frame = requestAnimationFrame(follow)
      return { run: nudge, cleanup: () => cancelAnimationFrame(frame) }
    },
    [flipX, measure, edgeGap],
  )

  return [flipped, ref]
}
