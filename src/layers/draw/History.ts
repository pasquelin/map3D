import type { Drawing } from '../DrawLayer'

import { defaultConfig } from '../../config/defaultConfig'

/**
 * Historique undo/redo du dessin par **snapshots** de la collection complète :
 * les états sont petits (points lat/lng), la fiabilité prime — pas de commandes
 * inverses à maintenir. Le caller pousse l'état **d'avant** chaque mutation
 * (création, suppression, transformation, style) ; un push identique au sommet
 * est ignoré (évite les entrées fantômes au montage).
 */
type Entry = { snap: Drawing[]; json: string | null }

/** Forme sérialisée d'une entrée, recalculée seulement si elle manque. */
const jsonOf = (e: Entry): string => (e.json ??= JSON.stringify(e.snap))

const toEntry = (state: readonly Drawing[]): Entry => {
  try {
    return { snap: structuredClone(state) as Drawing[], json: null }
  } catch (cause) {
    // Seul `meta` (opaque, fourni par l'app hôte) peut contenir une valeur non
    // clonable. Le `DataCloneError` brut ne désignerait pas le coupable, et il
    // surviendrait au premier geste de dessin — loin de la ligne fautive.
    // `cause` attachée et pas seulement recopiée dans le texte : un rapporteur
    // d'erreurs (Sentry & co.) sait alors relier ce message à la trace du
    // `DataCloneError` d'origine, qui seule désigne la ligne fautive.
    throw new Error(
      'map3d: une forme porte des `meta` non sérialisables (fonction, Symbol, nœud DOM). ' +
        'Voir `ShapeMeta` : stockez un identifiant plutôt qu’une valeur vivante. ' +
        `Cause : ${String(cause)}`,
      { cause },
    )
  }
}

export class History {
  private past: Entry[] = []
  private future: Entry[] = []

  /**
   * Profondeur de la pile (`interaction.history.depth`). Chaque entrée est un
   * snapshot complet de la collection : la relever coûte de la mémoire
   * proportionnellement au nombre de formes dessinées.
   */
  constructor(private depth: number = defaultConfig.interaction.history.depth) {}

  /** Réglée à chaud par la couche de dessin ; tronque la pile si elle dépasse. */
  setDepth(depth: number): void {
    this.depth = depth
    if (this.past.length > depth) this.past.splice(0, this.past.length - depth)
  }

  /** Snapshot de l'état AVANT une mutation — vide la pile redo. */
  push(state: readonly Drawing[]): void {
    const entry = toEntry(state)
    const top = this.past[this.past.length - 1]
    if (top) {
      if (jsonOf(top) === jsonOf(entry)) return
      // Seul le sommet se compare : garder les autres doublerait la mémoire de la pile.
      top.json = null
    }
    this.past.push(entry)
    if (this.past.length > this.depth) this.past.shift()
    this.future = []
  }

  /** État à restaurer, ou null. `current` part sur la pile redo. */
  undo(current: readonly Drawing[]): Drawing[] | null {
    return this.step(this.past, this.future, current)
  }

  /** État à restaurer, ou null. `current` repart sur la pile undo. */
  redo(current: readonly Drawing[]): Drawing[] | null {
    return this.step(this.future, this.past, current)
  }

  /** Dépile jusqu'à un état DIFFÉRENT de l'actuel : `rebase` a pu en rendre d'identiques. */
  private step(from: Entry[], to: Entry[], current: readonly Drawing[]): Drawing[] | null {
    if (from.length === 0) return null
    const now = toEntry(current)
    let entry = from.pop()
    while (entry && jsonOf(entry) === jsonOf(now)) entry = from.pop()
    if (!entry) return null
    now.json = null
    to.push(now)
    return entry.snap
  }

  /**
   * Reporte dans TOUTE la pile un changement venu de l'app hôte (`silent`).
   *
   * Sans lui, chaque synchronisation s'annulait au Ctrl+Z : les données du serveur
   * disparaissaient de la carte, et l'événement émis demandait à l'hôte de les supprimer.
   */
  rebase(apply: (snap: Drawing[]) => Drawing[]): void {
    for (const stack of [this.past, this.future]) {
      for (const entry of stack) {
        entry.snap = apply(entry.snap)
        entry.json = null
      }
    }
  }

  /** Oublie tout — l'import GeoJSON (remplacement par l'app hôte) n'est pas annulable. */
  reset(): void {
    this.past = []
    this.future = []
  }

  get canUndo(): boolean {
    return this.past.length > 0
  }

  get canRedo(): boolean {
    return this.future.length > 0
  }
}
