import * as THREE from 'three'
import { defaultConfig } from '../config/defaultConfig'
import type { MapConfig } from '../config/types'
import type { FrameContext, Layer } from '../core/Layer'
import type { Projection, ScreenPoint } from '../core/Projection'

import { clearGroup, disposeObject3D } from '../core/geometry'
import { GroundedState } from '../core/GroundedState'
import { DrapeSync } from '../core/resettle'
import type { Bounds, LatLng } from '../shared'
import { boundsIntersect } from '../core/bounds'
import { boundsContains } from '../core/MarkerQuery'
import type { StatContribution } from '../core/viewStats'
import { segDistPx } from './draw/hitTest'

/**
 * Groupe drapé auto-porteur : sa base ENU, l'ancre qui l'a produite, la hauteur de
 * drapage et la résolution du build. Une sous-classe peut l'étendre (tête animée,
 * étiquette DOM, visuel source…).
 *
 * `height: null` = **non résolue** (tuiles absentes au build) : le repli a été
 * utilisé pour la géométrie, jamais mémoïsé comme définitif — `DrapeSync` garde la
 * fenêtre ouverte jusqu'à résolution.
 */
export type Drape<TItem> = {
  enu: THREE.Group
  anchor: LatLng
  height: number | null
  /** Résolution (m/px) au moment du build — sert la bande d'hystérésis d'épaisseur. */
  mpp: number
  item: TItem
}

/**
 * Base des couches **drapées sur le globe** : formes, tracés, liens. Porte tout le
 * protocole de drapage, qui était recopié à l'identique dans chaque couche —
 * notamment le câblage des huit callbacks de `DrapeSync`, mot pour mot, trois fois.
 *
 * Une sous-classe ne déclare plus que ce qui la distingue vraiment :
 * l'ancre de ses items (`anchorOf`), la construction de sa géométrie (`buildDrape`),
 * et éventuellement un travail par frame (`onUpdate`) ou une libération propre
 * (`onDropDrape`).
 *
 * Le protocole lui-même (raffinement LOD par lots, rebuild individuel au
 * franchissement de la bande d'épaisseur, réapplication des bases au rebase, purge
 * des drapes devenus invalides) reste dans `core/resettle` : cette classe n'en est
 * que le point de branchement.
 */
export abstract class DrapedLayer<TItem, TDrape extends Drape<TItem> = Drape<TItem>> implements Layer {
  readonly group = new THREE.Group()
  protected readonly drapes: TDrape[] = []
  private readonly sync: DrapeSync
  /** Caméra de la dernière frame — `null` avant le premier `update` (mpp = 1). */
  protected lastCamera: THREE.Camera | null = null
  protected viewH = 1
  /**
   * Scratchs de projection partagés par les sous-classes : `worldToScreen` alloue son
   * résultat sans le second, et il est appelé une fois par SOMMET sur les chemins de
   * survol et de projection par frame.
   */
  protected readonly scratch = new THREE.Vector3()
  protected readonly screen: ScreenPoint = { sx: 0, sy: 0, z: 0 }

  constructor(
    /** Parent — `engine.annotations` pour hériter du masquage pendant l'intro. */
    protected readonly scene: THREE.Object3D,
    protected readonly projection: Projection,
    /** Nom du groupe Three (lisible dans un inspecteur de scène). */
    groupName: string,
  ) {
    this.group.name = groupName
    // Conteneur immobile : les groupes ENU qu'il porte ont leur matrice posée à la main.
    this.group.matrixAutoUpdate = false
    this.scene.add(this.group)

    // Accesseur et non valeur figée : `setConfig` remplace l'arbre, et le protocole
    // de drapage relit ses budgets à chaque frame.
    this.sync = new DrapeSync(
      projection,
      {
        count: () => this.drapes.length,
        getHeight: (i) => this.drapes[i]!.height,
        setHeight: (i, h) => {
          this.drapes[i]!.height = h
        },
        resolve: (i) => this.projection.resolveAnchorHeight(this.drapes[i]!.anchor),
        mppRatio: (i) => {
          const d = this.drapes[i]!
          return this.mpp(d.anchor, this.heightOf(d)) / d.mpp
        },
        rebuild: (i) => this.rebuildDrape(i),
        remove: (i) => this.dropDrape(i),
        applyBasis: (i) => {
          const d = this.drapes[i]!
          this.projection.enuBasisFor(d.anchor, d.enu.matrix, this.heightOf(d))
          d.enu.matrixWorldNeedsUpdate = true
        },
      },
      () => this.config,
    )
  }

  /**
   * Réglages courants, posés par la couche React — même patron que `DrawLayer`.
   * `defaultConfig` tant que rien n'est posé : le core reste utilisable seul.
   */
  config: MapConfig = defaultConfig

  /**
   * Distance écran (px) la plus courte entre un point et la polyligne `points` drapée à
   * `height`, en deçà de `limit` ; `Infinity` au-delà. Un segment n'est testé qu'entre deux
   * sommets visibles (jamais à travers un point derrière la caméra).
   *
   * Scalaire de bout en bout : un lien porte jusqu'à `MAX_STEPS + 1` sommets, et un couple
   * `{x, y}` alloué par sommet mettait le GC sous pression à la cadence du pointeur. Les
   * tracés et les liens en avaient chacun une copie ; celle des tracés allouait.
   */
  protected polylineDistancePx(
    points: readonly LatLng[],
    height: number,
    camera: THREE.Camera,
    sx: number,
    sy: number,
    limit: number,
  ): number {
    let best = Infinity
    let prevX = 0
    let prevY = 0
    let hasPrev = false
    for (const p of points) {
      const world = this.projection.latLngToWorld(p, this.scratch, height)
      const s = this.projection.worldToScreen(world, camera, this.screen)
      const visible = s.z <= 1
      if (hasPrev && visible) {
        const dist = segDistPx(sx, sy, prevX, prevY, s.sx, s.sy)
        if (dist < limit && dist < best) best = dist
      }
      prevX = s.sx
      prevY = s.sy
      hasPrev = visible
    }
    return best
  }

  /**
   * Objet drapé le plus proche d'un point écran, à moins de `tolPx`, ou `null`. `pointsOf`
   * rend `null` pour un objet qui ne se sélectionne pas.
   */
  protected nearestDrape(
    screenX: number,
    screenY: number,
    tolPx: number,
    pointsOf: (d: TDrape) => readonly LatLng[] | null,
  ): TDrape | null {
    const camera = this.lastCamera
    if (this.drapes.length === 0 || !camera || !this.projection.isReady()) return null
    let best: TDrape | null = null
    let bestDistance = tolPx
    for (const d of this.drapes) {
      const points = pointsOf(d)
      if (!points) continue
      const dist = this.polylineDistancePx(points, this.heightOf(d), camera, screenX, screenY, bestDistance)
      if (dist < bestDistance) {
        bestDistance = dist
        best = d
      }
    }
    return best
  }

  setConfig(config: MapConfig): void {
    this.config = config
  }

  /** Vue au ras du sol — cf. `Layer.setGrounded` et `GroundedState`. */
  private readonly grounded = new GroundedState()

  /**
   * Test de profondeur à donner aux matériaux PLATS, à relire dans chaque `buildDrape`.
   *
   * Volumes et arêtes n'en dépendent pas : ils testent toujours la profondeur (cf.
   * `volumeMaterial`, `edgeMaterial`). Les confondre est ce qui rendait un balayage
   * global faux dans un sens comme dans l'autre.
   */
  protected get flatDepthTest(): boolean {
    return this.grounded.active
  }

  setGrounded(grounded: boolean): void {
    if (!this.grounded.set(grounded)) return
    /**
     * On RECONSTRUIT plutôt que de retoucher les matériaux en place : `buildDrape` est
     * alors le seul endroit qui décide de la profondeur, et il n'existe pas de second
     * chemin susceptible de diverger. Retoucher aurait de toute façon laissé passer les
     * drapes reconstruits ensuite par le resettle — le défaut même qu'on corrige ici.
     *
     * Deux fois par session piétonne (entrée, sortie), jamais par frame.
     */
    for (let i = this.drapes.length - 1; i >= 0; i--) {
      if (this.rebuildDrape(i)) continue
      this.dropDrape(i) // Échec = drape devenu invalide.
    }
  }

  /** Retire un drape : libère son hors-scène (étiquette DOM…) puis le sort de la liste. */
  private dropDrape(i: number): void {
    this.onDropDrape?.(this.drapes[i]!)
    this.drapes.splice(i, 1)
  }

  /** Ancre géo d'un item : origine de son repère ENU. Doit tolérer un item vide. */
  protected abstract anchorOf(item: TItem): LatLng

  /**
   * Construit le groupe drapé d'un item. `height` null = non résolue : utiliser
   * `heightOr(height)` pour la géométrie, et **conserver le null** dans le drape
   * renvoyé — c'est lui qui maintient la fenêtre de re-échantillonnage ouverte.
   * Renvoie null si l'item n'est pas représentable (moins de 2 points, etc.).
   *
   * `previous` n'est fourni QUE lors d'un rebuild : il permet de **transférer** au
   * nouveau drape un état hors-scène qu'il serait faux de recréer (typiquement une
   * étiquette DOM — un élément recréé à la cadence du rebuild clignoterait, perdrait
   * son `:hover` et se déroberait sous le curseur). Sa géométrie, elle, est déjà
   * libérée à cet instant : n'y toucher plus.
   */
  protected abstract buildDrape(item: TItem, height: number | null, previous?: TDrape): TDrape | null

  /** Travail par frame propre à la couche (animations), après la synchro du drapage. */
  protected onUpdate?(ctx: FrameContext): void

  /** Libération d'un drape retiré (étiquette DOM, ressource hors scène). */
  protected onDropDrape?(drape: TDrape): void

  /** Hauteur exploitable d'un drape : la résolue, ou le repli de surface. */
  protected heightOf(d: TDrape): number {
    return d.height ?? this.projection.surfaceFallbackHeight
  }

  /** Idem depuis une hauteur brute — à utiliser dans `buildDrape`. */
  protected heightOr(height: number | null): number {
    return height ?? this.projection.surfaceFallbackHeight
  }

  /** Résolution courante (m/px) à une ancre — 1 tant que la caméra est inconnue. */
  protected mpp(anchor: LatLng, height: number): number {
    if (!this.lastCamera) return 1
    return this.projection.metersPerPixel(anchor, this.lastCamera, this.viewH, height)
  }

  /**
   * Reconstruit toute la couche depuis son jeu d'items. À appeler par les setters de
   * la sous-classe (`setShapes`, `setPaths`, `setDefaults`…).
   */
  protected rebuildAll(items: readonly TItem[]): void {
    clearGroup(this.group)
    this.drapes.length = 0
    if (!this.projection.isReady()) return
    for (const item of items) {
      const d = this.buildDrape(item, this.projection.resolveAnchorHeight(this.anchorOf(item)))
      if (!d) continue
      this.drapes.push(d)
      this.group.add(d.enu)
    }
    // Les tuiles fines de la zone arrivent en streaming : re-échantillonnage à suivre.
    this.sync.invalidate()
  }

  /**
   * Reconstruit UN drape (bande d'épaisseur franchie) en réutilisant sa hauteur
   * mémoïsée — pas de raycast, pas de rebuild global. false = devenu invalide.
   */
  protected rebuildDrape(i: number): boolean {
    const old = this.drapes[i]!
    disposeObject3D(old.enu)
    this.group.remove(old.enu)
    const d = this.buildDrape(old.item, old.height, old)
    // Échec : `DrapeSync` enchaîne sur `remove(i)`, donc `onDropDrape` libérera
    // l'état hors-scène de l'ancien drape — rien à défaire ici.
    if (!d) return false
    this.drapes[i] = d
    this.group.add(d.enu)
    return true
  }

  /** Force un re-échantillonnage des hauteurs (ancre déplacée, données changées). */
  protected invalidateDrapes(): void {
    this.sync.invalidate()
  }

  update(ctx: FrameContext): void {
    this.lastCamera = ctx.camera
    this.viewH = ctx.size.height
    if (this.projection.isReady()) this.sync.update(ctx.cameraState)
    // Recalage en cours : les drapes se reposent sur la surface au fil du streaming, donc
    // l'image change encore sans que rien d'autre ne bouge.
    if (this.sync.active) ctx.invalidate()
    this.onUpdate?.(ctx)
  }

  /**
   * Emprise géographique d'un item, pour le compteur du panneau.
   *
   * ⚠️ C'est l'EMPRISE et non l'ancre. Tester l'ancre paraissait suffisant et ne l'était
   * pas : l'ancre d'un tracé de quelques kilomètres tombe volontiers hors du cadre alors
   * que le tracé occupe tout l'écran — le compteur affichait 0 sur des tracés parfaitement
   * visibles. `null` = emprise inconnue, l'ancre sert alors de repli.
   */
  protected abstract boundsOf(item: TItem): Bounds | null

  /**
   * Contribution au panneau de diagnostic (cf. `CounterRegistry`).
   *
   * Le balayage est fait ICI et non dans `update()` : appelé à la cadence du panneau et
   * seulement pendant qu'il est ouvert, il ne coûte rien le reste du temps.
   *
   * Le verdict reste un RECOUPEMENT d'emprises, pas un test de frustum : un objet derrière
   * la caméra ou masqué par le relief est compté. C'est ce qu'on lui demande — un ordre de
   * grandeur de ce que la vue porte — et seul le GPU sait vraiment ce qu'il a peint.
   */
  stats(bounds: Bounds): StatContribution {
    let visible = 0
    for (const d of this.drapes) {
      const own = this.boundsOf(d.item)
      if (own ? boundsIntersect(own, bounds) : boundsContains(bounds, d.anchor)) visible++
    }
    return { kind: this.statKind, visible, total: this.drapes.length }
  }

  /**
   * Genre sous lequel cette couche compte. Déclaré par la sous-classe : `DrapedLayer` sert
   * les formes, les tracés et les liens, et le panneau les distingue.
   */
  protected abstract readonly statKind: StatContribution['kind']

  /** Passe écran (overlays 2D). Vide par défaut : la plupart des couches drapées
   *  n'ont rien à repositionner en pixels. */
  project(_ctx: FrameContext): void {}

  dispose(): void {
    for (const d of this.drapes) this.onDropDrape?.(d)
    clearGroup(this.group)
    this.drapes.length = 0
    this.scene.remove(this.group)
  }
}
