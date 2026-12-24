import { describe, expect, it } from 'vitest'
import { defaultConfig } from '../config/defaultConfig'
import { mergeConfig } from '../config/mergeConfig'
import type { PartialConfig } from '../config/types'
import { resolveTileProviders } from './publicTiles'

const resolve = (providers: PartialConfig['providers'] = {}) =>
  resolveTileProviders(mergeConfig(defaultConfig, { providers }).providers)
const labels = (c: readonly { label: string }[]) => c.map((x) => x.label)

describe('resolveTileProviders', () => {
  it('sans serveur, prend les services publics et leurs mentions', () => {
    const r = resolve()
    expect(r.tiles.internalTileUrl).toContain('tile.openstreetmap.org')
    expect(r.tiles.maxZoom).toBe(19)
    expect(r.buildings.tileUrl).toContain('openfreemap.org')
    expect(labels(r.credits.plan)).toEqual(['© OpenStreetMap contributors'])
    // OpenStreetMap est dû par les deux calques : cité une seule fois.
    expect(labels(r.credits.volume)).toEqual(['© OpenStreetMap contributors', 'OpenFreeMap', '© OpenMapTiles'])
  })

  it('avec un serveur, n’envoie RIEN aux services publics', () => {
    const r = resolve({ internal: { origin: 'https://tuiles.exemple.fr' } })
    expect(r.tiles.internalTileUrl).toBe('{origin}/styles/{style}/{z}/{x}/{y}{r}.png')
    expect(r.tiles.maxZoom).toBe(22)
    expect(r.buildings.tileUrl).toBe('{origin}/data/openmaptiles/{z}/{x}/{y}.pbf')
    expect(r.credits).toEqual({ plan: [], volume: [] })
  })

  it('garde une URL complète donnée par l’hôte, et ses mentions', () => {
    const credit = { label: '© Moi', url: 'https://exemple.fr' }
    const r = resolve({
      internal: { attribution: [credit] },
      tiles: { internalTileUrl: 'https://xyz.exemple.fr/{z}/{x}/{y}.png' },
    })
    expect(r.tiles.internalTileUrl).toBe('https://xyz.exemple.fr/{z}/{x}/{y}.png')
    expect(r.credits.plan).toEqual([credit])
  })

  it('se retire par une URL vide', () => {
    expect(resolve({ public: { tiles: { url: '' } } }).tiles.internalTileUrl).toBe('')
  })
})
