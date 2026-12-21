import {
  type AnyPlugin,
  type CameraState,
  type CaptureProps,
  type DockConfig,
  type DrawConfig,
  type LatLng,
  Map,
  type MapEngine,
  MarkerLayer,
  type MapHandle,
  type MapSurfaces,
  type MarkerData,
  type PartialConfig,
  type RelationsConfig,
  type SearchEntry,
  altitudeForZoom,
  boundsOfMarkers,
  boundsOfShapes,
  createGoogleRoutesProvider,
  markerGroupId,
  markersLayer,
  pathsLayer,
  shapesLayer,
  useBuildingEnrichment,
} from '@pasquelin/map3d'
// Entrée à part : la lib n'importe plus rien de Cesium d'elle-même. Qui veut les tuiles
// photoréalistes par Cesium ion importe cette entrée — et elle seule en porte le poids.
import { cesiumIon } from '@pasquelin/map3d/cesium-ion'
import { toCanvas } from 'html-to-image'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'

import { ConfigPane } from './components/ConfigPane'
import { DrawDebug } from './components/DrawDebug'
import { MapErrorBoundary } from './components/MapErrorBoundary'
import { StatsOverlay } from './components/StatsOverlay'
import { clusterTip, markerTip } from './components/tooltips'
import { CESIUM_ION_TOKEN, GOOGLE_MAPS_KEY, TILE_ORIGIN } from './config/env'
import { clusterTypeLabel, markerLabel } from './config/labels'
import { createBuildingMenu } from './config/buildingMenu'
import { createMarkerMenu } from './config/markerMenus'
import { RELATION_RULES } from './config/relations'
import { createDemoTemplateProvider } from './config/templatesProvider'
import { loadStoredPartial } from './config/configSchema'
import { type MapPropsSettings, defaultMapProps, toInteractiveMode } from './config/mapProps'
import { SELECTION_RING, theme } from './config/theme'
import {
  CONTROL_BUTTONS,
  CONTROL_GROUPS,
  DRAW_TOOLS,
  SELECT_MODES,
  TOOLBAR_SECTIONS,
  type UiSettings,
  defaultUiSettings,
  enabledKeys,
  hiddenOnly,
} from './config/uiSettings'
import { CITY_LIST, PARIS, TEST_POINT } from './data/cities'
import { DEMO_PATHS } from './data/paths'
import { DEMO_DRAW_ZONES, DEMO_SHAPES } from './data/shapes'
import type { AnyData } from './data/types'
import { type DataSettings, defaultDataSettings, useDemoScene } from './hooks/useDemoScene'
import { useEditablePin } from './hooks/useEditablePin'
import { useFavorites } from './hooks/useFavorites'
import { clusterTypeIcon } from './icons/clusterIcons'
import { iconFor } from './icons/markerIcons'
import { EXAMPLE_CATALOG_SOURCES, hostViewportSource } from './catalogSources'
import { HooksBridge } from './components/HooksBridge'
import { createHooksFeed } from './hooks/hooksFeed'

import { loadOptionalPlugins } from './plugins'

/** Clé localStorage de la position caméra (`positionStorageKey`) — propre au banc d'essai. */
const POSITION_STORAGE_KEY = 'm3d-demo:position'

/**
 * Preuve vivante de la plateforme plugins (voie A + config + enrichBuilding) : lit
 * `useBuildingEnrichment()`, alimenté par `@map3d/plugin-geopf` (enrichissement BDTOPO) au
 * clic sur un bâtiment 3D interne. Monté en enfant de `<Map>` pour hériter du contexte
 * carte qu'exige le hook.
 */
function BuildingEnrichmentInfo() {
  const enrichment = useBuildingEnrichment()
  if (enrichment.loading) return <div className="demo-enrich">Chargement…</div>
  if (enrichment.error) return <div className="demo-enrich">Erreur : {enrichment.error.message}</div>
  if (!enrichment.data) return null
  return (
    <div className="demo-enrich">
      {Object.entries(enrichment.data).map(([k, v]) => (
        <div key={k}>
          <b>{k}</b> : {String(v)}
        </div>
      ))}
    </div>
  )
}

/**
 * Réglages de départ : le dernier état stocké, complété par l'origine du serveur de
 * tuiles auto-hébergé lue dans `.env`.
 *
 * Injectée dans l'état INITIAL, et non en aval de `<Map config>` : c'est ce même état que
 * le panneau affiche et modifie, donc l'origine y est visible, surchargeable, et
 * persistée comme n'importe quel autre réglage. Un choix déjà stocké n'est jamais écrasé.
 */
function initialConfig(): PartialConfig {
  const stored = loadStoredPartial()
  if (!TILE_ORIGIN || stored.providers?.internal?.origin) return stored
  const { providers } = stored
  return { ...stored, providers: { ...providers, internal: { ...providers?.internal, origin: TILE_ORIGIN } } }
}

/**
 * Démo de la lib : une carte, ses données, son interface — tout se déclare en props
 * de `<Map>`.
 *
 * Ce fichier n'est plus QUE cet assemblage : les points vivent dans `data/`, les
 * réglages dans `config/`, l'état applicatif dans `hooks/`, les surfaces propres à
 * la démo dans `components/`.
 */
export function App() {
  // Poignée de la carte : les callbacks `onShape*` sont déclarés AU-DESSUS de la
  // carte et ont pourtant besoin du CRUD par identité. Une `ref` suffit — plus de
  // composant enfant à écrire pour aller chercher un hook.
  const map = useRef<MapHandle>(null)
  // `MapConfig` en entier, piloté par le panneau Tweakpane (cf. `ConfigPane`). Le
  // panneau n'émet que l'ÉCART aux défauts, donc cet état est exactement ce qu'une
  // application écrirait à la main dans `config={{ … }}`. Il repart du dernier
  // réglage stocké : régler puis recharger la page ne perd rien.
  const [config, setConfig] = useState<PartialConfig>(initialConfig)
  // Ce que `MapConfig` ne couvre pas : les props de `<Map>` (thème clair/sombre,
  // fond, interactivité) — même panneau, onglet « Carte ».
  const [mapProps, setMapProps] = useState<MapPropsSettings>(defaultMapProps)
  // Moteur, capté à `ready` : le panneau doit SUIVRE la carte, pas seulement la piloter.
  const [engine, setEngine] = useState<MapEngine | null>(null)
  /* Sources de catalogue du banc d'essai. Inscrites sur le registre du moteur, exactement
     comme le ferait un plugin — et retirées au démontage, ce qui purge du même coup ce
     qu'elles avaient posé sur la carte. */
  useEffect(() => {
    if (!engine) return
    const offs = EXAMPLE_CATALOG_SOURCES.map((s) => engine.catalog.register(s))
    return () => offs.forEach((off) => off())
  }, [engine])
  /* Le mode de carte a DEUX pilotes : le champ « fond » du panneau et les boutons 2D/3D
     de la barre. Sans cet abonnement, cliquer un bouton laissait le panneau afficher le
     mode précédent — et le réafficher au prochain rendu aurait ramené la carte en arrière.
     On ne réécrit l'état que sur changement réel : sinon chaque frame re-rendrait. */
  useEffect(() => {
    if (!engine) return
    return engine.on('basemap', (b) =>
      setMapProps((prev) => (prev.mapMode === b.mode ? prev : { ...prev, mapMode: b.mode })),
    )
  }, [engine])
  // Les réglages ❄ (fov, antialias, taille de repli, clés de stockage, asset Ion, et
  // les props marquées ci-dessus) sont lus à la CONSTRUCTION du moteur : seule une
  // remontée les fait prendre.
  const [mapKey, setMapKey] = useState(0)
  const [selected, setSelected] = useState<string>()

  const { pinMarker, onReposition } = useEditablePin()
  // Le point éditable traverse le même pipeline que les jeux de `data/` : il se
  // retouche et se supprime depuis le panneau comme n'importe quel autre marker.
  const pinned = useMemo(() => [pinMarker], [pinMarker])
  // Composition de la scène : effectifs, bascules, cadence du flux, puis ajouts,
  // retraits et retouches faits à la main (cf. `useDemoScene`).
  const [data, setData] = useState<DataSettings>(defaultDataSettings)
  const scene = useDemoScene(data, pinned)
  // Surfaces d'interface montées par `<Map>` : présence, position, et le découpage au
  // bouton près (cf. `uiSettings`). Piloté par l'onglet « Interface ».
  const [ui, setUi] = useState<UiSettings>(defaultUiSettings)
  // Ids des couches HÔTE (routes/zones `erasable`) que la gomme a effacées : la lib ne mute
  // pas les props, l'app retire donc elle-même ces objets de son state (cf. `onErase`).
  const [erasedHostIds, setErasedHostIds] = useState<ReadonlySet<string | number>>(() => new Set())

  // Alertes + agents + point éditable dans un SEUL layer → clusterisés ensemble
  // (comme la référence). Les défibrillateurs y entrent aussi : ils sont `static`,
  // donc la lib les masque sous `markers.staticMinZoom` — au-dessus, ils clusterisent
  // et prennent leur part de camembert comme n'importe quel type.
  const allMarkers: MarkerData<AnyData>[] = scene.markers
  // Couches hôte visibles = tout sauf ce que la gomme a effacé. Mémoïsé : un nouveau tableau
  // à chaque rendu ferait reconstruire toutes les géométries drapées (cf. `useDemoScene`).
  const visibleShapes = useMemo(
    () => scene.shapes.filter((s) => s.id == null || !erasedHostIds.has(s.id)),
    [scene.shapes, erasedHostIds],
  )
  const visiblePaths = useMemo(
    () => DEMO_PATHS.filter((p) => p.id == null || !erasedHostIds.has(p.id)),
    [erasedHostIds],
  )
  const selectedMarker = useMemo(
    () => (selected === undefined ? undefined : allMarkers.find((m) => String(m.id) === selected)),
    [allMarkers, selected],
  )
  // Dernière position caméra, reçue par `<Map onCameraChange>` — à CHAQUE frame de
  // mouvement, d'où une ref et non un state : la mettre en état re-rendrait toute l'app
  // soixante fois par seconde pendant un pan. C'est le bon usage de cette prop : un
  // relevé qu'on lit quand on en a besoin, jamais un rendu.
  const lastCamera = useRef<CameraState | null>(null)
  const onCameraChange = useCallback((s: CameraState) => {
    lastCamera.current = s
  }, [])
  // Cible de « poser une alerte » : lue à l'appel, pas capturée — la vue a bougé
  // entre la construction du panneau et le clic. Avant le premier mouvement, la poignée
  // répond à la place du relevé.
  const centerOfView = useCallback((): LatLng | null => {
    const state = lastCamera.current ?? map.current?.camera.getState()
    return state ? { lat: state.lat, lng: state.lng } : null
  }, [])
  // Cadrages de démo. Ils vivaient dans un menu posé DANS la barre d'outils — donc
  // inatteignables dès qu'on retirait la barre, ce que le panneau permet maintenant.
  //
  // La scène est lue par une ref, comme `centerOfView` juste au-dessus : en dépendre
  // recréerait ces cinq closures à chaque tick du flux, alors qu'elles ne servent
  // qu'au clic — et le `camera` du panneau changerait d'identité 3 fois par seconde.
  const sceneRef = useRef(scene)
  sceneRef.current = scene
  // Même lecture différée pour le pont des hooks (cf. `HooksBridge.getMarkers`).
  const getMarkers = useCallback(() => sceneRef.current.markers, [])
  // Un seul pont pour la vie de l'app : Tweakpane lit ses bindings par référence.
  const [hooksFeed] = useState(createHooksFeed)

  const demoCamera = useMemo(
    () => ({
      flyToCity: (index: number) => {
        const city = CITY_LIST[index]
        if (city) map.current?.camera.flyTo(city.center, { altitude: altitudeForZoom(city.zoom) })
      },
      // `minAltitude` sous le défaut « recherche de lieu » (350 m) : un groupe de
      // markers resserré resterait sinon cadré trop haut.
      fitAlerts: () => {
        const b = boundsOfMarkers(sceneRef.current.markers)
        if (b) map.current?.camera.fitBounds(b, { padding: 60, minAltitude: 120 })
      },
      // Padding asymétrique : le contenu se centre dans la zone RESTÉE visible.
      fitZones: () => {
        const b = boundsOfShapes(DEMO_SHAPES)
        if (b) map.current?.camera.fitBounds(b, { padding: { left: 320, top: 40, right: 40, bottom: 40 } })
      },
      recenter: () => map.current?.camera.panTo(TEST_POINT),
      setZoom: (zoom: number) => map.current?.camera.setZoom(zoom),
    }),
    [],
  )
  const cityLabels = useMemo(() => CITY_LIST.map((c) => c.label), [])

  /* Le clair/sombre ne s'arrête pas au canvas : la page et la colonne du panneau
     l'encadrent. Sans cela, basculer sur « clair » donnait une carte claire sertie dans
     un chrome sombre — la moitié visible de la bascule. Le schéma est posé sur la racine
     et le CSS (cf. `index.html`) en dérive le fond ET les variables de Tweakpane.

     `auto` est résolu ici comme `MapProvider` le résout de son côté : c'est la même
     question posée au même média. */
  useEffect(() => {
    const root = document.documentElement
    if (mapProps.colorScheme !== 'auto') {
      root.dataset['scheme'] = mapProps.colorScheme
      return
    }
    const media = window.matchMedia('(prefers-color-scheme: light)')
    const apply = () => (root.dataset['scheme'] = media.matches ? 'light' : 'dark')
    apply()
    media.addEventListener('change', apply)
    return () => media.removeEventListener('change', apply)
  }, [mapProps.colorScheme])

  /* Props d'INTERFACE mémoïsées sur la tranche de réglages qui les commande.
     Écrites en littéral, elles étaient reconstruites à chaque tick du flux temps réel
     — six `filter`/`Object.fromEntries` sur ~55 clés trois fois par seconde, et un
     `groupOrder` neuf qui invalidait un mémo de la boîte de recherche. Rien de tout
     cela ne change entre deux positions d'agents. */
  const toolbarProp = useMemo(
    () =>
      ui.toolbar.enabled && {
        position: ui.toolbar.position,
        minZoom: ui.toolbar.minZoom,
        tools: enabledKeys(DRAW_TOOLS, ui.toolbar.tools),
        selectModes: enabledKeys(SELECT_MODES, ui.toolbar.selectModes),
        components: hiddenOnly(TOOLBAR_SECTIONS, ui.toolbar.sections),
        // La loupe se règle DANS la barre, là où son bouton apparaît. `lens: false` la
        // retirerait. La liste (MarkerList) est partagée avec le panneau de sélection,
        // et « Cibler » est natif : `actions` ne ferait qu'y ajouter.
        lens: ui.toolbar.lens && {
          getId: (m: MarkerData<AnyData>) => m.id,
          markerTypeLabel: clusterTypeLabel,
          renderItem: markerLabel,
        },
      },
    [ui.toolbar],
  )

  const controlsProp = useMemo(
    () =>
      ui.controls.enabled && {
        position: ui.controls.position,
        buttons: hiddenOnly(CONTROL_BUTTONS, ui.controls.buttons),
        components: hiddenOnly(CONTROL_GROUPS, ui.controls.groups),
        // `target` fournie = bouton « revenir à la cible » ; omise = pas de bouton.
        // `onlyWhenOutOfView` : il n'apparaît qu'une fois la cible sortie de l'écran.
        target: ui.controls.target
          ? { position: TEST_POINT, label: 'Revenir au point de contrôle', onlyWhenOutOfView: true }
          : undefined,
      },
    [ui.controls],
  )

  const searchProp = useMemo(
    () =>
      ui.search && {
        groupOrder: ['agent-available', 'agent-enroute', 'agent-onsite'].map(markerGroupId),
        onSelect: (entry: SearchEntry) => console.log('[search] choisi', entry.group, entry.id, entry.title),
      },
    [ui.search],
  )

  // Bloc de lecture de la vue. `fields` est laissé aux défauts (les quatre grandeurs) :
  // le banc d'essai ne pilote que sa présence et son coin — le reste se lit dans le
  // JSDoc de `CameraReadoutProps`, et la cadence est un réglage de `config.performance`.
  const readoutProp = useMemo(() => ui.readout.enabled && { corner: ui.readout.corner }, [ui.readout])

  const clusterProp = useMemo(
    () => ui.cluster && { typeIcon: clusterTypeIcon, typeLabel: clusterTypeLabel, tooltip: clusterTip },
    [ui.cluster],
  )

  // Capture d'image : la lib compose la 3D + les overlays DOM (markers/labels) via un
  // rasteriseur INJECTÉ — ici `html-to-image`. Les callbacks illustrent le cas « trace » :
  // `onCapture` part à chaque capture (log, envoi API), `onMail` sert l'action « mail ».
  // Sa présence ACTIVE la ligne « Prendre une photo » du menu ⚙. Les défauts (format,
  // qualité, échelle, fond) se règlent dans l'onglet « Réglages » (`config.capture`).
  const captureProps = useMemo<CaptureProps>(
    () => ({
      rasterizeOverlay: (el, o) => toCanvas(el, o),
      onCapture: (blob, meta) => console.log('[capture] trace', meta.format, `${Math.round(blob.size / 1024)} Ko`),
      onMail: (blob, meta) =>
        console.log('[capture] à envoyer par mail', meta.format, `${Math.round(blob.size / 1024)} Ko`),
    }),
    [],
  )

  // Provider de templates de démo (in-memory), stable pour la vie du composant : sa
  // liste prime sur le localStorage quand « API démo » est coché dans l'onglet Interface.
  const demoTemplateProvider = useMemo(() => createDemoTemplateProvider(), [])
  const templatesProp = useMemo<MapSurfaces<AnyData>['templates']>(
    () => ui.templates.enabled && { provider: ui.templates.useApi ? demoTemplateProvider : undefined },
    [ui.templates, demoTemplateProvider],
  )
  // Les favoris se déclarent avant les menus : l'entrée « Épingler » lit leur état
  // et les bascule, elle ne tient aucun état à elle.
  const favorites = useFavorites(allMarkers)
  // L'effectif est lu à l'OUVERTURE du menu (`() => sceneRef.current.agents`), pas
  // capturé : en dépendre refabriquerait le menu — donc la prop `markerMenu` de
  // `<Map>` — trois fois par seconde, pour une liste de noms qui ne bouge pas.
  const menuFor = useMemo(
    () =>
      createMarkerMenu({
        agents: () => sceneRef.current.agents,
        isPinned: favorites.isPinned,
        togglePin: favorites.togglePin,
      }),
    [favorites.isPinned, favorites.togglePin],
  )

  /* Menu commun aux trois surfaces qui en proposent un (le marker sur la carte,
     l'inventaire de la loupe, le panneau de sélection). Les deux listings y ajoutent
     « Cibler » d'eux-mêmes ; le second argument porte les entrées du moteur de
     relations. */
  /* Menu d'un bâtiment du volume 3D interne. La poignée est passée par REF : le menu se
     fabrique une fois, et lit la caméra au moment du clic. */
  const buildingMenu = useMemo(() => createBuildingMenu(map), [])
  // Plateforme plugins : geopf/windy/plan-3d viennent du dépôt voisin `plugingsMap3D`,
  // OPTIONNEL (cf. `plugins.ts`) — sans lui, la liste reste vide et la carte tourne
  // pareil. Chargés une fois, en asynchrone ; `<Map plugins>` resynchronise son registre
  // quand la liste arrive. Les trois sont `enabledByDefault: false` : opt-in via le hub
  // (bouton puzzle).
  const [plugins, setPlugins] = useState<readonly AnyPlugin[]>([])
  useEffect(() => {
    let cancelled = false
    loadOptionalPlugins().then((list) => {
      if (!cancelled) setPlugins(list)
    })
    return () => {
      cancelled = true
    }
  }, [])

  const markerMenu = useCallback<NonNullable<MapSurfaces<AnyData>['markerMenu']>>(
    (m, relations) => {
      const rel = relations?.menuFor(m) ?? []
      const own = menuFor(m)
      return rel.length === 0 ? own : [...own, { separator: true }, ...rel]
    },
    [menuFor],
  )

  // Fournisseur de routage : la clé reste côté client (cette lib n'a pas de backend).
  // Sans clé, les appels échouent et les étiquettes affichent « Temps indisponible » —
  // jamais une distance à vol d'oiseau déguisée en temps de trajet.
  const routesProvider = useMemo(() => createGoogleRoutesProvider({ apiKey: GOOGLE_MAPS_KEY ?? '', region: 'fr' }), [])

  /* Les trois dernières props d'interface, mémoïsées comme les quatre précédentes.
     Écrites en littéral, elles étaient reconstruites à chaque tick du flux — et
     `draw.constraints` fait re-jouer un effet de `DrawLayer` à chaque fois qu'elle
     change d'identité, soit trois fois par seconde pour des contraintes constantes. */
  const dockProp = useMemo<DockConfig<MarkerData<AnyData>> | undefined>(
    () =>
      ui.dock
        ? {
            items: favorites.items,
            size: 88,
            onPin: favorites.onPin,
            onUnpin: favorites.onUnpin,
            onReorder: favorites.onReorder,
            onPinClick: (item) => setSelected(String(item.id)),
            tooltip: (item) => (item.data ? markerTip(item.data) : null),
          }
        : undefined,
    [ui.dock, favorites.items, favorites.onPin, favorites.onUnpin, favorites.onReorder],
  )

  const relationsProp = useMemo<RelationsConfig | undefined>(
    () =>
      ui.relations
        ? {
            rules: RELATION_RULES,
            provider: routesProvider,
            // La barre d'état est montée avec le moteur ; on ne fournit que de quoi
            // nommer un point, ce que la lib ne peut pas deviner. La scène est lue par
            // la ref : nommer un point est un geste, pas un rendu — en dépendre
            // referait cette prop trois fois par seconde.
            statusBar: {
              nameOf: (p) => {
                const m = sceneRef.current.markers.find((x) => String(x.id) === p.id)
                return m ? markerLabel(m) : p.id
              },
            },
          }
        : undefined,
    [ui.relations, routesProvider],
  )

  const drawProp = useMemo<false | DrawConfig>(
    () =>
      ui.draw && {
        // `value` accepterait un jeu de formes initial (verrouillables) ; la démo
        // part d'une page blanche pour qu'aucun tracé ne se confonde avec les zones.
        onChange: (g) => console.log('[draw] change — GeoJSON complet (ce que reçoit l’API) :', g),
        // markerIds = markers à plat (enfants de clusters inclus) ; pathIds = tracés à part.
        onSelectionChange: (ids, markerIds, pathIds) =>
          console.log('[draw] selection — formes:', ids, 'markers:', markerIds, 'tracés:', pathIds),
        // Démo du CRUD par identité : à la création, un « backend » simulé renvoie
        // un uuid qu'on rattache à la forme via `meta`, en `silent` pour ne pas
        // relancer un cycle d'events.
        onShapeAdd: (s) => {
          // `s.symbol` : symbole du catalogue — icône déposée (`kind: 'symbol'`) ou graphique
          // tactique multi-points posé clic par clic depuis la palette (ligne ou polygone).
          console.log('[draw] + forme', s.id, s.kind, s.points.length, 'pts', s.symbol?.key ?? '')
          const uuid = `zone-${s.id}`
          // `title` est un champ de la forme (pas de `meta`) : c'est lui qui la
          // rend cherchable sous la rubrique « Dessins », dès qu'elle est tracée. Un nom
          // déjà saisi (commentaire d'un graphique multi-points) est conservé.
          map.current?.drawing?.updateShape(
            s.id,
            { title: s.title ?? `Zone ${s.kind} ${s.id}`, meta: { uuid } },
            { silent: true },
          )
          console.log('[draw]   uuid rattaché :', map.current?.drawing?.getShape(s.id)?.meta)
        },
        onShapeUpdate: (s) => console.log('[draw] ~ forme', s.id, s.meta),
        onShapeDelete: (s) => console.log('[draw] − forme', s.id, s.meta),
        // Gomme : la lib efface elle-même ses propres objets (dessins/symboles/mesures) et
        // remonte ici les ids des couches HÔTE `erasable` (routes/zones) — c'est à l'app de
        // les retirer de son state, la lib ne mute pas les props. On collecte ces ids et on
        // filtre les couches ci-dessous.
        onErase: (r) => {
          console.log(
            '[draw] gomme →',
            r.shapes.length,
            'objets lib,',
            r.paths.length,
            'routes,',
            r.hostShapes.length,
            'zones hôte',
          )
          if (r.paths.length || r.hostShapes.length)
            setErasedHostIds((prev) => new Set([...prev, ...r.paths, ...r.hostShapes]))
        },
        onShapeEdit: (s) => console.log('[draw] ✎ double-clic → ouvrir la fiche de', s.meta ?? s.id),
        // Contraintes de dessin : par défaut AUCUNE (dessin libre partout). La seule
        // pilotée par le banc d'essai est l'anti-chevauchement (`noOverlap`), via la case
        // « non-chevauchement » du panneau — décochée par défaut. (`limits`/`maxAreaM2`
        // restent disponibles dans l'API : cf. docs/DRAWING.md.)
        constraints: { noOverlap: ui.drawNoOverlap },
        // Seule contrainte active : `noOverlap` → `reason` ne peut valoir que 'overlap'.
        onReject: (_reason, s) => console.warn(`[draw] refusé : le ${s.kind} en chevauche une autre zone`),
        // Vignettes de sélection : montées d'office par la lib, on ne fournit que
        // les libellés métier (titre d'un marker, nom d'un type).
        selectionBadges: {
          markerTypeLabel: clusterTypeLabel,
          renderMarker: markerLabel,
          // Comme la loupe : le menu commun suffit.
        },
      },
    [ui.draw, ui.drawNoOverlap],
  )

  // Sème deux zones DÉPLAÇABLES dès que la couche de dessin est prête : de quoi
  // éprouver `noOverlap` à l'ÉDITION (glisser l'une sur l'autre → `onReject('overlap')`),
  // pas seulement au tracé. `addShape` n'est pas soumis aux contraintes, d'où le seed
  // possible. L'API de dessin n'existe qu'après le montage de la couche → on réessaie à
  // la frame suivante tant qu'elle manque. Re-semé si l'on rallume la couche.
  const zonesSeeded = useRef(false)
  useEffect(() => {
    if (!ui.draw) {
      zonesSeeded.current = false
      return
    }
    let raf = 0
    const seed = () => {
      if (zonesSeeded.current) return
      const api = map.current?.drawing
      if (!api) {
        raf = requestAnimationFrame(seed)
        return
      }
      zonesSeeded.current = true
      for (const zone of DEMO_DRAW_ZONES) api.addShape(zone, { silent: true })
    }
    seed()
    return () => cancelAnimationFrame(raf)
  }, [ui.draw])

  return (
    // Carte et banc de réglages côte à côte : la carte prend ce qui reste, le panneau
    // sa colonne. Le panneau ne recouvre donc rien — et la carte se REDIMENSIONNE
    // quand il s'ouvre, ce qu'un flottant ne fait pas (`ResizeObserver` côté lib).
    <div style={{ display: 'flex', flexDirection: 'row', gap: 0, width: '100%', height: '100%' }}>
      {/* Le panneau persiste ses réglages et la carte les relit au montage : un réglage
          qui la fait échouer se rejouerait donc à chaque rechargement, et le bouton
          « Tout réinitialiser » vit DANS le panneau — c'est-à-dire derrière la panne.
          `key` sur la frontière AUSSI : « Recharger la carte » rejoue alors une carte
          neuve plutôt que de laisser l'écran d'erreur en place. */}
      <MapErrorBoundary key={mapKey}>
        <Map
          ref={map}
          // `width:'auto'` écrase le `width:100%` de `.m3d-root` : en flex item, il
          // ferait déborder la carte au lieu de la laisser partager la ligne.
          style={{ flex: '1 1 0%', width: 'auto', minWidth: 0 }}
          theme={theme}
          googleMapsApiKey={GOOGLE_MAPS_KEY || undefined}
          // Appel en ligne assumé : la carte ne se remonte que si la `key` de la source change.
          // Sans token, `cesiumIon` ne rend aucune source — globe de repli, ou Google par clé.
          tileset3d={cesiumIon({ token: CESIUM_ION_TOKEN })}
          center={PARIS}
          zoom={14}
          // Le cas d'usage type : gater un cadrage sur la disponibilité de la carte.
          // Avant `ready`, `fitBounds` viserait l'ellipsoïde nu — pas le sol réel.
          onReady={(e) => {
            setEngine(e)
            // Moteur exposé sur `window` : c'est un BANC D'ESSAI, et pouvoir interroger la
            // scène depuis la console (tuiles en vol, near/far, état piéton) vaut mieux que
            // de recompiler une sonde à chaque question. N'existe que dans l'exemple.
            ;(window as unknown as { __m3d?: MapEngine }).__m3d = e
            console.log('[map] ready — altitude sol connue, cadrage fiable', e.getView().zoom)
          }}
          // Props hors `MapConfig` (thème clair/sombre, fond, interactivité) : réglées
          // dans l'onglet « Carte » du panneau. Celles marquées ❄ n'y prennent effet
          // qu'après le bouton « Recharger la carte » — elles sont lues à la
          // construction du moteur.
          colorScheme={mapProps.colorScheme}
          interactive={toInteractiveMode(mapProps.interactive)}
          mapMode={mapProps.mapMode}
          fallbackGlobe={mapProps.fallbackGlobe}
          intro={mapProps.intro}
          errorTarget={mapProps.errorTarget}
          // Position mémorisée (❄) : une clé = la dernière vue stabilisée remplace
          // `center`/`zoom` au montage et coupe l'intro. `resetStoredPosition` l'efface au
          // montage suivant — d'où « Recharger la carte » pour voir l'un comme l'autre.
          positionStorageKey={mapProps.rememberPosition ? POSITION_STORAGE_KEY : undefined}
          resetStoredPosition={mapProps.resetStoredPosition}
          // Les deux relevés de la vue. `onViewportChange` part à la STABILISATION de la
          // caméra (le déclencheur d'un refetch) ; `onCameraChange` à chaque frame de
          // mouvement — jamais de réseau ni de state là-dedans (cf. `lastCamera`).
          onViewportChange={(v) => console.log('[map] viewport stabilisé', v.zoom.toFixed(2), v.bounds)}
          onCameraChange={onCameraChange}
          // Réglages : entièrement délégués au panneau. Ce qui s'y trouve n'est plus
          // écrit ici mais SE RÈGLE, y compris le seuil de lisibilité du décor
          // (`markers.staticMinZoom`) et le plafond de regroupement
          // (`clustering.maxZoom`) qui figuraient en dur à cette place.
          config={config}
          // ── Capture d'image : injection hôte (rasteriseur d'overlay + callbacks). Active
          // la ligne « Prendre une photo » du ⚙ ; règle ses défauts via `config.capture`.
          capture={captureProps}
          // ── Regroupement COMMUN : une seule pastille pour ce qui se superpose à
          // l'écran, markers de l'app ET symboles posés confondus. Son apparence se
          // déclare donc ici, une fois, et non dans une couche qui n'en commande qu'une
          // partie. `false` le couperait ; une couche s'en retire avec `cluster: { enabled: false }`.
          cluster={clusterProp}
          // ── Interface : tout se déclare ici. `<Map>` monte les surfaces dans le bon
          // ordre d'imbrication (loupe > dessin > barre > relations > couches), un
          // savoir qui appartient à la lib et non à l'application.
          // Barre d'outils et contrôles : découpés par l'onglet « Interface » du panneau,
          // jusqu'à l'outil et au bouton près (cf. `toolbarProp` / `controlsProp`). Les
          // commandes de démo ne sont PLUS dans la barre — un menu qui la règle depuis un
          // de ses propres boutons disparaissait avec elle.
          toolbar={toolbarProp}
          controls={controlsProp}
          // Recherche UNIFIÉE. Les rubriques carte (alertes, agents, zones, dessins,
          // symboles) ne se déclarent pas : les couches s'inscrivent d'elles-mêmes dès
          // qu'un élément porte un `title`. Ne restent ici que les réglages de la boîte
          // — le géocodeur (Google Places par défaut, via `googleMapsApiKey`) et
          // l'ordre des rubriques carte. « Lieux » ouvre toujours la liste.
          search={searchProp}
          // ⚠️ ÉTEINT par défaut : ses grandeurs sont passées dans le panneau de
          // diagnostic (menu « Réglages » de la barre, ligne « Infos »), avec le contenu affiché,
          // le rendu et les tuiles. L'interrupteur « position de la caméra » (onglet
          // Interface) le rallume — les deux surfaces cohabitent sans se gêner, et un
          // hôte qui préfère le bandeau garde `<CameraReadout>` tel quel.
          readout={readoutProp}
          // Favoris : long-press sur un marker → glisser dans la barre du bas. Clic sur
          // une pastille = vol caméra + sélection. × ou glisser-hors = retrait.
          // SANS cette prop, plus aucune zone n'accepte un marker : les markers cessent
          // d'être saisissables, au lieu d'offrir un geste qui n'aboutirait nulle part.
          // La dock reste CONTRÔLÉE : `useFavorites` tient les ids et leur ordre.
          dock={dockProp}
          // Gestionnaire de templates (haut-droite) : sauvegardes de dessin (formes +
          // crayon + symboles). Le toggle « API démo » de l'onglet Interface branche
          // un provider in-memory dont la liste PRIME sur le localStorage, et dont un
          // template arrive en lecture seule (« partagé » par un autre utilisateur).
          templates={templatesProp}
          // Moteur de relations : la lib le monte AUTOUR des couches de markers, ce qui
          // fait arriver « Distance autour › » dans leur menu (2ᵉ argument de `menu`).
          // Ce n'est pas une couche — il ne rend rien de lui-même.
          relations={relationsProp}
          draw={drawProp}
          // ── Menu d'un marker, déclaré UNE fois pour les trois surfaces qui en
          // proposent un : le marker sur la carte, l'inventaire de la loupe et le
          // panneau de sélection. Les deux listings y ajoutent « Cibler » d'eux-mêmes.
          // Le second argument porte les entrées du moteur de relations.
          markerMenu={markerMenu}
          // Menu d'un bâtiment du volume interne. L'entrée qui arme l'outil n'apparaît
          // qu'en 3D interne, ce que `basemap.canPickBuildings` décide seul — inutile de
          // conditionner cette prop.
          buildingMenu={buildingMenu}
          // Plateforme plugins : hub (bouton puzzle) + dev panel. `geopf` enrichit au
          // pick un bâtiment 3D interne (BDTOPO) ; `windy` (Windy Webcams) et `plan-3d`
          // sont disponibles dans le hub (opt-in, désactivés par défaut).
          plugins={plugins}
          // ── Couches de données, dans l'ordre de rendu. Les fabriques `shapesLayer` /
          // `markersLayer<T>` rendent le typage sur VOS données, que le tableau
          // hétérogène ne peut pas porter seul.
          layers={[
            // `limits` (contraintes du dessin) ne prend que DEMO_SHAPES : les bâtiments
            // et les volumes sont là pour l'œil, ils n'autorisent aucune zone.
            // `visibleShapes` = zones moins celles effacées à la gomme (elles portent
            // `erasable: true`, cf. `data/shapes`) — la lib les remonte via `onErase`.
            shapesLayer({ shapes: visibleShapes }),
            // Tracés drapés : rubans à épaisseur en MÈTRES (ils grossissent au zoom,
            // contrairement aux traits de dessin qui restent en pixels écran), avec une
            // tête animée en bout de parcours. C'est aussi ce qui rend la ligne « tracés »
            // du panneau de diagnostic démontrable. `erasable: true` → effaçables à la gomme.
            pathsLayer({ paths: visiblePaths }),
            markersLayer<AnyData>({
              points: allMarkers,
              getId: (m) => m.id,
              selectedId: selected,
              // TOUT marker est sélectionnable : le dock sélectionne déjà n'importe quel
              // type au clic (`onPinClick`), restreindre ici aux agents donnait deux
              // comportements pour un même marker selon qu'on le clique sur la carte ou
              // dans les favoris. Une AFFECTATION, jamais un `return` prématuré : sortir
              // sans rien écrire laisserait l'anneau sur le marker précédent.
              onSelect: (m) => setSelected(m ? String(m.id) : undefined),
              // `size` n'est PAS passé : la couche prend `theme.markers.size`, seule
              // source de la taille. L'anneau en dérive (cf. `SELECTION_RING`).
              selectionRing: SELECTION_RING,
              icon: iconFor,
              // Tous les markers sont saisissables au long-press (dépôt dans le dock).
              // `pin-editable` porte en plus `repositionable` sur SA donnée : les deux
              // gestes y cohabitent, la saisie partant de l'ICÔNE et le
              // repositionnement du POINT AU SOL.
              draggable: true,
              onReposition: (m, latLng) => {
                console.log('[marker] reposition', m.id, latLng)
                onReposition(latLng)
              },
              // Nomme un type UNE fois : rubriques de la recherche et vignettes de
              // sélection. Le camembert, lui, se nomme sur `<Map cluster>` — il agrège
              // les points de TOUTES les couches, donc aucune d'elles ne le commande.
              typeLabel: clusterTypeLabel,
              // `tooltip` reste ici parce que ces infobulles sont RICHES (avatar,
              // badges, statut). Un marker qui se contente d'un titre n'a besoin de
              // rien : `MarkerData.title` suffit à le rendre survolable ET cherchable.
              tooltip: markerTip,
            }),
          ]}
        >
          {/* La sonde consomme `useDrawing()`, qui EXIGE la couche de dessin : la monter
            sans elle jette. La case du panneau ne suffit donc pas, la couche doit être
            là — c'est aussi pourquoi le panneau la grise quand le dessin est coupé. */}
          {ui.draw && ui.drawDebug && <DrawDebug />}
          {/* Moniteur perf : monté DANS la carte pour s'ancrer en haut à droite de
              `.m3d-root`. Il lit le renderer public (capté à `ready`), donc `engine`
              peut être encore null au premier rendu — le composant l'attend. */}
          {ui.stats && <StatsOverlay engine={engine} />}
          {/* Couche marker VIEWPORT pilotée par l'HÔTE : `<MarkerLayer source>` charge au
              cadre (anti-rebond, gate `minZoom`, annulation) et `onLoadingChange` rend à
              l'application l'état qu'elle seule ne pouvait pas connaître — sans rebrancher
              un second contrôleur sur la même source. Éteinte par défaut (onglet Interface). */}
          {ui.liveLayer && <HostViewportLayer />}
          {/* Preuve vivante de l'enrichissement au pick : lit `useBuildingEnrichment()`,
              qui EXIGE le contexte carte — doit rester enfant de `<Map>`. */}
          <BuildingEnrichmentInfo />
          {/* Les hooks de contexte et la poignée, exécutés ICI (seule position d'où les hooks
              atteignent le moteur) et affichés dans l'onglet « Hooks » du banc d'essai.
              La scène est lue par la ref : `getMarkers` ne change jamais d'identité. */}
          <HooksBridge
            feed={hooksFeed}
            handle={map}
            getMarkers={getMarkers}
            lens={ui.toolbar.enabled && ui.toolbar.lens}
            relations={ui.relations}
          />

          {/* La grille de coordonnées est montée AUTOMATIQUEMENT par `<Map>` — rien à ajouter
              ici. On l'allume au démarrage via `graticule.enabled` (onglet `graticule` du banc
              d'essai), ou au bouton des contrôles de vue / sous-menu « Mesures ». */}
        </Map>
      </MapErrorBoundary>
      {/* Banc d'essai : `MapConfig` en entier, les props hors config, et la scène.
          Hors de `<Map>` — il la pilote par ses props, il n'a besoin d'aucun contexte
          carte. */}
      <ConfigPane
        engine={engine}
        hooks={hooksFeed}

        initial={config}
        onChange={setConfig}
        onRemount={() => setMapKey((k) => k + 1)}
        mapProps={mapProps}
        onMapPropsChange={setMapProps}
        ui={ui}
        onUiChange={setUi}
        camera={demoCamera}
        cityLabels={cityLabels}
        data={data}
        onDataChange={setData}
        scene={scene}
        selected={selectedMarker}
        onSelect={setSelected}
        centerOfView={centerOfView}
      />
    </div>
  )
}

/**
 * Couche marker VIEWPORT pilotée par l'HÔTE — la démonstration de `onLoadingChange`.
 *
 * `<MarkerLayer source>` tient le `ViewportController` : anti-rebond, gate `minZoom`,
 * annulation de la requête précédente, rejet des réponses hors-ordre. L'application, elle,
 * ne pouvait pas savoir qu'un chargement était en vol — sauf à rebrancher un SECOND
 * contrôleur sur la même source, donc deux requêtes pour une. `onLoadingChange` le lui rend.
 *
 * Elle repose volontairement le même jeu que la source à bascule du catalogue : ce qu'elle
 * démontre n'est pas ce qu'elle peint, c'est le chemin hôte.
 */
function HostViewportLayer() {
  // Console plutôt qu'un badge : le banc d'essai n'a pas de feuille de style propre, et
  // injecter du DOM non stylé au-dessus de la carte se verrait plus que ce qu'il démontre.
  // `useCallback` suffit — la couche lit la prop par latest-ref, elle ne relancera rien.
  const onLoadingChange = useCallback(
    (v: boolean) => console.log(`[viewport hôte] chargement ${v ? 'en cours…' : 'terminé'}`),
    [],
  )
  return <MarkerLayer source={hostViewportSource} onLoadingChange={onLoadingChange} cluster={{ enabled: true }} />
}
