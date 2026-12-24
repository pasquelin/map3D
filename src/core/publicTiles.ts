// Fond de carte et bâtiments sans serveur à soi : les services publics prennent le relais.
//
// Sans eux, la carte d'un hôte qui n'a rien réglé restait vide une fois en ligne.

import type { ProvidersConfig, TileCredit } from '../config/types'

/** Ce que le moteur charge réellement, une fois décidé QUI sert les gabarits internes. */
export type TileProviders = Pick<ProvidersConfig, 'internal' | 'tiles' | 'buildings'> & {
  /** Mentions dues par le fond plat seul, et par le volume posé sur lui. */
  credits: { plan: readonly TileCredit[]; volume: readonly TileCredit[] }
}

const ORIGIN = '{origin}'

/** Un gabarit est servable s'il n'attend pas une origine que personne n'a donnée. */
export function isServable(template: string, origin: string): boolean {
  return template !== '' && (origin !== '' || !template.includes(ORIGIN))
}

/**
 * Remplace les gabarits restés sans origine par ceux de `providers.public`.
 *
 * Gabarit par gabarit : un hôte qui a mis sa propre URL complète la garde, et n'emprunte au
 * service public que ce qu'il ne sert pas lui-même.
 */
export function resolveTileProviders(providers: ProvidersConfig): TileProviders {
  const { internal, tiles, buildings, public: open } = providers
  const openTiles = !isServable(tiles.internalTileUrl, internal.origin)
  const openBuildings = !isServable(buildings.tileUrl, internal.origin)
  const plan = openTiles ? open.tiles.attribution : internal.attribution
  const extra = openBuildings ? open.buildings.attribution : internal.attribution
  return {
    internal,
    tiles: openTiles
      ? { ...tiles, internalTileUrl: open.tiles.url, maxZoom: Math.min(tiles.maxZoom, open.tiles.maxZoom) }
      : tiles,
    buildings: openBuildings ? { ...buildings, tileUrl: open.buildings.url } : buildings,
    credits: { plan, volume: [...plan, ...extra.filter((c) => !plan.some((p) => p.label === c.label))] },
  }
}
