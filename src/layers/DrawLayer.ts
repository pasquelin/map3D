import * as THREE from 'three'
import { defaultConfig } from '../config/defaultConfig'
import type { MapConfig } from '../config/types'
import { EnuFrame } from '../core/enu'
import { GroundedState } from '../core/GroundedState'
import type { SymbolRenderer } from '../symbols/types'
import { HEIGHT_EPSILON, HeightResettle, mapKeysAt } from '../core/resettle'
import type { FrameContext, Layer } from '../core/Layer'
import type { StatContribution } from '../core/viewStats'
import { boundsContains } from '../core/MarkerQuery'
import type { PointerInterceptor, PointerPhase } from '../core/pointer'
import type { Projection, ScreenPoint } from '../core/Projection'
import type { SelectableGeometry, SelectableRegistry } from '../core/Selectables'
import type { ErasableItem, ErasableRegistry } from '../core/Erasables'
import { clamp } from '../core/math'
import { countTags } from '../core/TagFilter'
import { sameShape } from './draw/shapeEquality'
import { polygonAreaM2, predicateSegments, ringInsideRing, ringsOverlap } from '../core/geodesy'
import { ringOfShape, type ShapeData } from './ShapeLayer'
import { EditController, type HandleId } from './draw/EditController'
import { History } from './draw/History'
import {
  type ScreenPt,
  contourHitsPoint,
  pointInPolygon,
  screenBBox,
  segDistPx,
  shapeTouchesSelector,
} from './draw/hitTest'
import { type SelectMode, SelectionManager } from './draw/SelectionManager'
import { SelectionOverlay } from './draw/SelectionOverlay'
import {
  type Pt,
  arrowHead,
  circlePoints,
  dashedRibbon,
  diagonalToCorners,
  disposeObject3D,
  endTicks,
  fillGeo,
  filletPolygon,
  ribbon,
  strokePolylines,
} from '../core/geometry'
import { DEFAULT_STROKE_OPACITY, MEASURE_STROKE_OPACITY, fillMaterial, strokeMaterial } from '../core/geometryMaterials'
import type { Bounds, LatLng } from '../shared'
import { defaultLabels } from '../labels/defaultLabels'
import { makeDistanceFormatter } from '../labels/measure'

export type DrawTool =
  'select' | 'line' | 'polygon' | 'rect' | 'circle' | 'freehand' | 'arrow' | 'measure' | 'erase' | 'symbol'
/**
 * Membres du sous-menu « Mesures » de la barre d'outils.
 *
 * Une seule rangée aujourd'hui — le sous-menu ne s'ouvre donc pas, et le bouton agit
 * directement (cf. `useHoverFlyout`). Le châssis reste en place pour la rangée suivante : la
 * grille de coordonnées y a vécu un temps, avant de rejoindre les contrôles de vue, où elle a
 * sa place puisqu'elle survit au repli de la barre.
 *
 * Déclaré ICI et non côté React : `labels/types` en a besoin, et le faire descendre d'un
 * composant ferait dépendre les libellés de l'arbre React.
 */
export type MeasureTool = 'measure'
export type { SelectMode } from './draw/SelectionManager'
/** Sous-mode de la gomme : effacer un élément au clic (`point`), ou tout ce qu'un marquee touche (`select`). */
export type EraseMode = 'point' | 'select'
/** Clés effaçables (`config.erase.targets`) — `path` commune à `SelectableKind`. */
export type { EraseTarget } from '../config/types'
/**
 * Bilan d'une passe de gomme — remonté par `onErase`, quel que soit le mode.
 * `shapes` : objets POSSÉDÉS par la lib et déjà retirés (dessins, mesures, symboles).
 * `paths`/`hostShapes` : ids des routes/formes hôte `erasable` sous la gomme — la lib
 * ne mute pas ces props, l'app doit les retirer de son state.
 */
export type EraseResult = {
  shapes: DrawnShape[]
  paths: Array<string | number>
  hostShapes: Array<string | number>
}
/** Style de trait d'une forme — absent = `'solid'`. */
export type StrokeStyle = 'solid' | 'dashed' | 'dotted'
/** `width` : épaisseur de trait en **pixels écran** (constante au zoom, comme toute carte). */
export type DrawDefaults = {
  color: string
  /** Couleur de remplissage — absente = `color` (rétro-compatible). */
  fillColor?: string
  /** 0 = pas de bordure (le remplissage seul est rendu). */
  width: number
  fillOpacity: number
  /** Opacité de la bordure — absente = 0.95 (0.85 pour la règle). */
  strokeOpacity?: number
  stroke?: StrokeStyle
  /** Rectangles : rayon d'angle en % du petit côté (0–50). */
  radius?: number
}

/** Patch de style applicable à une sélection ou aux défauts d'un outil. */
export type DrawStyle = {
  color?: string
  fillColor?: string
  width?: number
  fillOpacity?: number
  strokeOpacity?: number
  stroke?: StrokeStyle
  radius?: number
}

/**
 * Métadonnées métier libres attachées à une forme, transportées **telles quelles**
 * de bout en bout (dessin → `toGeoJSON` → `fromGeoJSON`) et jamais interprétées ni
 * rendues par la lib. C'est là que l'application hôte loge son identité (uuid de
 * base, groupes, titre, actif…) sans que la lib ait à connaître son modèle.
 *
 * ⚠️ Les valeurs doivent être **sérialisables** (`structuredClone`) : chaque geste
 * pousse un snapshot de la collection dans l'historique undo/redo, qui les clone.
 * Une fonction, un `Symbol` ou un nœud DOM y feraient échouer le clonage — donc le
 * geste. Stockez un identifiant, pas un callback ni une instance vivante.
 */
export type ShapeMeta = Record<string, unknown>

/**
 * Symbole d'une forme `kind: 'symbol'` : la **clé de catalogue** et sa variante
 * (affiliation), jamais le graphisme. Champ dédié plutôt que `meta`, qui appartient
 * à l'application hôte et que la lib ne doit pas interpréter.
 */
export type ShapeSymbol = { key: string; variant?: string }

/**
 * Graphique tactique **multi-points** à poser (ligne de phase, axe, zone…) : une entrée
 * `multiPoint` du catalogue, collectée clic par clic. Le résultat est une forme ordinaire
 * — `kind: 'line'` (ouverte) ou `'polygon'` (fermée) — qui porte `symbol` : elle hérite
 * donc de l'édition par sommets, de la gomme, de l'historique et du GeoJSON des formes.
 */
export type SymbolGraphicSpec = {
  key: string
  variant?: string
  /** `true` = surface (polygone fermé), `false` = ligne ouverte. */
  closed: boolean
  /** Points de contrôle exigés avant validation (relevé à 3 pour une surface). */
  minPoints: number
  /** Style de la forme posée (couleur du catalogue, épaisseur, remplissage). */
  style?: DrawStyle
  /** Nom (commentaire) posé avec la forme — cf. `Drawing.title`. */
  title?: string
}

/** Pose multi-points en cours, telle que la voit l'UI (barre de progression). */
export type SymbolGraphicState = {
  key: string
  variant?: string
  closed: boolean
  minPoints: number
  /** Points de contrôle déjà posés (le point élastique sous le curseur exclu). */
  points: number
  title?: string
  /** Couleur du trait demandée à l'armement (`SymbolGraphicSpec.style.color`). */
  color?: string
}

export type Drawing = {
  id: string
  kind: DrawTool
  /** Nom lisible — cf. `MarkerData.title` : indexé par la recherche, affiché en liste. */
  title?: string
  points: LatLng[]
  /** Couleur de bordure (et de remplissage si `fillColor` est absent). */
  color: string
  fillColor?: string
  width: number
  fillOpacity: number
  /** Opacité de la bordure — absente = 0.95 (0.85 pour la règle). */
  strokeOpacity?: number
  stroke?: StrokeStyle
  /** Rectangles : rayon d'angle en % du petit côté (0–50). */
  radius?: number
  /**
   * Forme protégée (ex. limite de zone imposée par l'app hôte) : ni sélection, ni
   * édition, ni gomme, ni « Tout effacer » — seuls `fromGeoJSON`/`setLocked` la changent.
   */
  locked?: boolean
  closed: boolean
  /** Tags de filtrage (panneau « Couches ») — défaut `['draw', kind]`. */
  tags: string[]
  /** Métadonnées de l'app hôte — opaques pour la lib (cf. `ShapeMeta`). */
  meta?: ShapeMeta
  /**
   * Entrée de catalogue : icône ponctuelle (`kind: 'symbol'`) ou graphique tactique
   * multi-points (`kind: 'line'` / `'polygon'`, cf. `SymbolGraphicSpec`).
   */
  symbol?: ShapeSymbol
}

/**
 * Forme telle que vue par l'application hôte : identité stable, géométrie, style
 * regroupé et métadonnées. C'est la monnaie d'échange des events granulaires et de
 * l'API par identité — le type `Drawing` interne, lui, reste à plat pour le rendu.
 */
export type DrawnShape = {
  id: string
  kind: DrawTool
  /** Nom lisible — cf. `MarkerData.title`. */
  title?: string
  points: LatLng[]
  closed: boolean
  style: DrawStyle
  tags: string[]
  locked?: boolean
  meta?: ShapeMeta
  /** Symbole du catalogue : icône (`kind: 'symbol'`) ou graphique multi-points (cf. `ShapeSymbol`). */
  symbol?: ShapeSymbol
}

/** Forme à insérer — `id` absent = généré. */
// `tags` optionnel : `addShape` les déduit du kind (et de la clé de symbole) quand
// ils manquent — c'est ce que fait déjà son corps. Les exiger ici poussait chaque
// appelant interne à réécrire à la main la règle de `defaultTags`, qui a fini par
// diverger entre le symbole POSÉ et le symbole IMPORTÉ.
export type NewShape = Omit<DrawnShape, 'id' | 'closed' | 'tags'> & {
  id?: string
  closed?: boolean
  tags?: string[]
}

/** Patch d'une forme existante : seuls les champs fournis changent. */
export type ShapePatch = {
  points?: LatLng[]
  closed?: boolean
  /** Nom lisible — `''` le retire. */
  title?: string
  /** Fusionné champ par champ avec le style courant. */
  style?: DrawStyle
  tags?: string[]
  locked?: boolean
  /** **Remplace** les métadonnées (pas de fusion) — pour patcher :
   *  `updateShape(id, { meta: { ...getShape(id)?.meta, uuid } })`. */
  meta?: ShapeMeta
}

/**
 * Mutation programmatique : `silent` n'émet **aucun** event (ni granulaire, ni
 * `onChange`). Indispensable quand l'hôte réinjecte dans la carte ce qu'il vient de
 * recevoir de son backend — sans quoi l'écho relancerait sa propre mutation. Elle n'est
 * pas annulable non plus : Ctrl+Z défait les gestes de l'utilisateur, pas une synchronisation.
 */
export type MutateOptions = { silent?: boolean }

/** Écrit un patch dans une forme — vivante, ou figée dans l'historique. */
function applyPatch(d: Drawing, patch: ShapePatch): void {
  if (patch.points !== undefined) d.points = patch.points.map((p) => ({ lat: p.lat, lng: p.lng }))
  if (patch.closed !== undefined) d.closed = patch.closed
  if (patch.title !== undefined) d.title = patch.title || undefined
  if (patch.tags !== undefined) d.tags = [...patch.tags]
  if (patch.locked !== undefined) d.locked = patch.locked || undefined
  if (patch.meta !== undefined) d.meta = patch.meta
  const st = patch.style
  if (st) {
    if (st.color !== undefined) d.color = st.color
    if (st.fillColor !== undefined) d.fillColor = st.fillColor
    if (st.width !== undefined) d.width = st.width
    if (st.fillOpacity !== undefined) d.fillOpacity = st.fillOpacity
    if (st.strokeOpacity !== undefined) d.strokeOpacity = st.strokeOpacity
    if (st.stroke !== undefined) d.stroke = st.stroke
    if (st.radius !== undefined && d.kind === 'rect') d.radius = st.radius
  }
}

/** Motif de refus d'une forme (cf. `DrawConstraints`). */
export type DrawRejectReason = 'outOfLimits' | 'maxArea' | 'overlap'

/**
 * Règles métier imposées au **dessin utilisateur**. Une forme qui les viole est
 * annulée (création) ou remise dans son état d'avant (édition), et `onReject` est
 * notifié pour que l'hôte affiche son propre message.
 *
 * Les mutations programmatiques (`addShape`, `updateShape`, `fromGeoJSON`) n'y sont
 * PAS soumises : quand l'application injecte une forme, elle sait ce qu'elle fait,
 * et refuser silencieusement ses données serait pire que tout.
 */
export type DrawConstraints = {
  /**
   * Périmètres autorisés : une forme doit tenir entièrement dans **au moins un**
   * d'entre eux. Ces formes ne sont pas dessinées par la couche — affichez-les avec
   * `<ShapeLayer>` (ou en formes verrouillées) selon le rendu voulu.
   */
  limits?: ShapeData[]
  /** Aire maximale (m²) d'une forme fermée. Les lignes ouvertes ne sont pas concernées. */
  maxAreaM2?: number
  /**
   * Interdit qu'une forme **fermée** en chevauche une autre (fermée) de la couche.
   * L'adjacence reste permise : deux zones partageant une frontière ou un sommet ne
   * sont pas un chevauchement. Sans effet sur les lignes ouvertes (`line`/`arrow`).
   */
  noOverlap?: boolean
}

type GeoJSONFeature = {
  type: 'Feature'
  /** Identité stable (`Feature.id` du standard GeoJSON) : préservée au round-trip. */
  id?: string
  geometry:
    | { type: 'LineString'; coordinates: number[][] }
    | { type: 'Polygon'; coordinates: number[][][] }
    | { type: 'Point'; coordinates: number[] }
  properties: {
    kind: DrawTool
    /** Nom lisible — préservé au round-trip, comme l'identité. */
    title?: string
    color: string
    width: number
    fillOpacity: number
    tags?: string[]
    fillColor?: string
    strokeOpacity?: number
    stroke?: StrokeStyle
    radius?: number
    locked?: boolean
    meta?: ShapeMeta
    /** Entrée de catalogue à replaquer à l'import (icône ou graphique multi-points). */
    symbol?: ShapeSymbol
  }
}
export type GeoJSONFeatureCollection = { type: 'FeatureCollection'; features: GeoJSONFeature[] }

/**
 * Tags par défaut d'une forme. Un symbole est tagué `['symbol', <clé>]` plutôt que
 * `['draw', 'symbol']` : dans le panneau « Couches », l'utilisateur veut filtrer
 * « les hôpitaux », pas « les symboles » en bloc. Un graphique multi-points suit la
 * même règle : on filtre « les lignes de phase », pas « les lignes ».
 */
function defaultTags(kind: DrawTool, symbol?: ShapeSymbol): string[] {
  return symbol ? ['symbol', symbol.key] : ['draw', kind]
}

let seq = 0

/**
 * Bond de `renderOrder` appliqué à une forme SÉLECTIONNÉE : elle passe DEVANT toutes les
 * autres formes (remplissage ET trait), pour que son empilement 3D corresponde à son
 * contour de sélection — qui, lui, vit dans l'overlay SVG toujours au-dessus. Assez grand
 * pour dépasser tout empilement raisonnable de formes (rang × 2), pas au point de sauter
 * par-dessus des couches à profondeur testée.
 */
const DRAW_SELECTED_LIFT = 100000

/**
 * Outils de dessin sur le globe : formes stockées en lat/lng et drapées en plan
 * tangent (ENU). Le picking renvoie directement des lat/lng (intersection
 * ellipsoïde). Ligne, polygone (clics + Entrée), rectangle, cercle, crayon (tracé libre),
 * flèche, mesure (label ancré), gomme, annuler, tout effacer, GeoJSON in/out.
 */
export class DrawLayer implements Layer {
  readonly group = new THREE.Group()

  tool: DrawTool | null = null
  defaults: DrawDefaults
  /** Tentative d'action (gomme, sélection…) sur une forme verrouillée — feedback UI. */
  onLockedHit?: (d: Drawing) => void
  /**
   * Notifiée à chaque changement de sélection. `markerIds` = markers sélectionnés
   * À PLAT (les markers isolés + les enfants des clusters sélectionnés, ids bruts).
   * `pathIds` = tracés sélectionnés (population distincte — jamais mêlée aux markers).
   */
  onSelectionChange?: (
    ids: string[],
    markerIds: ReadonlyArray<string | number>,
    pathIds: ReadonlyArray<string | number>,
  ) => void
  /**
   * Events **par forme**, émis au moment exact du changement — contrairement à
   * `onChange` qui sérialise toute la collection, coalescée à 1×/frame. Une app qui
   * fait du CRUD par identité (une mutation par forme) branche ceux-ci ; `onChange`
   * reste le bon choix pour un état global contrôlé.
   */
  onShapeAdd?: (s: DrawnShape) => void
  onShapeUpdate?: (s: DrawnShape) => void
  onShapeDelete?: (s: DrawnShape) => void
  /**
   * Une passe de gomme (ponctuelle OU sélection) a retiré des objets — bilan complet
   * (cf. `EraseResult`). Émis EN PLUS de `onShapeDelete` pour les objets possédés ;
   * c'est le SEUL signal pour les routes/formes hôte, que la lib ne peut pas muter.
   */
  onErase?: (result: EraseResult) => void
  /**
   * L'utilisateur demande à ÉDITER une forme (double-clic). Intention d'ouvrir une
   * fiche côté hôte — pas une mutation : rien n'a changé sur la carte.
   */
  onShapeEdit?: (s: DrawnShape) => void
  /** Règles métier du dessin utilisateur (`null` = aucune). */
  constraints: DrawConstraints | null = null
  /** Forme refusée par les contraintes — l'hôte affiche son propre feedback. */
  onReject?: (reason: DrawRejectReason, s: DrawnShape) => void
  /**
   * Défauts **par outil** (réglages persistés, cf. `DrawSettings`) — prioritaire
   * sur `defaults` pour les nouvelles formes quand il est fourni.
   */
  defaultsFor?: (tool: DrawTool) => DrawDefaults

  private drawings: Drawing[] = []

  /**
   * Contribution au panneau de diagnostic (cf. `CounterRegistry`).
   *
   * Le balayage est fait ICI et non dans `update()` : appelé à la cadence du panneau et
   * seulement pendant qu'il est ouvert, il ne coûte rien le reste du temps. C'était la
   * différence entre 8 balayages par seconde et 60, panneau fermé compris.
   *
   * Sort au PREMIER sommet trouvé. ⚠️ Le pire cas est donc le dessin HORS cadre, parcouru
   * entièrement — c'est acceptable à cette cadence, mais ce serait le point à reprendre
   * (bbox mémoïsée par dessin) si un hôte portait des milliers de tracés denses.
   */
  stats(bounds: Bounds): StatContribution {
    let visible = 0
    for (const d of this.drawings) {
      for (const p of d.points) {
        if (boundsContains(bounds, p)) {
          visible++
          break
        }
      }
    }
    return { kind: 'drawings', visible, total: this.drawings.length }
  }
  private readonly history = new History()
  private overlaySel: SelectionOverlay | null = null
  private readonly selection = new SelectionManager({
    list: () => this.drawings,
    hitTest: (p, tol) => this.hitTest(p, tol),
    screenContour: (d) => this.screenContour(d),
    isSelectable: (d) => !d.locked && this.isShown(d),
    onLockedHit: (d) => this.lockedFeedback(d),
    selectionChanged: () => {
      // Diffusion visuelle : membres effectifs (dont enfants de clusters) + clés de pastilles.
      this.externalSelectables?.apply(this.selection.appliedIds())
      // Callback public : markers À PLAT (isolés + enfants de clusters, ids bruts) et
      // tracés dans une population DISTINCTE — jamais de préfixe `path:` mêlé aux markers.
      if (this.onSelectionChange) {
        const { markers, paths } = this.externalSelectionByKind()
        const flatMarkers = new Set<string | number>(markers)
        for (const g of this.selection.groups) for (const m of g.memberIds) flatMarkers.add(m)
        this.onSelectionChange(this.selection.ids, [...flatMarkers], paths)
      }
      // Une forme sélectionnée passe DEVANT les autres (remplissage + trait) : son
      // empilement 3D suit alors son contour de sélection (overlay, toujours au-dessus).
      this.restack()
      this.overlayDirty = true
      this.syncSelectionOverlay()
    },
    eventToScreen: (e) => this.eventToScreen(e),
    beginBodyDrag: (latLng) => (latLng ? this.editCtl.beginMove(latLng) : false),
    externalItems: () => this.externalSelectables?.items(this.config.selection.selectable) ?? [],
    externalHitTest: (x, y, tol) =>
      this.externalSelectables?.hitTest(x, y, tol, this.config.selection.selectable) ?? null,
    externalInfo: (id) => this.externalSelectables?.info(id) ?? null,
    selectionPolicy: () => this.config.selection.selectable,
    eraseActive: () => this.isEraseSelect(),
    eraseMarquee: (selector) => this.eraseMarquee(selector),
    interaction: () => this.config.interaction,
  })
  private externalSelectables: SelectableRegistry | null = null
  /** Désabonnement du `onItemsChanged` du registre courant. */
  private offSelectables: (() => void) | null = null
  /** Sous-mode de la gomme (outil `erase`) : ponctuel par défaut. */
  private eraseMode: EraseMode = 'point'
  /** Registre des objets hôte effaçables (routes/formes `erasable`), branché par React. */
  private erasables: ErasableRegistry | null = null
  /** Scratch de projection d'un anneau hôte (gomme) : réutilisé, jamais réalloué par item. */
  private readonly eraseRingBuf: ScreenPt[] = []
  private editCtl!: EditController
  /** Formes mutées pendant un geste — reconstruites au prochain `update()`. */
  private readonly pendingEdit = new Set<string>()
  /** Garde anti-spam du hit-test de survol (1×/frame max). */
  private hoverChecked = false
  /** L'overlay de sélection affichait du contenu à la frame précédente. */
  private overlayActive = false
  /** L'overlay doit être recalculé (caméra/sélection/geste ont bougé). */
  private overlayDirty = true
  /** Rect du conteneur, mémoïsé par frame (getBoundingClientRect force un layout). */
  private overlayRect: DOMRect | null = null
  /** Rayon englobant local (m depuis l'ancre) par forme — pré-rejet du hit-test. */
  private readonly boundRadius = new Map<string, number>()
  /** Émission `onChange` en attente — flushée 1×/frame dans `update()`. */
  private pendingEmit = false
  /** Horodatages des dernières rafales (coalescence d'historique). */
  private lastNudge = 0
  private lastStyle = 0
  /** Barre espace : interception levée, tracé en cours gelé. */
  private suspended = false
  /** Maj enfoncée (aperçu du curseur de rotation avant même le drag). */
  private rotateHint = false
  /** Le pointeur survole une forme non verrouillée (curseur move/rotation). */
  private hoverShape = false
  /** Index id → dessin, maintenu avec `drawings` : les boucles par frame font des
   *  lookups O(1) au lieu de `drawings.find` O(n) (O(n²) par frame sinon). */
  private readonly byId = new Map<string, Drawing>()
  private live: Drawing | null = null
  private mode: 'idle' | 'click' | 'drag' = 'idle'
  private readonly meshes = new Map<string, THREE.Group>()
  /**
   * Hauteur de drapage (m au-dessus de l'ellipsoïde) par dessin, à l'ancre : SANS
   * elle, les formes seraient rendues à h=0 sur l'ellipsoïde, ~50–100 m sous la
   * surface visible → décalage au curseur et glissement au pan (parallaxe).
   * `null` = **non résolue** (tuiles absentes) : le repli est utilisé sans jamais
   * être mémoïsé comme définitif — la fenêtre resettle reste ouverte jusqu'à
   * résolution. Invalidée au changement de `Projection.heightEpoch` (bascule 2D/3D)
   * et raffinée par lots après mouvement caméra (streaming LOD).
   */
  private readonly heights = new Map<string, number | null>()
  private heightEpoch = -1
  private readonly resettle = new HeightResettle(() => this.config)
  /** Scratch de `mapKeysAt` (boucle de lots du resettle, cf. plus bas) : bornés par
   *  `batch` (défaut 4), jamais par `this.meshes.size`. */
  private readonly resettleIndexPos = new Map<number, number>()
  private resettleKeysBuf: string[] = []
  private groupEpochSeen = -1
  private stableRuns = 0
  private retryTick = 0
  /**
   * Résolution (m/px) utilisée au dernier build de chaque dessin. L'épaisseur de
   * trait est un style **écran** (px) convertie en mètres à la construction : quand
   * le zoom fait dériver la résolution hors d'une bande d'hystérésis (±25 %), la
   * géométrie est reconstruite — jamais de rebuild par frame.
   */
  private readonly builtMpp = new Map<string, number>()
  private viewH = 1
  private readonly labels = new Map<string, HTMLDivElement>()
  private readonly camScratch = new THREE.Vector3()
  /** Point écran réutilisé : `worldToScreen` alloue son résultat sans lui (un par label et par frame). */
  private readonly screen: ScreenPoint = { sx: 0, sy: 0, z: 0 }
  /** Dernier état écrit par label de mesure : réécrire la même valeur est une écriture CSSOM pour rien. */
  private readonly labelPos = new Map<HTMLDivElement, { sx: number; sy: number; shown: boolean }>()

  private lastCamera: THREE.Camera | null = null
  /** true quand le curseur aimante le 1er sommet du polygone (fermeture facile). */
  private snapping = false
  /**
   * Prédicat de visibilité par tags (filtre « Couches »). Appliqué en basculant
   * `visible` sur le groupe de meshes — **jamais** de rebuild de géométrie. Le
   * dessin en cours (`live`) reste toujours visible pour ne pas dessiner à l'aveugle.
   */
  private isTagVisible: (tags: readonly string[]) => boolean = () => true
  /**
   * Dessins commités PENDANT qu'un filtre les masquerait : exemptés jusqu'au
   * prochain changement de sélection — sinon la forme s'évapore sous le curseur
   * au relâchement (le statut `live` tombe à l'instant du commit).
   */
  private readonly filterExempt = new Set<string>()

  /**
   * Fournisseur de graphisme des symboles, injecté par la couche React (défaut :
   * catalogue MIL-STD). `null` = aucun symbole n'est rendu — la lib ne dépend pas
   * d'un catalogue en particulier, elle ne connaît que des clés.
   */
  symbolRenderer: SymbolRenderer | null = null

  /**
   * Nom affiché sur l'étiquette d'un graphique multi-points, par clé de catalogue.
   * Injecté par la couche React (libellé TRADUIT du catalogue) — la clé brute sinon :
   * le core ne connaît pas les catalogues. Changer la fonction ne rafraîchit pas les
   * étiquettes déjà posées : passer par `setSymbolLabel`.
   */
  private symbolLabel: (key: string) => string = (key) => key

  /** Graphique multi-points en cours de pose (`null` = aucun). */
  private graphic: SymbolGraphicSpec | null = null
  /** Pose suspendue (palette ouverte par-dessus) : clics, Entrée et Échap ne la touchent pas. */
  private graphicPaused = false
  /**
   * Notifiée quand la pose multi-points commence, gagne ou perd un point, ou se termine
   * (`null`) — validée, annulée ou abandonnée par un changement d'outil. C'est le seul
   * signal fiable de fin : Entrée et Échap passent par le core sans repasser par React.
   */
  onSymbolGraphicChange?: (state: SymbolGraphicState | null) => void
  /** Scratch de l'ancre d'étiquette (barycentre) : aucune allocation par frame. */
  private readonly anchorScratch: LatLng = { lat: 0, lng: 0 }

  /**
   * Réglages courants, posés par la couche React (même patron que `symbolRenderer`).
   * Le core n'a pas de contexte : plutôt que de traîner le moteur entier jusqu'ici, on
   * lui donne l'arbre de valeurs dont il a besoin. `defaultConfig` tant que rien n'est
   * posé, si bien qu'un usage direct du core reste possible.
   */
  config: MapConfig = defaultConfig

  /**
   * Pose les réglages. Passe par une méthode plutôt qu'une affectation directe parce
   * que la profondeur d'historique doit être propagée : `History` détient sa propre
   * pile et doit la tronquer si le plafond baisse.
   */
  setConfig(config: MapConfig): void {
    this.config = config
    this.history.setDepth(config.interaction.history.depth)
  }

  /** Vue au ras du sol — cf. `Layer.setGrounded` et `GroundedState`. */
  private readonly grounded = new GroundedState()

  /** Test de profondeur des matériaux plats, relu à chaque `rebuildOne`. */
  private get flatDepthTest(): boolean {
    return this.grounded.active
  }

  setGrounded(grounded: boolean): void {
    if (!this.grounded.set(grounded)) return
    // Reconstruction plutôt que retouche : `rebuildOne` reste le seul endroit qui décide
    // de la profondeur (cf. `DrapedLayer.setGrounded`). Deux fois par session piétonne.
    for (const d of this.drawings) this.rebuildOne(d, false)
    this.restack()
  }

  constructor(
    /** Parent — utiliser `engine.annotations` pour hériter du masquage pendant l'intro. */
    private readonly scene: THREE.Object3D,
    private readonly projection: Projection,
    private readonly overlay: HTMLElement,
    defaults: DrawDefaults,
    private renderOrder = defaultConfig.style.renderOrder.drawings,

    private onChange?: (geojson: GeoJSONFeatureCollection) => void,
  ) {
    this.group.name = 'm3d-draw'
    // Conteneur immobile : les groupes ENU des dessins ont leur matrice posée à la main.
    this.group.matrixAutoUpdate = false
    this.defaults = defaults
    this.scene.add(this.group)

    this.overlaySel = new SelectionOverlay(overlay)
    this.editCtl = new EditController(projection, {
      targets: () => this.selectedEditable(),
      anchorHeight: (d) => this.heightFor(d),
      toScreen: (p, h) => this.toScreen(p, h),
      snapshotBefore: () => {
        this.history.push(this.drawings)
        this.captureEditGuard(this.selectedEditable())
      },
      afterMutate: (changed) => {
        // Coalescé : reconstruit au prochain update() (1×/frame), pas par pointermove.
        for (const d of changed) this.pendingEdit.add(d.id)
      },
      commit: (changed) => this.commitEdit(changed),
      interaction: () => this.config.interaction,
    })
    this.overlaySel.onHandle = (id, phase, e) => this.onHandlePointer(id, phase, e)
  }

  /**
   * Id interne libre. Le compteur seul ne suffit plus depuis que `fromGeoJSON`
   * réutilise les ids fournis : un import de `draw-7` dans une session neuve
   * collisionnerait avec la 8e forme dessinée. La boucle est bornée en pratique
   * (elle ne tourne que sur des ids réellement occupés).
   */
  private nextId(): string {
    let id = `draw-${seq++}`
    while (this.byId.has(id)) id = `draw-${seq++}`
    return id
  }

  /**
   * Contour géodésique RÉEL d'une forme (rect → 4 coins, cercle → 48 points), et
   * non ses points de contrôle : une contrainte doit juger ce qui est affiché.
   * Réutilise `localGeometry`, seul endroit qui sait développer chaque variante.
   */
  private ringOf(d: Drawing): LatLng[] {
    if (d.points.length < 2 || !this.projection.isReady()) return d.points.map((p) => ({ ...p }))
    const frame = new EnuFrame(this.projection, d.points[0]!, this.heightFor(d))
    return this.localGeometry(d, frame).points.map((p) => frame.toLatLng(p))
  }

  /** Motif de refus d'une forme, ou `null` si elle passe. */
  private violation(d: Drawing): DrawRejectReason | null {
    const c = this.constraints
    if (!c) return null
    // La règle mesure, elle ne délimite rien : la contraindre n'aurait pas de sens.
    if (d.kind === 'measure') return null
    const ring = this.ringOf(d)
    if (c.limits && c.limits.length > 0) {
      // « Au moins un » périmètre, pas leur union : deux limites disjointes ne
      // doivent pas autoriser une forme qui chevauche le vide entre les deux.
      // Densité de prédicat alignée sur celle du rendu (cf. `predicateSegments`) :
      // au défaut les deux valent 64, mais un hôte qui monte `circleSegments` doit
      // voir le test suivre, sans quoi un point visiblement dans la zone en sort.
      const segments = predicateSegments(this.config.performance.circleSegments)
      const inside = c.limits.some((lim) => ringInsideRing(ring, ringOfShape(lim, segments)))
      if (!inside) return 'outOfLimits'
    }
    if (c.maxAreaM2 !== undefined && d.closed && polygonAreaM2(ring) > c.maxAreaM2) return 'maxArea'
    if (c.noOverlap && d.closed) {
      // Chevauchement avec une AUTRE forme fermée de la couche. `violation` ne tourne qu'au
      // commit d'un geste (jamais par frame) : le balayage O(n) reste hors budget, et
      // `ringsOverlap` a sa propre garde bon marché (anneaux < 3 sommets).
      for (const other of this.drawings) {
        if (other.id === d.id || !other.closed) continue
        if (ringsOverlap(ring, this.ringOf(other))) return 'overlap'
      }
    }
    return null
  }

  /**
   * Points d'avant le geste d'édition, par forme. Une forme dont l'édition viole
   * les contraintes est **remise dans son état d'avant** plutôt que refusée après
   * coup : l'utilisateur ne perd pas une zone existante en la déplaçant mal.
   */
  private readonly editGuard = new Map<string, LatLng[]>()

  /** Mémorise l'état d'avant geste des formes sur le point d'être éditées. */
  private captureEditGuard(targets: readonly Drawing[]): void {
    if (!this.constraints) return
    this.editGuard.clear()
    for (const d of targets)
      this.editGuard.set(
        d.id,
        d.points.map((p) => ({ ...p })),
      )
  }

  /** Vue hôte d'une forme (identité + géométrie + style groupé + meta). */
  private toShape(d: Drawing): DrawnShape {
    const s: DrawnShape = {
      id: d.id,
      kind: d.kind,
      points: d.points.map((p) => ({ lat: p.lat, lng: p.lng })),
      closed: d.closed,
      style: {
        color: d.color,
        fillColor: d.fillColor,
        width: d.width,
        fillOpacity: d.fillOpacity,
        strokeOpacity: strokeOpacityOf(d),
        stroke: d.stroke ?? 'solid',
        radius: d.radius,
      },
      tags: [...d.tags],
    }
    if (d.title) s.title = d.title
    if (d.locked) s.locked = true
    if (d.meta) s.meta = d.meta
    if (d.symbol) s.symbol = { ...d.symbol }
    return s
  }

  /** Fin d'un geste d'édition : hauteurs/mpp invalidées (l'ancre a bougé), rebuild, émission. */
  private commitEdit(changed: readonly Drawing[]): void {
    // Une forme supprimée/remplacée PENDANT le geste (Suppr, undo…) ne doit pas
    // être reconstruite : son mesh deviendrait un fantôme hors collection.
    const alive = changed.filter((d) => this.byId.get(d.id) === d)
    for (const d of changed) this.pendingEdit.delete(d.id)
    if (alive.length === 0) return
    // Édition refusée : la forme retrouve ses points d'avant le geste. Le rebuild
    // qui suit s'applique donc à l'état restauré — rien de spécial à défaire.
    const refused: Array<{ d: Drawing; reason: DrawRejectReason }> = []
    for (const d of alive) {
      const reason = this.violation(d)
      if (!reason) continue
      const before = this.editGuard.get(d.id)
      if (before) d.points = before.map((p) => ({ ...p }))
      refused.push({ d, reason })
    }
    this.editGuard.clear()
    for (const d of alive) {
      this.heights.delete(d.id)
      this.builtMpp.delete(d.id)
    }
    this.resettle.open()
    for (const d of alive) this.rebuildOne(d, false)
    this.overlayDirty = true
    for (const { d, reason } of refused) this.onReject?.(reason, this.toShape(d))
    // Une forme restaurée n'a PAS changé du point de vue de l'hôte : pas d'`update`.
    const rejected = new Set(refused.map((r) => r.d.id))
    for (const d of alive) if (!rejected.has(d.id)) this.onShapeUpdate?.(this.toShape(d))
    this.emitChange()
  }

  /** Drag d'une poignée : le curseur écran est re-piqué en lat/lng (même picking que la souris). */
  private onHandlePointer(id: HandleId, phase: PointerPhase, e: PointerEvent): void {
    if (!this.lastCamera) return
    const s = this.eventToScreen(e)
    const latLng =
      this.projection.pickLatLng(s.x, s.y, this.lastCamera) ??
      this.projection.pickEllipsoidLatLng(s.x, s.y, this.lastCamera)
    if (phase === 'down') {
      if (!latLng) return
      if (id.type === 'scale') this.editCtl.beginScale(latLng, { u: id.u, v: id.v })
      else this.editCtl.beginVertex(latLng, id.shapeId, id.index)
    } else if (phase === 'move') {
      this.editCtl.move(latLng, e.shiftKey)
    } else {
      this.editCtl.end()
    }
    this.overlayDirty = true
    this.updateRotateCursor()
  }

  setTool(tool: DrawTool | null): void {
    // Un geste d'édition en cours (drag) est annulé — sinon il resterait actif
    // et transformerait la forme à la reprise de l'outil sélection.
    if (this.editCtl?.active) this.editCtl.cancel()
    // Graphique multi-points : quitter l'outil le VALIDE s'il a assez de points (même
    // règle que le polygone), l'abandonne sinon. `'symbol'` → `'symbol'` ne touche à rien :
    // c'est `startSymbolGraphic` qui suit, et il abandonne la pose en cours.
    if (this.graphic) {
      if (tool !== 'symbol' && this.finishSymbolGraphic() === null) this.cancelSymbolGraphic()
    } else {
      // Un polygone en cours (mode clic) est VALIDÉ au changement d'outil au lieu
      // d'être jeté — sinon cliquer sur « main » fait disparaître le tracé.
      if (this.live && this.mode === 'click' && this.live.kind === 'polygon') this.closeCurrent()
      else this.cancelLive()
    }
    // Quitter l'outil sélection OU la gomme (tout mode) abandonne sélection et marquee en
    // cours — volontairement plus large que `isEraseSelect()` : on nettoie en sortant d'`erase`.
    if ((this.tool === 'select' || this.tool === 'erase') && tool !== this.tool) {
      this.selection.escape()
      this.selection.clear()
    }
    this.tool = tool
    // Routage des clics markers : actif seulement pendant l'outil sélection.
    // (Le mode gomme du marquee est tiré à la demande via `SelectHost.eraseActive`.)
    this.syncSelectableConsumer()
    // État de survol remis à zéro : pas de curseur rotation fantôme à la reprise.
    this.hoverShape = false
    this.overlay.parentElement?.classList.remove('m3d-hover-shape')
    this.updateRotateCursor()
  }

  // ── API par identité (CRUD piloté par l'app hôte) ──

  /** Toutes les formes, dans l'ordre de la collection. */
  getShapes(): DrawnShape[] {
    return this.drawings.map((d) => this.toShape(d))
  }

  getShape(id: string): DrawnShape | null {
    const d = this.byId.get(id)
    return d ? this.toShape(d) : null
  }

  /** Dernière forme de la collection — celle qui vient d'être dessinée. */
  getLastShape(): DrawnShape | null {
    const d = this.drawings[this.drawings.length - 1]
    return d ? this.toShape(d) : null
  }

  /**
   * Pose un symbole du catalogue à une coordonnée.
   *
   * C'est une forme d'UN SEUL point, rendue en marker DOM par la couche React : un
   * pictogramme doit rester lisible et de taille constante à tout zoom et toute
   * inclinaison, ce qu'une emprise au sol (rect, cercle) ne permet pas. Il vit
   * néanmoins dans la collection de dessin, et hérite donc de l'historique, du
   * GeoJSON, des tags et des events par forme.
   */
  placeSymbol(key: string, at: LatLng, variant?: string): string {
    return this.addShape({
      kind: 'symbol',
      points: [at],
      closed: false,
      symbol: { key, variant },
      style: {},
    })
  }

  /**
   * Signature de l'état des symboles (identités, positions, variantes). Permet à la
   * couche de rendu de ne recalculer QUE lorsqu'un symbole change réellement : le
   * compteur de révision, lui, bumpe à chaque frame d'un tracé en cours.
   */
  symbolsVersion(): string {
    let sig = ''
    for (const d of this.drawings) {
      if (!d.symbol || !d.points[0]) continue
      // Graphique multi-points : son identité suffit (il n'a pas de marker à
      // repositionner) — elle fait bouger le compte des symboles posés.
      if (d.kind !== 'symbol') sig += `g:${d.id};`
      else sig += `${d.id}:${d.points[0].lat},${d.points[0].lng},${d.symbol.key},${d.symbol.variant ?? ''};`
    }
    return sig
  }

  /**
   * Symboles posés, pour la couche de rendu (markers DOM). Les autres formes n'y
   * figurent pas : elles sont rendues en WebGL par cette classe.
   */
  symbolShapes(): Array<{ id: string; at: LatLng; symbol: ShapeSymbol; tags: readonly string[] }> {
    const out: Array<{ id: string; at: LatLng; symbol: ShapeSymbol; tags: readonly string[] }> = []
    for (const d of this.drawings) {
      if (d.kind === 'symbol' && d.symbol && d.points[0]) {
        // Copies, comme `toShape` : ce que rend la lib ne doit jamais être une
        // poignée sur son état interne.
        out.push({
          id: d.id,
          at: { lat: d.points[0].lat, lng: d.points[0].lng },
          symbol: { ...d.symbol },
          tags: [...d.tags],
        })
      }
    }
    return out
  }

  /** Déplace un symbole (repositionnement de son marker). */
  moveSymbol(id: string, at: LatLng): boolean {
    return this.updateShape(id, { points: [at] })
  }

  /** Symboles posés, icônes ET graphiques multi-points — le badge du bouton de barre. */
  symbolCount(): number {
    let n = 0
    for (const d of this.drawings) if (d.symbol) n++
    return n
  }

  // ── Graphiques tactiques multi-points ──

  /**
   * Arme la pose d'un graphique multi-points : chaque clic ajoute un point de contrôle,
   * Entrée ou double-clic valide (`finishSymbolGraphic`), Échap abandonne. Une surface
   * se valide aussi d'un clic sur son premier point (aimant, comme le polygone).
   *
   * L'outil actif doit être `'symbol'` pour que les clics arrivent ici — c'est la
   * couche React qui l'arme. Un graphique déjà en cours est abandonné.
   */
  startSymbolGraphic(spec: SymbolGraphicSpec): void {
    this.cancelLive()
    this.snapping = false
    // Une surface a besoin de trois sommets, quoi qu'en dise l'appelant : à deux, le
    // polygone est un segment, sans aire ni remplissage.
    this.graphic = { ...spec, minPoints: Math.max(spec.minPoints, spec.closed ? 3 : 2) }
    this.notifyGraphic()
  }

  /** Pose multi-points en cours (`null` = aucune). */
  symbolGraphicState(): SymbolGraphicState | null {
    const g = this.graphic
    if (!g) return null
    const s: SymbolGraphicState = {
      key: g.key,
      closed: g.closed,
      minPoints: g.minPoints,
      // Le dernier point du tracé vivant est l'élastique qui suit le curseur.
      points: this.live ? this.live.points.length - 1 : 0,
    }
    if (g.variant !== undefined) s.variant = g.variant
    if (g.title) s.title = g.title
    // Couleur EFFECTIVE du trait — celle des réglages de l'outil quand le catalogue n'en
    // donne pas —, pour que la pastille de la barre soit celle de la forme.
    s.color = g.style?.color ?? (this.defaultsFor?.(g.closed ? 'polygon' : 'line') ?? this.defaults).color
    return s
  }

  /**
   * Suspend la pose pendant qu'une surface la recouvre (palette rouverte) : les gestes qui
   * referment cette surface — clic carte, Échap — ne doivent ni poser de point, ni valider,
   * ni abandonner. Les boutons de la barre de pose, eux, restent actifs.
   */
  setSymbolGraphicPaused(paused: boolean): void {
    this.graphicPaused = paused
  }

  /** Nom (commentaire) du graphique en cours — posé avec lui à la validation. */
  setSymbolGraphicTitle(title: string): void {
    if (!this.graphic) return
    this.graphic.title = title || undefined
    if (this.live) this.live.title = this.graphic.title
  }

  /**
   * Valide le graphique en cours et renvoie l'id de la forme créée — `null` s'il manque
   * des points (la pose continue) ou si les contraintes de dessin le refusent.
   */
  finishSymbolGraphic(): string | null {
    const g = this.graphic
    const d = this.live
    if (!g || !d || this.mode !== 'click' || d.points.length - 1 < g.minPoints) return null
    d.points.pop() // l'élastique
    this.graphic = null
    this.snapping = false
    this.commitLive()
    this.notifyGraphic()
    return this.byId.get(d.id) === d ? d.id : null
  }

  /** Abandonne la pose en cours (rien n'est créé). */
  cancelSymbolGraphic(): void {
    if (!this.graphic) return
    this.graphic = null
    this.snapping = false
    this.cancelLive()
    this.notifyGraphic()
  }

  /** Pose le résolveur de noms des étiquettes et rafraîchit celles déjà affichées. */
  setSymbolLabel(fn: (key: string) => string): void {
    this.symbolLabel = fn
    for (const d of this.drawings)
      if (d.symbol && d.kind !== 'symbol' && this.labels.has(d.id)) this.ensureGraphicLabel(d)
  }

  private notifyGraphic(): void {
    this.onSymbolGraphicChange?.(this.symbolGraphicState())
  }

  /** Clic de pose multi-points : même mécanique que le polygone (sommet figé + élastique). */
  private handleGraphic(g: SymbolGraphicSpec, phase: PointerPhase, p: LatLng, clicks: number): boolean {
    if (phase === 'down') {
      if (this.live && this.mode === 'click') {
        const pts = this.live.points
        // Double-clic, ou clic sur le DERNIER point posé : le premier clic a déjà posé le
        // point, le second valide. La proximité écran couvre le double-clic même là où
        // `PointerEvent.detail` reste à 0 (il ne compte les clics que sur certains moteurs).
        if (clicks >= 2 || this.nearScreen(pts[pts.length - 2]!, p)) {
          this.finishSymbolGraphic()
          return true
        }
        if (g.closed && pts.length - 1 >= g.minPoints && (this.snapping || this.nearFirst(pts[0]!, p))) {
          this.finishSymbolGraphic()
          return true
        }
        // Le point posé est celui de l'APPUI, pas l'élastique : au doigt, aucun survol ne
        // précède l'appui et l'élastique est encore sur le point précédent.
        pts[pts.length - 1] = p
        pts.push({ ...p })
      } else {
        this.startGraphicLive(g, p)
      }
      this.rebuildLive()
      this.notifyGraphic()
    } else if (phase === 'move' && this.live) {
      const first = this.live.points[0]!
      // Aimant de fermeture : seulement une fois le minimum atteint, sinon un clic près
      // du premier sommet en figerait une copie et la surface se toucherait elle-même.
      this.snapping = g.closed && this.live.points.length - 1 >= g.minPoints && this.nearFirst(first, p)
      this.live.points[this.live.points.length - 1] = this.snapping ? { ...first } : p
      this.rebuildLive()
    }
    return true
  }

  private startGraphicLive(g: SymbolGraphicSpec, p: LatLng): void {
    const kind: DrawTool = g.closed ? 'polygon' : 'line'
    const base = this.defaultsFor?.(kind) ?? this.defaults
    const st = g.style ?? {}
    const symbol: ShapeSymbol = { key: g.key }
    if (g.variant !== undefined) symbol.variant = g.variant
    this.live = {
      id: this.nextId(),
      kind,
      title: g.title,
      points: [p, { ...p }],
      color: st.color ?? base.color,
      // Couleur de remplissage, opacité et motif du trait ne viennent PAS des réglages de l'outil :
      // une ligne de phase sort pleine et à la couleur du catalogue, même si l'utilisateur
      // a mis ses lignes en pointillé.
      fillColor: st.fillColor ?? st.color ?? base.fillColor,
      width: st.width ?? base.width,
      fillOpacity: st.fillOpacity ?? base.fillOpacity,
      strokeOpacity: st.strokeOpacity,
      stroke: st.stroke ?? 'solid',
      closed: g.closed,
      tags: defaultTags(kind, symbol),
      symbol,
    }
    this.mode = 'click'
  }

  /** Insère une forme et renvoie son id (généré si absent). */
  addShape(shape: NewShape, opts: MutateOptions = {}): string {
    if (!opts.silent) this.history.push(this.drawings)
    const d = this.insertShape(shape)
    if (opts.silent) this.history.rebase((snap) => [...snap, structuredClone(d)])
    else {
      this.onShapeAdd?.(this.toShape(d))
      this.emitChange()
    }
    return d.id
  }

  /** Insertion nue : ni historique ni event — les appelants s'en chargent (une
   *  seule entrée d'historique pour un remplacement de collection entier). */
  private insertShape(shape: NewShape): Drawing {
    const closed = shape.closed ?? (shape.kind === 'rect' || shape.kind === 'circle' || shape.kind === 'polygon')
    const base = this.defaultsFor?.(shape.kind) ?? this.defaults
    const st = shape.style ?? {}
    const d: Drawing = {
      id: shape.id && !this.byId.has(shape.id) ? shape.id : this.nextId(),
      kind: shape.kind,
      title: shape.title,
      points: shape.points.map((p) => ({ lat: p.lat, lng: p.lng })),
      color: st.color ?? base.color,
      fillColor: st.fillColor ?? base.fillColor,
      width: st.width ?? base.width,
      fillOpacity: st.fillOpacity ?? base.fillOpacity,
      strokeOpacity: st.strokeOpacity ?? base.strokeOpacity,
      stroke: st.stroke ?? base.stroke,
      radius: shape.kind === 'rect' ? (st.radius ?? base.radius) : undefined,
      locked: shape.locked || undefined,
      closed,
      tags: shape.tags ? [...shape.tags] : defaultTags(shape.kind, shape.symbol),
      meta: shape.meta,
      symbol: shape.symbol ? { ...shape.symbol } : undefined,
    }
    this.drawings.push(d)
    this.byId.set(d.id, d)
    this.rebuildOne(d, false)
    return d
  }

  /** Applique un patch à une forme. Renvoie false si l'id est inconnu. */
  updateShape(id: string, patch: ShapePatch, opts: MutateOptions = {}): boolean {
    const d = this.byId.get(id)
    if (!d) return false
    if (!opts.silent) this.history.push(this.drawings)
    // La géométrie change → l'ancre bouge : hauteur et résolution mémoïsées sont
    // périmées (même précaution que `commitEdit`), sinon la forme est drapée à la
    // hauteur de son ancien emplacement.
    const moved = patch.points !== undefined
    applyPatch(d, patch)
    if (moved) {
      this.heights.delete(d.id)
      this.builtMpp.delete(d.id)
      this.resettle.open()
    }
    this.rebuildOne(d, false)
    this.overlayDirty = true
    if (opts.silent) {
      this.history.rebase((snap) => {
        for (const past of snap) if (past.id === id) applyPatch(past, patch)
        return snap
      })
    } else {
      this.onShapeUpdate?.(this.toShape(d))
      this.emitChange()
    }
    return true
  }

  /** Supprime une forme (verrouillée comprise : l'appel vient du code hôte). */
  removeShape(id: string, opts: MutateOptions = {}): boolean {
    const d = this.byId.get(id)
    if (!d) return false
    // Un geste d'édition en cours sur cette forme reconstruirait un mesh fantôme.
    if (this.editCtl.active) this.editCtl.abort()
    if (!opts.silent) this.history.push(this.drawings)
    const gone = this.toShape(d)
    this.dropDrawing(id)
    this.byId.delete(id)
    this.drawings = this.drawings.filter((x) => x.id !== id)
    this.selection.prune()
    if (opts.silent) this.history.rebase((snap) => snap.filter((past) => past.id !== id))
    else {
      this.onShapeDelete?.(gone)
      this.emitChange()
    }
    return true
  }

  /**
   * Remplace toute la collection. Contrairement à `fromGeoJSON`, les events
   * granulaires sont émis par différence (ajouts/modifs/suppressions) : l'app hôte
   * qui synchronise depuis son backend voit exactement ce qui a bougé.
   */
  replaceShapes(shapes: readonly NewShape[], opts: MutateOptions = {}): void {
    const before = new Map(this.drawings.map((d) => [d.id, this.toShape(d)]))
    if (!opts.silent) this.history.push(this.drawings)
    this.editCtl.abort()
    for (const d of this.drawings) this.dropDrawing(d.id)
    this.drawings = []
    this.byId.clear()
    this.cancelLive()
    for (const s of shapes) this.insertShape(s)
    this.selection.prune()
    if (opts.silent) this.rebaseHistory(before)
    else {
      this.emitDiff(before)
      this.emitChange()
    }
  }

  /**
   * Reporte un remplacement silencieux dans l'historique, forme par forme : ce que l'hôte a
   * ajouté, retiré ou changé fait foi partout, et une forme qu'il renvoie telle quelle garde
   * ses étapes d'annulation.
   */
  private rebaseHistory(before: ReadonlyMap<string, DrawnShape>): void {
    const incoming = new Map<string, Drawing>()
    for (const d of this.drawings) {
      const prev = before.get(d.id)
      if (!prev || !sameShape(prev, this.toShape(d))) incoming.set(d.id, d)
    }
    this.history.rebase((snap) => {
      const kept = snap
        .filter((past) => this.byId.has(past.id) || !before.has(past.id))
        .map((past) => (incoming.has(past.id) ? structuredClone(incoming.get(past.id)!) : past))
      const known = new Set(kept.map((past) => past.id))
      const added = [...incoming.values()].filter((d) => !before.has(d.id) && !known.has(d.id))
      return [...kept, ...added.map((d) => structuredClone(d))]
    })
  }

  // ── Sélection ──

  /** Mode du sélecteur (marquee rectangle, polygone, lasso) — partagé avec la gomme-sélection. */
  setSelectMode(mode: SelectMode): void {
    this.selection.mode = mode
  }

  /** Outil gomme en mode marquee : source de vérité unique du prédicat, tirée à la demande
   *  (jamais recopiée dans `SelectionManager`, comme `interaction()`/`externalItems()`). */
  private isEraseSelect(): boolean {
    return this.tool === 'erase' && this.eraseMode === 'select'
  }

  /** Sous-mode de la gomme (ponctuelle ou marquee). Le marquee réutilise `selectMode`. */
  setEraseMode(mode: EraseMode): void {
    this.eraseMode = mode
    // Quitter le mode marquee abandonne un tracé de gomme en cours.
    if (mode !== 'select') this.selection.escape()
    this.overlayDirty = true
  }

  /**
   * Branche (ou débranche avec `null`) le registre des objets hôte effaçables
   * (`engine.erasables`). Séparé de `setExternalSelectables` : un objet effaçable par
   * la gomme n'est pas sélectionnable par l'outil sélection. La lib ne les supprime
   * jamais — elle les remonte via `onErase`.
   */
  setErasables(registry: ErasableRegistry | null): void {
    this.erasables = registry
  }

  /** Sélectionne par ids (les formes verrouillées/masquées sont filtrées). */
  select(ids: readonly string[]): void {
    this.selection.set(ids)
  }

  /**
   * Branche (ou débranche avec `null`) le registre des sélectionnables externes
   * (markers, `engine.selectables`). Le core gère TOUT le cycle de vie : prune de
   * la sélection quand le jeu d'éléments change, et routage des clics (consumer)
   * quand l'outil sélection est actif — un intégrateur vanilla n'a rien d'autre
   * à câbler. Les markers restent exclus de toute édition (move/resize/rotation).
   */
  setExternalSelectables(registry: SelectableRegistry | null): void {
    if (registry === this.externalSelectables) return
    this.offSelectables?.()
    if (this.externalSelectables) this.externalSelectables.consumer = null
    this.externalSelectables = registry
    this.offSelectables = registry
      ? registry.onItemsChanged(() => {
          // Le jeu de sélectionnables a changé (données, filtre, OU recompute du clustering
          // au zoom) : purger les disparus PUIS réconcilier les groupes cluster (re-clé sur
          // la pastille courante, ou dissolution en sélection plate si le cluster n'existe plus).
          this.selection.pruneExternal((id) => registry.has(id))
          this.selection.reconcileGroups()
        })
      : null
    this.syncSelectableConsumer()
  }

  /** Pose/retire le consumer du registre — la politique Maj = additif vit ICI. */
  private syncSelectableConsumer(): void {
    if (!this.externalSelectables) return
    this.externalSelectables.consumer =
      this.tool === 'select' ? { pick: (id, modifiers) => this.selection.pickExternal(id, modifiers.shiftKey) } : null
  }

  /** Désélectionne des sélectionnables externes plats (croix d'une ligne de badge). */
  deselectExternal(ids: ReadonlyArray<string | number>): void {
    this.selection.deselectExternal(ids)
  }

  /** Désélectionne un groupe entier (cluster) — croix de sa rangée pliable. */
  deselectSelectionGroup(id: string | number): void {
    this.selection.deselectGroup(id)
  }

  /** Désélectionne UN membre d'un groupe (cluster) — croix d'une ligne enfant. */
  deselectSelectionGroupMember(key: string | number, memberId: string | number): void {
    this.selection.deselectGroupMember(key, memberId)
  }

  /** Groupes (clusters) sélectionnés — pour la rangée pliable des badges. */
  selectionGroups(): { id: string; label: string; memberIds: (string | number)[] }[] {
    return this.selection.groups
  }

  /**
   * Sélection externe plate ventilée par kind (via `info`) : les markers pour la
   * liste partagée, les tracés pour leur propre rangée de badges. Les ids sans
   * info (registre absent) retombent en markers — comportement historique.
   */
  externalSelectionByKind(): { markers: (string | number)[]; paths: (string | number)[] } {
    const markers: (string | number)[] = []
    const paths: (string | number)[] = []
    for (const id of this.selection.markerIds) {
      const info = this.externalSelectables?.info(id)
      if (info?.kind === 'path') paths.push(id)
      else markers.push(id)
    }
    return { markers, paths }
  }

  /**
   * Emprise écran de la sélection, comme élément d'ancrage (cf. `SelectionOverlay.boxEl`).
   * `null` tant que l'overlay n'est pas monté.
   */
  selectionBoxEl(): SVGRectElement | null {
    return this.overlaySel?.boxEl ?? null
  }

  /** Détail des formes sélectionnées (kind par id) — pour les badges de sélection. */
  selectionDetails(): Array<{ id: string; kind: DrawTool }> {
    const out: Array<{ id: string; kind: DrawTool }> = []
    for (const id of this.selection.ids) {
      const d = this.byId.get(id)
      if (d) out.push({ id: d.id, kind: d.kind })
    }
    return out
  }

  /** Formes sélectionnées éditables (jamais verrouillées) — unique point de vérité. */
  private selectedEditable(): Drawing[] {
    return this.drawings.filter((d) => this.selection.has(d.id) && !d.locked)
  }

  getSelection(): string[] {
    return this.selection.ids
  }

  clearSelection(): void {
    this.selection.clear()
  }

  /** Sélectionne toutes les formes visibles non verrouillées (formes uniquement,
   *  jamais les markers : « tout sélectionner » reste un geste d'édition). */
  selectAll(): void {
    this.selection.set(this.drawings.map((d) => d.id))
  }

  /** Supprime les formes sélectionnées (une entrée d'historique). */
  deleteSelected(): void {
    const ids = new Set(this.selectedEditable().map((d) => d.id))
    if (ids.size === 0) return
    // Même cœur que la gomme (`removeOwned`) : abandon d'un geste en cours, drop des
    // meshes/caches, prune de la sélection — une seule copie de cette logique.
    this.history.push(this.drawings)
    const removed = this.removeOwned(ids)
    for (const s of removed) this.onShapeDelete?.(s)
    this.emitChange()
  }

  /**
   * Applique un patch de style aux formes sélectionnées (restyle = rebuild simple,
   * aucune invalidation de hauteur). Une rafale de changements (drag d'un picker)
   * = UNE entrée d'historique (coalescence `interaction.history.coalesceMs`).
   */
  setStyleForSelection(patch: DrawStyle): void {
    const ds = this.selectedEditable()
    if (ds.length === 0) return
    const now = Date.now()
    if (now - this.lastStyle > this.config.interaction.history.coalesceMs) this.history.push(this.drawings)
    this.lastStyle = now
    for (const d of ds) {
      if (patch.color !== undefined) d.color = patch.color
      if (patch.fillColor !== undefined) d.fillColor = patch.fillColor
      if (patch.width !== undefined) d.width = patch.width
      if (patch.fillOpacity !== undefined) d.fillOpacity = patch.fillOpacity
      if (patch.strokeOpacity !== undefined) d.strokeOpacity = patch.strokeOpacity
      if (patch.stroke !== undefined) d.stroke = patch.stroke
      if (patch.radius !== undefined && d.kind === 'rect') d.radius = patch.radius
      // Rebuild coalescé (1×/frame) : le picker natif émet en continu pendant le drag.
      this.pendingEdit.add(d.id)
    }
    for (const d of ds) this.onShapeUpdate?.(this.toShape(d))
    this.emitChange()
  }

  /** Style commun des formes sélectionnées — champ hétérogène = absent ; null si sélection vide. */
  styleOfSelection(): DrawStyle | null {
    const ds = this.drawings.filter((d) => this.selection.has(d.id))
    if (ds.length === 0) return null
    const first = ds[0]!
    const style: DrawStyle = {
      color: first.color,
      fillColor: first.fillColor,
      width: first.width,
      fillOpacity: first.fillOpacity,
      strokeOpacity: strokeOpacityOf(first),
      stroke: first.stroke ?? 'solid',
    }
    for (const d of ds.slice(1)) {
      if (d.color !== style.color) style.color = undefined
      if (d.fillColor !== style.fillColor) style.fillColor = undefined
      if (d.width !== style.width) style.width = undefined
      if (d.fillOpacity !== style.fillOpacity) style.fillOpacity = undefined
      if (strokeOpacityOf(d) !== style.strokeOpacity) style.strokeOpacity = undefined
      if ((d.stroke ?? 'solid') !== style.stroke) style.stroke = undefined
    }
    // Rayon d'angle : pertinent seulement si la sélection contient des rects.
    const rects = ds.filter((d) => d.kind === 'rect')
    if (rects.length > 0) {
      const r0 = rects[0]!.radius ?? 0
      style.radius = rects.every((r) => (r.radius ?? 0) === r0) ? r0 : undefined
    }
    return style
  }

  /** true si la sélection contient au moins une forme de ce type. */
  selectionHas(kind: DrawTool): boolean {
    return this.drawings.some((d) => this.selection.has(d.id) && d.kind === kind)
  }

  /** Duplique les formes sélectionnées (clones décalés de ~12 px, nouvelle sélection). */
  duplicateSelected(): void {
    const ds = this.selectedEditable()
    if (ds.length === 0) return
    this.history.push(this.drawings)
    const clones: Drawing[] = []
    for (const d of ds) {
      const clone = structuredClone(d) as Drawing
      clone.id = this.nextId()
      clone.locked = undefined
      // Décalage bas-droite à l'écran : +est / −nord en mètres locaux.
      const frame = new EnuFrame(this.projection, d.points[0]!, this.heightFor(d))
      const off = this.config.interaction.duplicateOffsetPx * this.mppFor(d)
      clone.points = d.points.map((p) => {
        const l = frame.local(p)
        return frame.toLatLng({ x: l.x + off, z: l.z - off })
      })
      this.drawings.push(clone)
      this.byId.set(clone.id, clone)
      this.rebuildOne(clone, false)
      clones.push(clone)
    }
    this.selection.set(clones.map((c) => c.id))
    for (const c of clones) this.onShapeAdd?.(this.toShape(c))
    this.emitChange()
  }

  /** Déplace la sélection de (dx,dy) px écran — flèches du clavier (Maj = ×10). */
  nudgeSelection(dxPx: number, dyPx: number): void {
    const ds = this.selectedEditable()
    if (ds.length === 0) return
    // Une rafale de nudges = UNE entrée d'historique (coalescence `interaction.history.coalesceMs`).
    const now = Date.now()
    if (now - this.lastNudge > this.config.interaction.history.coalesceMs) this.history.push(this.drawings)
    this.lastNudge = now
    // Le nudge clavier ne passe pas par `EditController` : il pose son propre garde.
    this.captureEditGuard(ds)
    for (const d of ds) {
      const frame = new EnuFrame(this.projection, d.points[0]!, this.heightFor(d))
      const mpp = this.mppFor(d)
      const dx = dxPx * mpp
      const dz = -dyPx * mpp
      d.points = d.points.map((p) => {
        const l = frame.local(p)
        return frame.toLatLng({ x: l.x + dx, z: l.z + dz })
      })
    }
    this.commitEdit(ds)
  }

  /**
   * Échap en cascade, tous outils : geste d'édition → annulé ; marquee → annulé ;
   * sélection → vidée ; tracé en cours → abandonné (PAS commité). Renvoie true si
   * consommé (le caller ne doit alors pas quitter l'outil).
   */
  escape(): boolean {
    if (this.editCtl.active) {
      this.editCtl.cancel()
      return true
    }
    if (this.tool === 'select' || this.isEraseSelect()) return this.selection.escape()
    // Graphique multi-points : Échap abandonne la pose entière, pas seulement ses points —
    // sauf palette ouverte par-dessus : Échap la referme, elle, et la pose est gardée.
    if (this.graphic) {
      if (!this.graphicPaused) this.cancelSymbolGraphic()
      return true
    }
    if (this.live) {
      this.cancelLive()
      return true
    }
    return false
  }

  /** Verrouille/déverrouille des formes (réservé au code hôte — aucune UI n'y touche). */
  setLocked(ids: readonly string[], locked: boolean): void {
    const changed: Drawing[] = []
    for (const id of ids) {
      const d = this.byId.get(id)
      if (d && !!d.locked !== locked) {
        d.locked = locked || undefined
        changed.push(d)
      }
    }
    if (changed.length === 0) return
    this.selection.prune()
    for (const d of changed) this.onShapeUpdate?.(this.toShape(d))
    this.emitChange()
  }

  private eventToScreen(e: PointerEvent): ScreenPt {
    // Au plus 1 mesure de layout par frame, même à 250 Hz de pointermove.
    const r = (this.overlayRect ??= this.overlay.getBoundingClientRect())
    return { x: e.clientX - r.left, y: e.clientY - r.top }
  }

  /** Feedback « forme protégée » : flash du contour + cadenas au centre. */
  private lockedFeedback(d: Drawing): void {
    this.onLockedHit?.(d)
    const c = this.screenContour(d)
    if (!c || !this.overlaySel) return
    const bb = screenBBox(c.pts)
    const center = bb ? { x: (bb.minX + bb.maxX) / 2, y: (bb.minY + bb.maxY) / 2 } : c.pts[0]!
    this.overlaySel.flashLock(c, center, this.config.interaction.lockFlashMs)
  }

  /** Repositionne contours/bbox/marquee/poignées de la sélection (px écran, chaque frame). */
  private syncSelectionOverlay(): void {
    if (!this.overlaySel) return
    const marquee = this.selection.marquee()
    // Feature au repos (aucune forme, aucun contour externe — tracé — sélectionné, aucun
    // marquee) : zéro travail par frame — un dernier sync vide efface l'overlay, puis on dort.
    // Les contours externes comptent ici, sinon une sélection de tracés seuls n'afficherait
    // jamais son pointillé. Garde bon marché (booléen par provider, sans reprojeter).
    if (this.selection.size === 0 && !this.externalSelectables?.hasSelectedContours() && !marquee) {
      if (this.overlayActive) {
        this.overlaySel.sync([], null, null, [])
        this.overlayActive = false
      }
      return
    }
    // Rien n'a bougé (caméra immobile, pas de geste) : l'overlay affiché est valide.
    if (!this.overlayDirty) return
    this.overlayDirty = false
    this.overlayActive = true
    const shapes: SelectableGeometry[] = []
    const all: ScreenPt[] = []
    for (const id of this.selection.ids) {
      const d = this.byId.get(id)
      if (!d) continue
      const c = this.screenContour(d)
      if (!c) continue
      shapes.push({ kind: 'poly', pts: c.pts, closed: c.closed })
      for (const p of c.pts) all.push(p)
    }
    // Contours des tracés sélectionnés : MÊME pointillé que les formes (langage unique).
    // Garde bon marché `hasSelectedContours()` (sans alloc) AVANT `selectedContours()` (qui
    // alloue un tableau) : une FORME sélectionnée sans tracé atteint cette passe à chaque frame
    // de pan. Chaque contour est une polyligne ouverte. Volontairement ABSENT de `all` : la bbox
    // englobante n'englobe que les FORMES — un tracé n'a ni poignée ni redimensionnement (il est
    // lié à sa route), donc pas de rectangle d'emprise autour de lui.
    if (this.externalSelectables?.hasSelectedContours())
      for (const c of this.externalSelectables.selectedContours()) shapes.push(c)
    // Poignées d'édition et bbox : sur les FORMES sélectionnées seulement (un tracé ne s'édite pas ici).
    const handles = this.tool === 'select' && this.selection.size > 0 ? this.editCtl.layout() : []
    this.overlaySel.sync(shapes, all.length > 0 ? screenBBox(all) : null, marquee, handles)
  }

  setDefaults(d: Partial<DrawDefaults>): void {
    this.defaults = { ...this.defaults, ...d }
  }

  /** Visibilité d'un dessin sous le filtre « Couches » — le dessin en cours et les
   *  commits frais (exemptés) restent toujours visibles. */
  private isShown(d: Drawing): boolean {
    return d === this.live || this.filterExempt.has(d.id) || this.isTagVisible(d.tags)
  }

  /**
   * Applique le filtre « Couches » : bascule la visibilité des meshes existants
   * (O(n) toggles, aucun rebuild) et mémorise le prédicat pour les rebuilds/labels.
   * Un changement de sélection réaffirme le filtre → les exemptions de commit tombent.
   */
  setTagVisibility(isVisible: (tags: readonly string[]) => boolean): void {
    this.isTagVisible = isVisible
    this.filterExempt.clear()
    for (const [id, enu] of this.meshes) {
      const d = this.drawingFor(id)
      if (d) enu.visible = this.isShown(d)
    }
    // Une forme sélectionnée que le filtre vient de masquer sort de la sélection.
    this.selection.prune()
  }

  /** Compteurs de tags des dessins commités (registre du panneau « Couches »). */
  tagCounts(): Map<string, number> {
    return countTags(this.drawings, (d) => d.tags)
  }

  /**
   * Suspension (barre espace) : l'interception souris est levée — les événements
   * retombent sur les contrôles caméra — mais tracé/geste en cours restent GELÉS
   * (pas annulés) et reprennent au relâchement de la touche.
   */
  setSuspended(suspended: boolean): void {
    this.suspended = suspended
    this.updateRotateCursor()
  }

  /** Maj enfoncée/relâchée : annonce la rotation (curseur dédié dès l'appui). */
  setRotateHint(on: boolean): void {
    this.rotateHint = on
    this.updateRotateCursor()
  }

  /**
   * Curseur de rotation : pendant un drag de rotation, ou Maj enfoncée en mode
   * sélection **au survol d'une forme** — jamais sur le vide (Maj sert aussi à
   * l'ajout à la sélection : un curseur de rotation partout serait trompeur).
   */
  private updateRotateCursor(): void {
    const rotating =
      this.editCtl.rotating || (this.rotateHint && this.tool === 'select' && !this.suspended && this.hoverShape)
    this.overlay.parentElement?.classList.toggle('m3d-rotating', rotating)
  }

  readonly interceptor: PointerInterceptor = (phase, latLng, e) => {
    if (this.suspended) {
      // Le bouton souris relâché PENDANT la suspension clôture proprement le
      // geste/tracé gelé — sinon la forme suivrait le curseur après reprise.
      if (phase === 'up') {
        if (this.editCtl.active) {
          this.editCtl.end()
          this.updateRotateCursor()
        } else if (this.live && this.mode === 'drag') {
          this.commitLive()
        }
      }
      return false
    }
    if (!this.tool) return false
    if (this.tool === 'select') {
      // Geste d'édition en cours (drag du corps) : il consomme move/up.
      if (this.editCtl.active) {
        if (phase === 'move') this.editCtl.move(latLng, e.shiftKey)
        else if (phase === 'up') this.editCtl.end()
        this.updateRotateCursor()
        this.overlayDirty = true
        return true
      }
      // Curseur « déplacer » au survol d'une forme (throttlé à 1 hit-test/frame).
      if (phase === 'move' && latLng && !this.hoverChecked) {
        this.hoverChecked = true
        const hit = this.hitTest(latLng)
        const hover = !!hit && !hit.locked
        if (hover !== this.hoverShape) {
          this.hoverShape = hover
          this.overlay.parentElement?.classList.toggle('m3d-hover-shape', hover)
          // Maj déjà enfoncée : le curseur de rotation suit l'entrée/sortie de forme.
          this.updateRotateCursor()
        }
      }
      // Double-clic sur une forme : intention d'édition côté hôte (ouvrir une
      // fiche). Notification PURE — l'event n'est pas consommé, la sélection et
      // l'édition sur place suivent leur cours normal.
      if (phase === 'down' && e.detail === 2 && latLng && this.onShapeEdit) {
        const hit = this.hitTest(latLng)
        if (hit) this.onShapeEdit(this.toShape(hit))
      }
      const consumed = this.selection.handle(phase, latLng, e)
      // Le marquee suit le curseur : recalcul de l'overlay seulement quand il y a
      // quelque chose à animer (pas au simple survol).
      if (phase !== 'move' || this.selection.marquee()) this.overlayDirty = true
      return consumed
    }
    // Gomme sélection : réutilise la machine de marquee (rect/poly/lasso), AVANT la
    // garde `!latLng` (le marquee tolère un point hors-globe, comme l'outil select).
    if (this.isEraseSelect()) {
      const consumed = this.selection.handle(phase, latLng, e)
      if (phase !== 'move' || this.selection.marquee()) this.overlayDirty = true
      return consumed
    }
    // Outil `symbol` : seule la pose multi-points capte le clic. Sans graphique armé, il
    // n'y a rien à tracer — le clic tombait sinon dans le tracé au glisser générique et
    // créait une forme `symbol` sans clé de catalogue.
    if (this.tool === 'symbol') {
      if (!this.graphic) return false
      // Palette rouverte pendant la pose : le clic carte qui la referme ne pose pas de point
      // (et ne valide rien par surprise près du dernier ou du premier point).
      if (this.graphicPaused || !latLng) return true
      return this.handleGraphic(this.graphic, phase, latLng, e.detail)
    }
    if (!latLng) return true
    if (this.tool === 'erase') {
      if (phase === 'down') this.eraseAt(latLng)
      return true
    }
    return this.handleDraw(phase, latLng)
  }

  private handleDraw(phase: PointerPhase, p: LatLng): boolean {
    if (!this.tool) return false
    if (this.tool === 'polygon') {
      if (phase === 'down') {
        if (this.live && this.mode === 'click') {
          // Aimant : clic près du 1er sommet (≥3 sommets posés) → ferme le polygone.
          const first = this.live.points[0]!
          if (this.live.points.length >= 4 && (this.snapping || this.nearFirst(first, p))) {
            this.snapping = false
            this.closeCurrent()
            return true
          }
          this.live.points.push(p)
        } else {
          // 2 points au départ (sommet figé + point élastique) → N clics = N sommets.
          this.startLive(p, 'click', [p, { ...p }])
        }
        this.rebuildLive()
      } else if (phase === 'move' && this.live) {
        const first = this.live.points[0]!
        // Colle l'arête d'aperçu au 1er sommet quand on en est proche (fermeture facile).
        this.snapping = this.nearFirst(first, p)
        this.live.points[this.live.points.length - 1] = this.snapping ? { ...first } : p
        this.rebuildLive()
      }
      return true
    }
    if (this.tool === 'freehand') {
      if (phase === 'down') this.startLive(p, 'drag')
      else if (phase === 'move' && this.live) {
        const last = this.live.points[this.live.points.length - 1]!
        // Décimation en px écran (convertie en mètres à la résolution courante).
        const minMeters =
          Math.max(this.config.interaction.freehandMinStepPx, this.live.width * 0.4) * this.mppFor(this.live)
        if (this.projection.groundDistance(last, p) > minMeters) {
          this.live.points.push(p)
          this.rebuildLive()
        }
      } else if (phase === 'up') this.commitLive()
      return true
    }
    if (phase === 'down') this.startLive(p, 'drag', [p, p])
    else if (phase === 'move' && this.live) {
      this.live.points[this.live.points.length - 1] = p
      this.rebuildLive()
    } else if (phase === 'up') this.commitLive()
    return true
  }

  closeCurrent(): void {
    if (this.tool === 'select' || this.isEraseSelect()) {
      this.selection.closeMarquee()
      return
    }
    if (this.graphic) {
      // Entrée sur un bouton de la palette ouverte n'est pas une validation de la pose.
      if (!this.graphicPaused) this.finishSymbolGraphic()
      return
    }
    if (!this.live) return
    if (this.live.kind === 'polygon') {
      this.live.points.pop()
      this.live.closed = this.live.points.length > 2
    }
    this.commitLive()
  }

  private startLive(p: LatLng, mode: 'click' | 'drag', points?: LatLng[]): void {
    if (!this.tool) return
    const base = this.defaultsFor?.(this.tool) ?? this.defaults
    this.live = {
      id: this.nextId(),
      kind: this.tool,
      points: points ?? [p],
      color: base.color,
      fillColor: base.fillColor,
      // Sans réglages par outil, la règle reste une cote fine (2 px) par défaut.
      width: !this.defaultsFor && this.tool === 'measure' ? 2 : base.width,
      fillOpacity: base.fillOpacity,
      strokeOpacity: base.strokeOpacity,
      stroke: base.stroke,
      radius: this.tool === 'rect' ? base.radius : undefined,
      closed: this.tool === 'rect' || this.tool === 'circle',
      tags: ['draw', this.tool],
    }
    this.mode = mode
  }

  private commitLive(): void {
    const d = this.live
    this.live = null
    this.mode = 'idle'
    if (!d) return
    if (d.points.length < 2) {
      this.dropDrawing(d.id)
      return
    }
    // Contrainte évaluée AVANT toute trace : une forme refusée ne doit laisser ni
    // mesh, ni entrée d'historique, ni `onChange` — comme si le geste n'avait pas eu lieu.
    const refused = this.violation(d)
    if (refused) {
      this.dropDrawing(d.id)
      this.onReject?.(refused, this.toShape(d))
      return
    }
    this.history.push(this.drawings)
    this.drawings.push(d)
    this.byId.set(d.id, d)
    if (!this.isTagVisible(d.tags)) this.filterExempt.add(d.id)
    this.rebuildOne(d, false)
    this.onShapeAdd?.(this.toShape(d))
    this.emitChange()
  }

  private cancelLive(): void {
    if (!this.live) return
    this.dropDrawing(this.live.id)
    this.live = null
    this.mode = 'idle'
    // Points perdus (undo, import, changement de collection) : la barre de pose doit
    // repartir de zéro, le graphique restant armé.
    if (this.graphic) this.notifyGraphic()
  }

  /** Annule la dernière action (création, suppression, édition, style). */
  undo(): void {
    const prev = this.history.undo(this.drawings)
    if (prev) this.restore(prev)
  }

  /** Rétablit la dernière action annulée. */
  redo(): void {
    const next = this.history.redo(this.drawings)
    if (next) this.restore(next)
  }

  get canUndo(): boolean {
    return this.history.canUndo
  }

  get canRedo(): boolean {
    return this.history.canRedo
  }

  /**
   * Remplace la collection par un snapshot d'historique et reconstruit tout.
   * Deux invariants survivent à l'historique :
   * - les formes VERROUILLÉES (contrat `locked` : seul le code hôte les change —
   *   un Ctrl+Z ne doit ni les supprimer ni les déverrouiller) ;
   * - les exemptions de filtre (une forme dessinée sous filtre actif reste
   *   visible — sinon un undo la ferait disparaître de l'écran en silence).
   */
  private restore(state: Drawing[]): void {
    this.cancelLive()
    this.editCtl.abort()
    // Snapshot AVANT mutation : un undo qui défait une création doit émettre la
    // suppression correspondante, sinon l'app hôte garde en base une forme qui
    // n'est plus sur la carte (l'ancienne carte Google n'avait pas d'undo — cette
    // capacité est propre à map3d, et son incohérence le serait aussi).
    const before = new Map(this.drawings.map((d) => [d.id, this.toShape(d)]))
    const lockedById = new Map(this.drawings.filter((d) => d.locked).map((d) => [d.id, d]))
    const exempt = new Set(this.filterExempt)
    for (const d of this.drawings) {
      if (!lockedById.has(d.id)) this.dropDrawing(d.id)
    }
    const next: Drawing[] = []
    for (const d of state) {
      const cur = lockedById.get(d.id)
      if (cur) {
        // L'instance courante (verrouillée) fait foi — son mesh est conservé.
        next.push(cur)
        lockedById.delete(d.id)
      } else {
        next.push(d)
      }
    }
    // Formes verrouillées absentes du snapshot (créées/verrouillées depuis) : conservées.
    next.push(...lockedById.values())
    this.drawings = next
    this.byId.clear()
    for (const d of next) {
      this.byId.set(d.id, d)
      if (exempt.has(d.id)) this.filterExempt.add(d.id)
    }
    for (const d of next) {
      if (!this.meshes.has(d.id)) this.rebuildOne(d, false)
    }
    this.selection.prune()
    this.emitDiff(before)
    this.emitChange()
  }

  /** Events granulaires déduits d'un remplacement en masse (undo/redo). */
  private emitDiff(before: ReadonlyMap<string, DrawnShape>): void {
    if (!this.onShapeAdd && !this.onShapeUpdate && !this.onShapeDelete) return
    for (const d of this.drawings) {
      const prev = before.get(d.id)
      const now = this.toShape(d)
      if (!prev) this.onShapeAdd?.(now)
      else if (!sameShape(prev, now)) this.onShapeUpdate?.(now)
    }
    for (const [id, s] of before) {
      if (!this.byId.has(id)) this.onShapeDelete?.(s)
    }
  }

  /**
   * « Tout effacer » — la gomme sans geste : MÊME périmètre que ses deux modes, à ceci
   * près qu'aucun sélecteur ne restreint la portée.
   *
   * Efface donc aussi les objets HÔTE (`onErase`), respecte `config.erase.targets`, et
   * épargne comme eux les formes verrouillées et celles que le filtre « Couches » masque
   * (pas de perte silencieuse). Deux commandes voisines aux périmètres différents étaient
   * incompréhensibles à l'usage : après avoir « tout effacé », la gomme restait allumée
   * sur ce qu'elle seule pouvait atteindre.
   *
   * Le tracé EN COURS est annulé au passage — il n'appartient à aucune des deux listes,
   * mais laisser une forme à moitié tracée après un « tout effacer » n'aurait aucun sens.
   */
  clear(): void {
    const targets = this.config.erase.targets
    const ownedIds = new Set<string>()
    for (const d of this.drawings) if (this.isEraseTarget(d, targets)) ownedIds.add(d.id)
    this.cancelLive()
    this.commitErase(ownedIds, this.hostErasablesAll())
  }

  /**
   * Contour écran d'un dessin — sa géométrie **réelle** (rect → 4 coins, cercle →
   * 48 pts), pas ses points de contrôle — projeté à SA hauteur de drapage :
   * comparé à une autre hauteur, la parallaxe fausserait les tolérances en px.
   */
  private screenContour(d: Drawing): { pts: ScreenPt[]; closed: boolean } | null {
    // Symbole = marker DOM, sans contour géométrique : il est donc aussi hors du
    // marquee/lasso des formes (c'est la sélection de MARKERS qui le prend en charge).
    if (d.kind === 'symbol') return null
    if (d.points.length < 1 || !this.projection.isReady()) return null
    const h = this.heightFor(d)
    const frame = new EnuFrame(this.projection, d.points[0]!, h)
    const { points, closed } = this.localGeometry(d, frame)
    const pts: ScreenPt[] = []
    for (const lp of points) {
      const s = this.toScreen(frame.toLatLng(lp), h)
      if (s) pts.push(s)
    }
    return pts.length > 0 ? { pts, closed } : null
  }

  /**
   * Forme la plus haute sous le point, en cohérence avec l'AFFICHAGE (`isShown` :
   * exemptions de filtre incluses). Deux passes : d'abord les CONTOURS de toutes
   * les formes (les traits sont rendus au-dessus des remplissages — cliquer le
   * trait d'une ligne posée sous un rect rempli doit toucher la ligne), puis les
   * intérieurs remplis. Pré-rejet bon marché par rayon englobant avant de
   * construire le contour complet (le survol appelle ceci à chaque frame).
   */
  hitTest(p: LatLng, tolPx = this.config.interaction.shapeHitTolerancePx): Drawing | null {
    type Candidate = { d: Drawing; sp: ScreenPt; pts: ScreenPt[]; closed: boolean }
    const candidates: Candidate[] = []
    for (let i = this.drawings.length - 1; i >= 0; i--) {
      const d = this.drawings[i]!
      if (!this.isShown(d)) continue
      // Un symbole est un marker DOM : c'est lui qui reçoit les clics (et le
      // repositionnement). Le laisser dans le hit-test géométrique le rendrait
      // sélectionnable comme une forme, avec des poignées qu'il n'a pas.
      if (d.kind === 'symbol') continue
      const h = this.heightFor(d)
      const sp = this.toScreen(p, h)
      if (!sp) continue
      // Pré-rejet : curseur plus loin de l'ancre que le rayon englobant (en px).
      const radius = this.boundRadius.get(d.id)
      if (radius !== undefined) {
        const anchor = this.toScreen(d.points[0]!, h)
        if (anchor && Math.hypot(sp.x - anchor.x, sp.y - anchor.y) > radius / this.mppFor(d) + tolPx) continue
      }
      const contour = this.screenContour(d)
      if (!contour) continue
      candidates.push({ d, sp, pts: contour.pts, closed: contour.closed })
    }
    for (const c of candidates) {
      if (c.pts.length === 1) {
        if (Math.hypot(c.sp.x - c.pts[0]!.x, c.sp.y - c.pts[0]!.y) < tolPx) return c.d
        continue
      }
      const segs = c.closed ? c.pts.length : c.pts.length - 1
      for (let k = 0; k < segs; k++) {
        const a = c.pts[k]!
        const b = c.pts[(k + 1) % c.pts.length]!
        if (segDistPx(c.sp.x, c.sp.y, a.x, a.y, b.x, b.y) < tolPx) return c.d
      }
    }
    for (const c of candidates) {
      if (c.closed && c.d.fillOpacity > 0 && c.pts.length >= 3 && pointInPolygon(c.sp, c.pts)) return c.d
    }
    return null
  }

  // ── Gomme (outil `erase`) : ponctuelle et sélection convergent ici ──

  /**
   * Clé de `config.erase.targets` d'un dessin POSSÉDÉ — les trois catégories, `symbol`
   * comprise. Elle était laissée à ses appelants, dont deux devaient y penser à la main.
   * Type restreint volontairement : `EraseTarget` couvre aussi les catégories HÔTE, qu'un
   * dessin ne peut jamais prendre.
   */
  private ownedTarget(d: Drawing): 'drawing' | 'measure' | 'symbol' {
    // `d.symbol` et non `kind === 'symbol'` : un graphique multi-points est une ligne
    // ou un polygone, mais l'utilisateur l'a posé comme un symbole.
    if (d.symbol) return 'symbol'
    return d.kind === 'measure' ? 'measure' : 'drawing'
  }

  /**
   * Ce dessin est-il une cible d'effacement ? Verrou, filtre « Couches » et
   * `config.erase.targets` — dans cet ordre.
   *
   * Le prédicat des TROIS commandes (gomme ponctuelle, gomme sélection, « Tout effacer »),
   * écrit une fois : il l'était trois fois, et `canErase` promettait déjà « le prédicat
   * MÊME des deux modes » — promesse tenue par recopie, donc jusqu'au premier ajustement
   * de `HostLayerKind` (que `config.selection` doit rejoindre).
   *
   * Ne projette AUCUNE géométrie : la question est « cette forme est-elle atteignable »,
   * pas « est-elle sous le curseur ».
   */
  private isEraseTarget(d: Drawing, targets: MapConfig['erase']['targets']): boolean {
    return !d.locked && this.isShown(d) && targets[this.ownedTarget(d)]
  }

  /**
   * Y a-t-il une cible ATTEIGNABLE à l'écran ? Prédicat COMMUN aux trois commandes
   * d'effacement — gomme ponctuelle, gomme sélection et « Tout effacer » — puisqu'elles
   * partagent le même périmètre : mêmes filtres (verrou, filtre « Couches »,
   * `config.erase.targets`), objets hôte compris. C'est ce que la barre consulte pour
   * retirer la gomme quand elle n'a rien à mordre (`config.toolbar.autoHide.erase`).
   *
   * Aucune géométrie n'est projetée, à la différence des modes eux-mêmes : la question
   * est « existe-t-il une cible », pas « laquelle est sous le curseur ».
   */
  get canErase(): boolean {
    const targets = this.config.erase.targets
    for (const d of this.drawings) if (this.isEraseTarget(d, targets)) return true
    return this.erasables?.hasAny(targets) ?? false
  }

  /**
   * Retire des formes POSSÉDÉES (dessins, mesures, symboles) par ids et renvoie leurs
   * `DrawnShape`. Ne pousse PAS l'historique ni n'émet — l'appelant orchestre (UNE
   * entrée d'historique par passe, émission groupée). Motif de `deleteSelected`.
   */
  private removeOwned(ids: Set<string>): DrawnShape[] {
    if (ids.size === 0) return []
    if (this.editCtl.active) this.editCtl.abort()
    const removed = this.drawings.filter((d) => ids.has(d.id)).map((d) => this.toShape(d))
    for (const id of ids) {
      this.dropDrawing(id)
      this.byId.delete(id)
    }
    this.drawings = this.drawings.filter((d) => !ids.has(d.id))
    this.selection.prune()
    return removed
  }

  /**
   * Point de convergence des DEUX modes de gomme (ponctuelle et sélection) : garantit
   * l'ISO. Pousse UNE entrée d'historique si des objets possédés changent, les retire,
   * coalesce `onChange`, émet `onShapeDelete` par forme (iso CRUD) puis le bilan groupé
   * `onErase` (objets lib retirés + ids hôte à retirer par l'app).
   */
  private commitErase(ownedIds: Set<string>, host: readonly ErasableItem[]): void {
    if (ownedIds.size === 0 && host.length === 0) return
    if (ownedIds.size > 0) this.history.push(this.drawings)
    const removed = this.removeOwned(ownedIds)
    for (const s of removed) this.onShapeDelete?.(s)
    if (removed.length > 0) this.emitChange()
    const { paths, hostShapes } = this.splitHostIds(host)
    this.onErase?.({ shapes: removed, paths, hostShapes })
  }

  /** Projette un anneau hôte à sa hauteur d'ancre (scratch réutilisé — zéro alloc de tableau).
   *  `height` évite un 2ᵉ raycast d'ancre quand l'appelant l'a déjà résolue (gomme ponctuelle). */
  private projectRing(ring: readonly LatLng[], height?: number): ScreenPt[] {
    const buf = this.eraseRingBuf
    buf.length = 0
    if (ring.length === 0 || !this.lastCamera) return buf
    const h = height ?? this.projection.resolveAnchorHeight(ring[0]!) ?? this.projection.surfaceFallbackHeight
    for (const p of ring) {
      const s = this.toScreen(p, h)
      if (s) buf.push(s)
    }
    return buf
  }

  /** TOUS les objets hôte effaçables autorisés — la portée de « Tout effacer ». Aucune
   *  projection : sans sélecteur, la géométrie n'entre pas dans la question. */
  private hostErasablesAll(): ErasableItem[] {
    const reg = this.erasables
    if (!reg) return []
    const targets = this.config.erase.targets
    return reg.all().filter((it) => targets[it.kind])
  }

  /** Objets hôte effaçables (filtrés par `config.erase.targets`) touchés par le sélecteur. */
  private hostErasablesUnder(selector: ScreenPt[]): ErasableItem[] {
    const reg = this.erasables
    if (!reg || !this.projection.isReady()) return []
    const targets = this.config.erase.targets
    const out: ErasableItem[] = []
    for (const it of reg.all()) {
      if (!targets[it.kind]) continue
      const pts = this.projectRing(it.ring)
      if (pts.length > 0 && shapeTouchesSelector(pts, it.closed, selector)) out.push(it)
    }
    return out
  }

  /** Objet hôte effaçable sous le curseur (gomme ponctuelle), ou null. */
  private hostErasableAt(p: LatLng): ErasableItem | null {
    const reg = this.erasables
    if (!reg || !this.projection.isReady() || !this.lastCamera) return null
    const targets = this.config.erase.targets
    const tolPx = this.config.interaction.shapeHitTolerancePx
    for (const it of reg.all()) {
      if (!targets[it.kind] || it.ring.length === 0) continue
      const h = this.projection.resolveAnchorHeight(it.ring[0]!) ?? this.projection.surfaceFallbackHeight
      const sp = this.toScreen(p, h)
      if (!sp) continue
      const pts = this.projectRing(it.ring, h) // `h` réutilisée : pas de 2ᵉ raycast d'ancre
      if (contourHitsPoint(sp, pts, it.closed, tolPx)) return it
    }
    return null
  }

  /** Sépare les ids hôte par catégorie pour le payload `onErase`. */
  private splitHostIds(items: readonly ErasableItem[]): {
    paths: Array<string | number>
    hostShapes: Array<string | number>
  } {
    const paths: Array<string | number> = []
    const hostShapes: Array<string | number> = []
    for (const it of items) (it.kind === 'path' ? paths : hostShapes).push(it.id)
    return { paths, hostShapes }
  }

  /**
   * Gomme sélection : efface tout ce que le marquee touche SAUF les markers (jamais
   * consultés). Collecte (lecture pure) → 1 entrée d'historique → suppression → émission.
   */
  private eraseMarquee(selector: ScreenPt[]): void {
    const targets = this.config.erase.targets
    const ownedIds = new Set<string>()
    for (const d of this.drawings) {
      if (!this.isEraseTarget(d, targets)) continue
      if (d.kind === 'symbol') {
        // Symbole = marker DOM (contour null) : testé sur son point projeté.
        if (!d.points[0]) continue
        const sp = this.toScreen(d.points[0], this.heightFor(d))
        if (sp && pointInPolygon(sp, selector)) ownedIds.add(d.id)
        continue
      }
      const c = this.screenContour(d)
      if (c && shapeTouchesSelector(c.pts, c.closed, selector)) ownedIds.add(d.id)
    }
    this.commitErase(ownedIds, this.hostErasablesUnder(selector))
  }

  /**
   * Efface un symbole par id (clic DOM sur son marker, gomme ponctuelle). Passe par le
   * même collecteur que le marquee → `onErase` est émis dans les DEUX chemins (ISO).
   */
  eraseSymbol(id: string): void {
    const d = this.byId.get(id)
    if (!d || d.kind !== 'symbol') return
    if (!this.config.erase.targets.symbol) return
    if (d.locked) {
      this.lockedFeedback(d)
      return
    }
    this.commitErase(new Set([id]), [])
  }

  /** Gomme ponctuelle : le dessin sous le clic, sinon un objet hôte effaçable (ISO du marquee). */
  private eraseAt(p: LatLng): void {
    const d = this.hitTest(p) // exclut déjà les symboles (marker DOM, chemin `eraseSymbol`)
    if (d) {
      if (!this.config.erase.targets[this.ownedTarget(d)]) return
      if (d.locked) {
        this.lockedFeedback(d)
        return
      }
      this.commitErase(new Set([d.id]), [])
      return
    }
    const host = this.hostErasableAt(p)
    if (host) this.commitErase(new Set(), [host])
  }

  // ── Rendu (drapé ENU) ──

  private localGeometry(d: Drawing, frame: EnuFrame): { points: Pt[]; closed: boolean } {
    if (d.kind === 'rect' && d.points.length >= 2) {
      // 4 coins stockés (rect édité/tourné) tels quels ; sinon 2 points diagonaux
      // (tracé initial, anciens GeoJSON) → 4 coins axis-aligned (rétro-compatible).
      let corners: Pt[]
      if (d.points.length >= 4) {
        corners = d.points.slice(0, 4).map((p) => frame.local(p))
      } else {
        corners = diagonalToCorners(frame.local(d.points[0]!), frame.local(d.points[d.points.length - 1]!))
      }
      const pct = clamp(d.radius ?? 0, 0, 50)
      if (pct > 0) {
        const w = Math.hypot(corners[1]!.x - corners[0]!.x, corners[1]!.z - corners[0]!.z)
        const h = Math.hypot(corners[3]!.x - corners[0]!.x, corners[3]!.z - corners[0]!.z)
        const r = (pct / 100) * Math.min(w, h)
        if (r > 1e-6) return { points: filletPolygon(corners, r), closed: true }
      }
      return { points: corners, closed: true }
    }
    if (d.kind === 'circle' && d.points.length >= 2) {
      const c = frame.local(d.points[0]!)
      const e = frame.local(d.points[d.points.length - 1]!)
      const r = Math.hypot(e.x - c.x, e.z - c.z)
      return { points: circlePoints(c, r, this.config.performance.circleSegments), closed: true }
    }
    return { points: d.points.map((p) => frame.local(p)), closed: d.closed }
  }

  /** Dessin (commité ou en cours) portant cet id — lookup O(1). */
  private drawingFor(id: string): Drawing | null {
    return this.byId.get(id) ?? (this.live?.id === id ? this.live : null)
  }

  /**
   * Hauteur de drapage du dessin : mémoïsée quand elle est **résolue** (raycast ayant
   * touché une tuile, ou plan 2D), puis raffinée par la fenêtre resettle. Non résolue
   * (`null`) → repli renvoyé SANS mémoïsation définitive, retenté via la fenêtre.
   */
  private heightFor(d: Drawing): number {
    const cached = this.heights.get(d.id)
    if (cached !== undefined && cached !== null) return cached
    if (cached === undefined) {
      const h = this.projection.resolveAnchorHeight(d.points[0]!)
      this.heights.set(d.id, h)
      // Tuiles fines de la zone en cours de streaming : re-échantillonnage à suivre.
      this.resettle.open()
      if (h !== null) return h
    }
    return this.projection.surfaceFallbackHeight
  }

  /** Résolution courante (m/px) à l'ancre du dessin — 1 tant que la caméra est inconnue. */
  private mppFor(d: Drawing): number {
    if (!this.lastCamera || d.points.length < 1) return 1
    return this.projection.metersPerPixel(d.points[0]!, this.lastCamera, this.viewH, this.heightFor(d))
  }

  /**
   * (Re)pose le `renderOrder` de toutes les formes SANS reconstruire la géométrie : rang
   * stable par ordre de création (`i`), remplissage sous son propre trait (`userData.ro`
   * 0 vs 1), et une forme sélectionnée bondit devant les autres (`DRAW_SELECTED_LIFT`).
   * Résout l'empilement « arbitraire » entre formes qui se chevauchent ET aligne la
   * profondeur d'une forme sur son contour de sélection. Cheap (pose de nombres) — appelé
   * aux mutations (flush), au changement de sélection et à la bascule drapage.
   */
  private restack(): void {
    this.stackDirty = false
    for (let i = 0; i < this.drawings.length; i++) {
      const d = this.drawings[i]!
      const g = this.meshes.get(d.id)
      if (!g) continue
      const base = this.renderOrder + (this.selection.has(d.id) ? DRAW_SELECTED_LIFT : 0) + i * 2
      for (const child of g.children) {
        child.renderOrder = base + (typeof child.userData.ro === 'number' ? child.userData.ro : 0)
      }
    }
  }

  /** Une géométrie neuve porte l'ordre de base : son rang et son bond de sélection sont à reposer. */
  private stackDirty = false

  private rebuildOne(d: Drawing, preview: boolean): void {
    this.removeMeshes(d.id)
    // La forme en cours de tracé n'est pas dans la pile : rien à réordonner pour elle.
    if (!preview) this.stackDirty = true
    const height = this.heightFor(d)
    if (!this.projection.isReady() || d.points.length < 1) return
    const frame = new EnuFrame(this.projection, d.points[0]!, height)
    const { points, closed } = this.localGeometry(d, frame)
    // Rayon englobant local (m depuis l'ancre) — pré-rejet du hit-test de survol.
    let maxR = 0
    for (const pt of points) {
      const r = pt.x * pt.x + pt.z * pt.z
      if (r > maxR) maxR = r
    }
    this.boundRadius.set(d.id, Math.sqrt(maxR))
    // Épaisseur de trait : px écran → mètres monde à la résolution courante.
    const mpp = this.mppFor(d)
    // width 0 = pas de bordure — sauf la flèche dont la tête a besoin d'une base.
    const effWidth = d.kind === 'arrow' ? Math.max(d.width, 1) : d.width
    const widthMeters = effWidth * mpp
    this.builtMpp.set(d.id, mpp)

    const enu = frame.group()

    // Un symbole n'a PAS de géométrie WebGL : il est rendu en marker DOM par la
    // couche React (toujours face à l'écran, donc lisible à toute inclinaison, et
    // de taille constante). Seule sa position vit ici, avec l'historique et le GeoJSON.
    if (d.kind === 'symbol') {
      this.group.add(enu)
      this.meshes.set(d.id, enu)
      return
    }

    if (closed && points.length > 2 && d.fillOpacity > 0) {
      const fg = fillGeo(points)
      if (fg) {
        const m = new THREE.Mesh(
          fg,
          fillMaterial(d.fillColor ?? d.color, this.flatDepthTest, d.fillOpacity * (preview ? 0.6 : 1)),
        )
        m.userData.ro = 0
        m.renderOrder = this.renderOrder
        enu.add(m)
      }
    }
    const strokeOpacity = preview ? 0.6 : strokeOpacityOf(d)
    if (effWidth > 0) {
      let rg: THREE.BufferGeometry | null
      if (d.kind === 'measure') {
        // Cote d'architecte ⊢––⊣ : trait fin pointillé + butées perpendiculaires.
        rg = dashedRibbon(points, widthMeters, 8 * mpp, 6 * mpp, false)
        const tg = strokePolylines(endTicks(points, 10 * mpp), widthMeters)
        if (tg) {
          const m = new THREE.Mesh(tg, strokeMaterial(d.color, this.flatDepthTest, strokeOpacity))
          m.userData.ro = 1
          m.renderOrder = this.renderOrder + 1
          enu.add(m)
        }
      } else if (d.stroke === 'dashed') {
        rg = dashedRibbon(points, widthMeters, 10 * mpp, 7 * mpp, closed)
      } else if (d.stroke === 'dotted') {
        rg = dashedRibbon(points, widthMeters, widthMeters, Math.max(widthMeters * 1.6, 3 * mpp), closed)
      } else {
        rg = ribbon(points, widthMeters, closed)
      }
      if (rg) {
        const m = new THREE.Mesh(rg, strokeMaterial(d.color, this.flatDepthTest, strokeOpacity))
        m.userData.ro = 1
        m.renderOrder = this.renderOrder + 1
        enu.add(m)
      }
    }
    if (d.kind === 'arrow') {
      const ah = arrowHead(points, widthMeters)
      if (ah) {
        const m = new THREE.Mesh(ah, strokeMaterial(d.color, this.flatDepthTest, strokeOpacity))
        m.userData.ro = 1
        m.renderOrder = this.renderOrder + 1
        enu.add(m)
      }
    }
    // Filtre « Couches » : un dessin commité masqué le reste après rebuild (LOD/zoom).
    enu.visible = this.isShown(d)
    this.group.add(enu)
    this.meshes.set(d.id, enu)
    if (d.kind === 'measure') this.ensureLabel(d)
    // Étiquette d'un graphique multi-points : posée une fois validé, pas pendant le tracé.
    else if (d.symbol && !preview) this.ensureGraphicLabel(d)
  }

  private rebuildLive(): void {
    if (this.live) this.rebuildOne(this.live, true)
  }

  /** Retire meshes + label d'un dessin (rebuildable : les mémos hauteur/mpp survivent). */
  private removeMeshes(id: string): void {
    const g = this.meshes.get(id)
    if (g) {
      disposeObject3D(g)
      this.group.remove(g)
      this.meshes.delete(id)
    }
    const label = this.labels.get(id)
    if (label) {
      label.remove()
      this.labels.delete(id)
      this.labelPos.delete(label)
    }
  }

  /** Oublie complètement un dessin supprimé : meshes, label ET mémos hauteur/mpp. */
  private dropDrawing(id: string): void {
    this.removeMeshes(id)
    this.heights.delete(id)
    this.builtMpp.delete(id)
    this.boundRadius.delete(id)
    this.filterExempt.delete(id)
  }

  private ensureLabel(d: Drawing): void {
    let label = this.labels.get(d.id)
    if (!label) {
      label = document.createElement('div')
      label.className = 'm3d-measure-label'
      this.overlay.appendChild(label)
      this.labels.set(d.id, label)
    }
    label.textContent = this.formatDistance(this.measureLength(d.points))
  }

  /**
   * Étiquette d'un graphique multi-points : nom du catalogue, et en dessous le nom propre
   * de la forme (`title`, le commentaire saisi à la pose). Pastille à la couleur du trait,
   * pour la relier à SA forme quand plusieurs se croisent.
   */
  private ensureGraphicLabel(d: Drawing): void {
    let label = this.labels.get(d.id)
    if (!label) {
      label = document.createElement('div')
      label.className = 'm3d-symgraphic-label'
      this.overlay.appendChild(label)
      this.labels.set(d.id, label)
    }
    const name = this.symbolLabel(d.symbol!.key)
    label.textContent = d.title ? `${name}\n${d.title}` : name
    label.style.setProperty('--m3d-symgraphic-color', d.color)
  }

  /**
   * Point d'ancrage écran d'une étiquette : le barycentre pour une surface (le centre
   * de la zone), le milieu du tracé pour une ligne, le sommet médian pour la règle
   * (comportement historique). Écrit dans `anchorScratch` — appelé par frame.
   */
  private labelAnchor(d: Drawing): LatLng {
    const pts = d.points
    const n = pts.length
    if (!d.symbol) return pts[Math.floor(n / 2)]!
    const out = this.anchorScratch
    if (d.closed) {
      let lat = 0
      let lng = 0
      for (const p of pts) {
        lat += p.lat
        lng += p.lng
      }
      out.lat = lat / n
      out.lng = lng / n
      return out
    }
    if (n % 2 === 1) return pts[(n - 1) / 2]!
    const a = pts[n / 2 - 1]!
    const b = pts[n / 2]!
    out.lat = (a.lat + b.lat) / 2
    out.lng = (a.lng + b.lng) / 2
    return out
  }

  /**
   * Formatage du label de distance de la règle — injectable (traduction) : la
   * couche React le remplace par les gabarits `labels.measure` du provider.
   */
  formatDistance: (meters: number) => string = makeDistanceFormatter(defaultLabels.measure)

  private measureLength(points: LatLng[]): number {
    let total = 0
    for (let i = 0; i < points.length - 1; i++) total += this.projection.groundDistance(points[i]!, points[i + 1]!)
    return total
  }

  update(ctx: FrameContext): void {
    this.lastCamera = ctx.camera
    this.viewH = ctx.size.height
    this.hoverChecked = false
    this.overlayRect = null
    this.flushEmit()
    // Recalage LOD en cours, ou forme en cours d'édition à reconstruire : dans les deux
    // cas la géométrie va changer cette frame ou les suivantes.
    if (this.resettle.active || this.pendingEdit.size > 0) ctx.invalidate()
    // Rebuild coalescé des formes en cours d'édition (1×/frame max).
    if (this.pendingEdit.size > 0) {
      for (const id of this.pendingEdit) {
        const d = this.drawingFor(id)
        if (d) this.rebuildOne(d, false)
      }
      this.pendingEdit.clear()
      this.overlayDirty = true
    }
    let heightsChanged = false
    // Bascule 2D/3D : la surface de référence change → hauteurs re-résolues.
    if (this.heightEpoch !== this.projection.heightEpoch) {
      this.heightEpoch = this.projection.heightEpoch
      this.heights.clear()
      this.resettle.open()
      this.stableRuns = 0
      heightsChanged = true
    }
    // `note` sert aussi de garde « caméra immobile » : bande d'épaisseur et bases
    // sont sautées intégralement au repos.
    const camMoved = this.resettle.note(ctx.cameraState)
    if (camMoved) this.stableRuns = 0

    // Suit le raffinement des tuiles (LOD) par petits lots amortis.
    const ids = this.resettle.batch(this.meshes.size)
    if (ids.length > 0) {
      // `mapKeysAt` : un seul passage sur le `Map`, sans matérialiser tout son trousseau
      // (`[...this.meshes.keys()]` allouait un tableau de la taille de TOUTES les formes
      // chaque frame de la fenêtre, pour n'en indexer que `batch`, 4 par défaut).
      const keys = mapKeysAt(this.meshes, ids, this.resettleKeysBuf, this.resettleIndexPos)
      for (let pos = 0; pos < ids.length; pos++) {
        const id = keys[pos]!
        const d = this.drawingFor(id)
        if (!d || d.points.length < 1) continue
        const h = this.projection.resolveAnchorHeight(d.points[0]!)
        if (h === null) continue
        const prev = this.heights.get(id)
        if (prev == null || Math.abs(h - prev) > HEIGHT_EPSILON) {
          this.heights.set(id, h)
          heightsChanged = true
          this.stableRuns = 0
        } else {
          this.stableRuns++
        }
      }
    }
    // Cycle complet stable → fenêtre fermée tôt.
    if (this.meshes.size > 0 && this.stableRuns >= this.meshes.size) {
      this.resettle.close()
      this.stableRuns = 0
    }
    // Ancres jamais résolues : retentative à basse cadence, ciblée sur elles seules.
    if (++this.retryTick % this.config.performance.resettle.retryFrames === 0) {
      for (const [id, h] of this.heights) {
        if (h !== null) continue
        const d = this.drawingFor(id)
        if (!d || d.points.length < 1) continue
        const nh = this.projection.resolveAnchorHeight(d.points[0]!)
        if (nh !== null) {
          this.heights.set(id, nh)
          heightsChanged = true
        }
      }
    }

    // Caméra/hauteurs ont bougé → les positions écran de l'overlay sont périmées.
    if (camMoved || heightsChanged) this.overlayDirty = true
    // Épaisseur px écran : le ratio ne peut changer que si caméra/hauteurs ont bougé.
    if (camMoved || heightsChanged) {
      const mppBand = this.config.performance.resettle.mppBand
      let toRebuild: Drawing[] | null = null
      for (const [id] of this.meshes) {
        const d = this.drawingFor(id)
        const built = this.builtMpp.get(id)
        if (!d || built === undefined) continue
        const ratio = this.mppFor(d) / built
        if (ratio > mppBand || ratio < 1 / mppBand) (toRebuild ??= []).push(d)
      }
      if (toRebuild) for (const d of toRebuild) this.rebuildOne(d, d === this.live)
    }
    // Bases ENU : recalées au rebase du tileset ou au changement de hauteur seulement
    // (un rebuild arrive déjà avec sa base fraîche) — jamais par frame au repos.
    const gEpoch = this.projection.groupEpoch()
    if (gEpoch !== this.groupEpochSeen || heightsChanged) {
      this.groupEpochSeen = gEpoch
      this.refreshBases()
    }
    if (this.stackDirty) this.restack()
  }

  /**
   * Recale la base ENU (matrice figée) de chaque forme depuis son ancre. Le tileset
   * **rebase son origine** quand la caméra s'éloigne (`group.matrixWorld` change,
   * cf. Projection) : sans ce recalage, la géométrie drapée resterait dans l'ancien
   * repère monde et **dériverait** sous la carte au pan (2D comme 3D). La géométrie
   * locale 2D est invariante au rebase (transformée rigide) — seule la base doit
   * suivre. Appelé au rebase et au changement de hauteur, pas par frame.
   */
  private refreshBases(): void {
    if (!this.projection.isReady()) return
    for (const [id, enu] of this.meshes) {
      const d = this.drawingFor(id)
      if (!d || d.points.length < 1) continue
      this.projection.enuBasisFor(d.points[0]!, enu.matrix, this.heightFor(d))
      enu.matrixWorldNeedsUpdate = true
    }
  }

  /** Projette un lat/lng (à `height` m) en pixels écran (null si derrière la caméra / non prêt). */
  private toScreen(p: LatLng, height = 0): { x: number; y: number } | null {
    if (!this.lastCamera) return null
    const w = this.projection.latLngToWorld(p, this.camScratch, height)
    const s = this.projection.worldToScreen(w, this.lastCamera, this.screen)
    return s.z <= 1 ? { x: s.sx, y: s.sy } : null
  }

  /** Curseur proche du 1er sommet à l'écran (≥3 sommets posés) → aimant de fermeture. */
  private nearFirst(first: LatLng, cur: LatLng): boolean {
    if (!this.live || this.live.points.length < 4) return false
    return this.nearScreen(first, cur)
  }

  /** Deux points du tracé vivant à moins de `closeSnapPx` l'un de l'autre à l'écran. */
  private nearScreen(first: LatLng, cur: LatLng): boolean {
    if (!this.live) return false
    const h = this.heightFor(this.live)
    const a = this.toScreen(first, h)
    const b = this.toScreen(cur, h)
    return !!(a && b && Math.hypot(a.x - b.x, a.y - b.y) < this.config.interaction.closeSnapPx)
  }

  project(ctx: FrameContext): void {
    this.lastCamera = ctx.camera
    for (const [id, label] of this.labels) {
      let pos = this.labelPos.get(label)
      if (!pos) {
        pos = { sx: NaN, sy: NaN, shown: true }
        this.labelPos.set(label, pos)
      }
      const d = this.drawingFor(id)
      if (!d || d.points.length < 2) {
        if (pos.shown) {
          label.style.display = 'none'
          pos.shown = false
        }
        continue
      }
      const mid = this.labelAnchor(d)
      // camScratch réutilisé : pas d'allocation Vector3 par label et par frame
      // (`toScreen`, l'autre utilisateur du scratch, n'est jamais appelé ici).
      const world = this.projection.latLngToWorld(mid, this.camScratch, this.heightFor(d))
      const visible = this.projection.isAboveHorizon(world, ctx.camera.position)
      const s = this.projection.worldToScreen(world, ctx.camera, this.screen)
      const show = visible && s.z <= 1 && this.isShown(d)
      if (pos.shown !== show) {
        label.style.display = show ? 'block' : 'none'
        pos.shown = show
      }
      if (!show || (pos.sx === s.sx && pos.sy === s.sy)) continue
      pos.sx = s.sx
      pos.sy = s.sy
      label.style.transform = `translate3d(${s.sx}px, ${s.sy}px, 0) translate(-50%, -50%)`
    }

    this.syncSelectionOverlay()
  }

  toGeoJSON(): GeoJSONFeatureCollection {
    return {
      type: 'FeatureCollection',
      features: this.drawings.map((d) => {
        const coords = d.points.map((p) => [p.lng, p.lat])
        const props: GeoJSONFeature['properties'] = {
          kind: d.kind,
          color: d.color,
          width: d.width,
          fillOpacity: d.fillOpacity,
          tags: d.tags,
        }
        if (d.title) props.title = d.title
        if (d.fillColor !== undefined) props.fillColor = d.fillColor
        if (d.strokeOpacity !== undefined) props.strokeOpacity = d.strokeOpacity
        if (d.stroke !== undefined && d.stroke !== 'solid') props.stroke = d.stroke
        if (d.radius) props.radius = d.radius
        if (d.locked) props.locked = true
        if (d.meta) props.meta = d.meta
        // Sans la clé de catalogue, un symbole réimporté serait un quad vide :
        // la géométrie ne dit pas QUEL symbole plaquer dessus.
        if (d.symbol) props.symbol = { ...d.symbol }
        // Un symbole est ponctuel : `Point` et non `LineString`, dont la
        // spécification GeoJSON exige au moins deux positions.
        if (d.kind === 'symbol' && coords[0]) {
          return { type: 'Feature', id: d.id, geometry: { type: 'Point', coordinates: coords[0] }, properties: props }
        }
        if (d.closed) {
          const ring = [...coords, coords[0]!]
          return { type: 'Feature', id: d.id, geometry: { type: 'Polygon', coordinates: [ring] }, properties: props }
        }
        return { type: 'Feature', id: d.id, geometry: { type: 'LineString', coordinates: coords }, properties: props }
      }),
    }
  }

  fromGeoJSON(fc: GeoJSONFeatureCollection): void {
    // Remplacement piloté par l'app hôte : non annulable (protège aussi les zones
    // verrouillées fraîchement injectées d'un Ctrl+Z utilisateur).
    this.history.reset()
    this.clearAll()
    for (const f of fc.features) {
      const props = f.properties
      const coords =
        f.geometry.type === 'Polygon'
          ? f.geometry.coordinates[0]!
          : f.geometry.type === 'Point'
            ? [f.geometry.coordinates]
            : f.geometry.coordinates
      const points = coords.map((c) => ({ lng: c[0]!, lat: c[1]! }))
      // Anneau GeoJSON : dernier point = 1er (fermeture) — retiré du modèle interne,
      // sinon un rect [a,b,a] réimporté devient dégénéré (diagonale a→a).
      if (f.geometry.type === 'Polygon' && points.length > 1) {
        const a = points[0]!
        const b = points[points.length - 1]!
        if (Math.abs(a.lat - b.lat) < 1e-12 && Math.abs(a.lng - b.lng) < 1e-12) points.pop()
      }
      const d: Drawing = {
        // Identité FOURNIE prioritaire : sans quoi l'app hôte perdrait le lien
        // entre ses formes et ses enregistrements à chaque import→export→import.
        // Un id déjà pris dans cette collection retombe sur un id libre.
        id: f.id && !this.byId.has(f.id) ? f.id : this.nextId(),
        kind: props.kind,
        title: props.title,
        points,
        color: props.color,
        fillColor: props.fillColor,
        width: props.width,
        fillOpacity: props.fillOpacity,
        strokeOpacity: props.strokeOpacity,
        stroke: props.stroke,
        radius: props.radius,
        symbol: props.symbol ? { ...props.symbol } : undefined,
        locked: props.locked,
        closed: f.geometry.type === 'Polygon',
        // `defaultTags` et non un littéral : un symbole importé recevait sinon
        // ['draw','symbol'] là où le même symbole POSÉ reçoit ['symbol', <clé>] —
        // le panneau « Couches » se comportait donc différemment selon la provenance.
        tags: props.tags ?? defaultTags(props.kind, props.symbol),
        meta: props.meta,
      }
      this.drawings.push(d)
      this.byId.set(d.id, d)
      this.rebuildOne(d, false)
    }
    // Une sélection courante peut survivre à l'import : les ids fournis sont
    // conservés, donc `prune` ne retire que ce qui a réellement disparu.
    this.selection.prune()
    this.emitChange()
  }

  /** Remplacement intégral (import GeoJSON) : contrairement à `clear()`, les formes
   *  verrouillées et masquées partent aussi — la nouvelle collection fait foi. */
  private clearAll(): void {
    this.editCtl.abort()
    for (const d of this.drawings) this.dropDrawing(d.id)
    this.drawings = []
    this.byId.clear()
    this.cancelLive()
  }

  /** Émission coalescée : 1 sérialisation GeoJSON max par frame, même quand un
   *  picker/nudge mitraille les mutations (le flush vit dans `update()`). */
  private emitChange(): void {
    this.pendingEmit = true
  }

  private flushEmit(): void {
    if (!this.pendingEmit) return
    this.pendingEmit = false
    // Une mutation (ajout/suppression/édition) a pu changer l'ordre de création ou la
    // géométrie : la passe d'empilement en fin d'`update` réaligne tout.
    this.stackDirty = true
    this.onChange?.(this.toGeoJSON())
  }

  dispose(): void {
    // Une forme créée dans la frame du démontage n'atteignait jamais `onChange`.
    this.flushEmit()
    // Efface les anneaux de sélection des markers (les nœuds DOM leur survivent)
    // puis débranche le registre (consumer + abonnement prune).
    this.externalSelectables?.apply(new Set())
    this.setExternalSelectables(null)
    // Pose en cours abandonnée : sa barre ne doit pas survivre au core.
    this.cancelSymbolGraphic()
    for (const d of [...this.drawings]) this.dropDrawing(d.id)
    this.cancelLive()
    this.drawings = []
    this.byId.clear()
    this.overlaySel?.dispose()
    this.overlaySel = null
    // Pas de curseur fantôme après démontage.
    this.overlay.parentElement?.classList.remove('m3d-rotating', 'm3d-hover-shape')
    this.scene.remove(this.group)
  }
}

/** Opacité de bordure effective — la règle est plus discrète par défaut (0.85). */
function strokeOpacityOf(d: Drawing): number {
  return d.strokeOpacity ?? (d.kind === 'measure' ? MEASURE_STROKE_OPACITY : DEFAULT_STROKE_OPACITY)
}
