import { type RefObject, useCallback, useEffect, useMemo, useRef, useState } from 'react'
import type { LatLng } from '../../shared'
import type { MapConfig } from '../../config/types'
import { type DrawLayer as CoreDrawLayer, type DrawTool, type SymbolGraphicState } from '../../layers/DrawLayer'
import { MILSYM_CATALOG, createMilSymRenderer } from '../../symbols/providers/milSym'
import type { SymbolCatalog, SymbolRenderer } from '../../symbols/types'
import { useMapDropZone } from './useMapDropZone'
import { SYMBOL_DRAG_TYPE } from '../components/SymbolPaletteButton'
import { useYieldsTool } from './useYieldsTool'

/** Sous-ensemble de `DrawLayerProps.symbols` consommé par le sous-système. */
type DrawSymbolsProps = {
  enabled?: boolean
  catalog?: SymbolCatalog
  renderer?: SymbolRenderer
  defaultVariant?: string
}

/**
 * Sous-système Symboles de `<DrawLayer>` : outil palette (chargement paresseux du SDK
 * MIL-STD-2525D), affiliation courante, dépôt d'une vignette sur la carte, et symboles
 * déjà posés (`symbolShapes`). Extrait tel quel de `DrawLayer`.
 */
export function useDrawSymbols(
  symbols: DrawSymbolsProps | undefined,
  cacheMaxEntries: number,
  graphicStyle: MapConfig['interaction']['symbols']['graphic'],
  coreRef: RefObject<CoreDrawLayer | null>,
  toolRef: RefObject<DrawTool | null>,
  setTool: (t: DrawTool | null) => void,
  coreReady: boolean,
): {
  symbolsEnabled: boolean
  symbolCatalog: SymbolCatalog
  renderer: SymbolRenderer | null
  symbolsReady: boolean
  affiliation: string
  setAffiliation: (a: string) => void
  paletteOpen: boolean
  setPaletteOpen: (open: boolean) => void
  symbolShapes: ReturnType<CoreDrawLayer['symbolShapes']>
  /** Symboles posés, icônes et graphiques multi-points confondus (badge de la barre). */
  symbolCount: number
  moveSymbol: (id: string, at: LatLng) => void
  graphic: SymbolGraphicState | null
  /** À brancher sur `core.onSymbolGraphicChange` (identité stable). */
  onGraphicChange: (state: SymbolGraphicState | null) => void
  startGraphic: (key: string) => boolean
  finishGraphic: () => string | null
  cancelGraphic: () => void
  setGraphicTitle: (title: string) => void
} {
  const symbolsEnabled = symbols?.enabled ?? true
  const symbolCatalog = symbols?.catalog ?? MILSYM_CATALOG
  const providedRenderer = symbols?.renderer
  const [lazyRenderer, setLazyRenderer] = useState<SymbolRenderer | null>(null)
  const [symbolsReady, setSymbolsReady] = useState(false)
  // Variante initiale : la prop, sinon la première que le CATALOGUE déclare — c'est lui
  // qui les connaît (`friendly` pour MIL-STD). `''` pour un catalogue sans variante :
  // aucune n'est alors transmise au renderer (cf. `renderSymbol` dans `DrawLayer`).
  const [affiliation, setAffiliation] = useState(
    () => symbols?.defaultVariant ?? Object.keys(symbolCatalog.variantColors ?? {})[0] ?? '',
  )
  // Palette ouverte, publiée par le bouton (cf. `paletteOpen`) : la barre en a
  // besoin pour son exclusivité visuelle, et c'est l'un des deux déclencheurs du
  // chargement de la symbologie.
  const [paletteOpen, setPaletteOpen] = useState(false)

  // Pose multi-points en cours : reflet de l'état du core, notifié par lui (cf. `onGraphicChange`).
  const [graphic, setGraphic] = useState<SymbolGraphicState | null>(null)

  // Même exclusivité que la loupe : ouvrir la palette abandonne l'outil de tracé.
  // On ne dessine pas un rectangle en posant un symbole, et deux boutons allumés
  // dans la barre ne diraient plus lequel des deux reçoit le prochain geste. Sauf pendant
  // une pose multi-points : rouvrir la palette pour la consulter n'a pas à jeter les points
  // déjà posés. La pose est lue dans le core À L'OUVERTURE et non mise dans la condition :
  // sa fin, palette encore ouverte, relâcherait sinon l'outil que l'utilisateur vient de prendre.
  const yieldTool = useCallback(
    (t: DrawTool | null) => {
      if (!coreRef.current?.symbolGraphicState()) setTool(t)
    },
    [coreRef, setTool],
  )
  useYieldsTool(paletteOpen, toolRef, yieldTool)
  // Palette rouverte par-dessus une pose : la pose est suspendue tant qu'elle est ouverte
  // (cf. `setSymbolGraphicPaused`).
  useEffect(() => {
    coreRef.current?.setSymbolGraphicPaused(paletteOpen)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [paletteOpen, coreReady])
  // Le SDK, une fois chargé, le reste : refermer la palette ne doit pas démonter la
  // couche de symboles ni relancer un téléchargement à la réouverture.
  const graphicsWanted = useRef(false)
  if (paletteOpen) graphicsWanted.current = true

  // Symboles posés. La dépendance est la SIGNATURE des symboles, pas `rev` : ce
  // dernier bumpe à chaque frame d'un tracé en cours, ce qui reconstruisait la liste
  // (et re-diffait toute la couche marker) 60 fois par seconde sans qu'aucun symbole
  // ne bouge.
  const symbolsVersion = coreRef.current?.symbolsVersion() ?? ''
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const symbolShapes = useMemo(() => coreRef.current?.symbolShapes() ?? [], [symbolsVersion])
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const symbolCount = useMemo(() => coreRef.current?.symbolCount() ?? 0, [symbolsVersion])

  // Callback STABLE : `<SymbolMarkers>` le transmet à `onReposition`, qui est dans les
  // deps du `useMemo` des portails. En flèche inline, chaque frame d'un tracé en cours
  // reconstruisait les portails de tous les symboles affichés.
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const moveSymbol = useCallback((id: string, at: LatLng) => coreRef.current?.moveSymbol(id, at), [])

  /**
   * Y a-t-il quelque chose à dessiner en symboles ? Le renderer n'est instancié
   * qu'à cette condition, et c'est tout l'enjeu : `createMilSymRenderer()` lance
   * l'`import()` du SDK MIL-STD (~9 Mo) dans son constructeur. L'appeler depuis le
   * corps du composant — ou depuis un effet sans condition — le téléchargerait au
   * montage de <DrawLayer>, pour toute carte, y compris celles qui n'afficheront
   * jamais un symbole.
   *
   * Les deux déclencheurs légitimes : l'utilisateur ouvre la palette, ou la
   * collection contient déjà des symboles (import GeoJSON, restauration d'état).
   */
  const needsRenderer = symbolsEnabled && (graphicsWanted.current || symbolShapes.length > 0)
  // Instancié dans un EFFET, jamais pendant le rendu : le constructeur lance un
  // `import()` de 9 Mo, et un rendu abandonné (StrictMode, rendu concurrent) l'aurait
  // lancé pour un arbre qui ne sera jamais monté — deux téléchargements, un renderer
  // orphelin. Une fois acquis, il reste (cf. `graphicsWanted`).
  // Le plafond du cache de vignettes vient de la config : sans l'argument, le
  // renderer retombait sur `defaultConfig`, donc `providers.symbols.cacheMaxEntries`
  // n'avait aucun effet sur le chemin par défaut — le seul emprunté en pratique.
  useEffect(() => {
    if (needsRenderer && !providedRenderer && !lazyRenderer) setLazyRenderer(createMilSymRenderer({ cacheMaxEntries }))
  }, [needsRenderer, providedRenderer, lazyRenderer, cacheMaxEntries])
  const renderer = needsRenderer ? (providedRenderer ?? lazyRenderer) : null

  // Disponibilité du graphisme. L'abonnement porte sur le renderer EFFECTIF, celui
  // fourni compris : `SymbolRenderer.ready` est un contrat public, et un catalogue
  // custom asynchrone doit obtenir le rendu qui suit sa résolution comme le
  // catalogue par défaut. Sans lui, ses vignettes resteraient vides indéfiniment.
  useEffect(() => {
    if (!renderer) return
    if (!renderer.ready) {
      setSymbolsReady(true)
      return
    }
    let alive = true
    void renderer.ready.then(() => {
      if (alive) setSymbolsReady(true)
    })
    return () => {
      alive = false
    }
  }, [renderer])

  // Le core en a besoin dès qu'une forme `symbol` existe (import GeoJSON compris).
  useEffect(() => {
    if (coreRef.current) coreRef.current.symbolRenderer = renderer
    // `coreReady` couvre la première création du core, postérieure au premier rendu.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [renderer, coreReady])

  // Dépôt d'une vignette de palette sur la carte → forme `kind: 'symbol'` posée à
  // la coordonnée visée. Le hook lit ses callbacks par ref : la zone n'est pas
  // ré-enregistrée à chaque rendu.
  const placeRef = useRef<(key: string, at: LatLng) => void>(() => {})
  placeRef.current = (key, at) => {
    if (symbolsEnabled) coreRef.current?.placeSymbol(key, at, affiliation || undefined)
  }
  useMapDropZone({
    accept: (p) => symbolsEnabled && p.type === SYMBOL_DRAG_TYPE,
    onDrop: (p, latLng) => {
      const key =
        typeof (p.data as { key?: unknown } | undefined)?.key === 'string'
          ? (p.data as { key: string }).key
          : typeof p.id === 'string'
            ? p.id
            : null
      if (key) placeRef.current(key, latLng)
    },
  })

  // ── Graphiques tactiques multi-points ──
  // L'état vit dans le core (le tracé en cours) ; React n'en garde que le reflet notifié,
  // qui pilote la barre de pose. Entrée et Échap passent par le core sans nous : seule
  // cette notification dit à coup sûr que la pose est finie. Elle est branchée par
  // `<DrawLayer>` À LA CRÉATION du core (`onGraphicChange`), comme ses autres callbacks :
  // un core recréé (moteur ou overlay changés) la reçoit sans dépendre d'un effet ici.

  // Lue au moment du clic (latest ref) : le catalogue, l'affiliation et le style courants,
  // sans recomposer les actions — elles restent d'identité stable pour la palette.
  const graphicCtx = useRef({ symbolCatalog, affiliation, symbolsEnabled, graphicStyle })
  graphicCtx.current = { symbolCatalog, affiliation, symbolsEnabled, graphicStyle }
  const graphicActions = useMemo(
    () => ({
      startGraphic: (key: string): boolean => {
        const core = coreRef.current
        const { symbolCatalog: catalog, affiliation: a, symbolsEnabled: enabled, graphicStyle: st } = graphicCtx.current
        const entry = catalog.entries.find((e) => e.key === key)
        if (!core || !enabled || !entry?.multiPoint) return false
        const variant = a || undefined
        // Même entrée, même affiliation, déjà en pose (recliquée dans la palette rouverte) : on
        // la garde, ses points avec — recommencer à zéro sur un clic de confirmation serait
        // une perte. Une autre affiliation, elle, recommence la pose avec la nouvelle.
        const current = core.symbolGraphicState()
        if (current?.key === key && current.variant === variant) return true
        // L'outil `symbol` reçoit les clics ; s'il n'est pas autorisé (`tools`), rien ne
        // s'arme — mieux qu'une barre de pose affichée sur une carte sourde aux clics.
        setTool('symbol')
        if (core.tool !== 'symbol') return false
        // Surface si le catalogue exige au moins trois points : c'est ce qui distingue
        // une zone (AO, NAI) d'une ligne (phase, limite) dans `SymbolEntry`.
        const minPoints = entry.minPoints ?? 2
        const closed = minPoints >= 3
        core.startSymbolGraphic({
          key,
          variant,
          closed,
          minPoints,
          style: {
            color: entry.color ?? (variant ? catalog.variantColors?.[variant] : undefined),
            width: st.width,
            fillOpacity: closed ? st.fillOpacity : 0,
          },
        })
        return true
      },
      finishGraphic: () => coreRef.current?.finishSymbolGraphic() ?? null,
      cancelGraphic: () => coreRef.current?.cancelSymbolGraphic(),
      setGraphicTitle: (title: string) => coreRef.current?.setSymbolGraphicTitle(title),
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [setTool],
  )

  return {
    ...graphicActions,
    graphic,
    onGraphicChange: setGraphic,
    symbolCount,
    symbolsEnabled,
    symbolCatalog,
    renderer,
    symbolsReady,
    affiliation,
    setAffiliation,
    paletteOpen,
    setPaletteOpen,
    symbolShapes,
    moveSymbol,
  }
}
