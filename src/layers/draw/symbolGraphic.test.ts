import * as THREE from 'three'
import { describe, expect, it } from 'vitest'
import { Projection } from '../../core/Projection'
import { DrawLayer, type DrawDefaults, type DrawnShape, type SymbolGraphicState } from '../DrawLayer'

// `Projection` non contextualisée : aucun rendu WebGL ni projection écran. La pose
// multi-points est pilotée ici par l'intercepteur, comme le ferait la souris.

const DEFAULTS: DrawDefaults = { color: '#3388ff', width: 2, fillOpacity: 0.3 }

const A = { lat: 48.85, lng: 2.35 }
const B = { lat: 48.86, lng: 2.36 }
const C = { lat: 48.87, lng: 2.34 }

function makeLayer(): DrawLayer {
  return new DrawLayer(new THREE.Group(), new Projection(), document.createElement('div'), DEFAULTS)
}

/** Clic de souris réel : le curseur y arrive (l'élastique le suit) puis appuie. */
function click(layer: DrawLayer, p: { lat: number; lng: number }, detail = 1): boolean {
  layer.interceptor('move', p, { detail: 0 } as PointerEvent)
  return layer.interceptor('down', p, { detail } as PointerEvent)
}

/** Outil `symbol` + pose armée, comme le fait la couche React. */
function arm(layer: DrawLayer, closed: boolean, minPoints = closed ? 3 : 2) {
  layer.setTool('symbol')
  layer.startSymbolGraphic({
    key: closed ? 'areaOfOperations' : 'phaseLine',
    variant: 'hostile',
    closed,
    minPoints,
    style: { color: '#2196F3', width: 3, fillOpacity: closed ? 0.1 : 0 },
  })
}

describe('DrawLayer — graphiques tactiques multi-points', () => {
  it('pose une ligne clic par clic, validée par Entrée (closeCurrent)', () => {
    const layer = makeLayer()
    const added: DrawnShape[] = []
    layer.onShapeAdd = (s) => added.push(s)
    arm(layer, false)
    click(layer, A)
    click(layer, B)
    click(layer, C)
    layer.closeCurrent()

    expect(added).toHaveLength(1)
    const s = added[0]!
    expect(s.kind).toBe('line')
    expect(s.closed).toBe(false)
    // L'élastique sous le curseur n'est pas un point de contrôle.
    expect(s.points).toEqual([A, B, C])
    expect(s.symbol).toEqual({ key: 'phaseLine', variant: 'hostile' })
    expect(s.tags).toEqual(['symbol', 'phaseLine'])
    expect(s.style.color).toBe('#2196F3')
    expect(s.style.width).toBe(3)
    expect(layer.symbolGraphicState()).toBeNull()
  })

  it('pose une surface fermée et refuse de valider sous le minimum', () => {
    const layer = makeLayer()
    arm(layer, true)
    click(layer, A)
    click(layer, B)
    expect(layer.finishSymbolGraphic()).toBeNull()
    // La pose continue : un troisième point la rend valide.
    expect(layer.symbolGraphicState()?.points).toBe(2)
    click(layer, C)
    const id = layer.finishSymbolGraphic()
    expect(id).not.toBeNull()
    const s = layer.getShape(id!)!
    expect(s.kind).toBe('polygon')
    expect(s.closed).toBe(true)
    expect(s.points).toEqual([A, B, C])
    expect(s.style.fillOpacity).toBe(0.1)
  })

  it('relève le minimum d’une surface à trois points', () => {
    const layer = makeLayer()
    arm(layer, true, 2)
    expect(layer.symbolGraphicState()?.minPoints).toBe(3)
  })

  it('valide au double-clic sans dupliquer le dernier point', () => {
    const layer = makeLayer()
    const added: DrawnShape[] = []
    layer.onShapeAdd = (s) => added.push(s)
    arm(layer, false)
    click(layer, A)
    click(layer, B)
    click(layer, B, 2)
    expect(added).toHaveLength(1)
    expect(added[0]!.points).toEqual([A, B])
  })

  it('Échap abandonne la pose : rien n’est créé, la fin est notifiée', () => {
    const layer = makeLayer()
    const states: Array<SymbolGraphicState | null> = []
    layer.onSymbolGraphicChange = (s) => states.push(s)
    arm(layer, false)
    click(layer, A)
    click(layer, B)
    expect(layer.escape()).toBe(true)
    expect(layer.getShapes()).toEqual([])
    expect(states.at(-1)).toBeNull()
    expect(states.map((s) => s?.points ?? null)).toEqual([0, 1, 2, null])
  })

  it('changer d’outil valide un graphique complet, abandonne un incomplet', () => {
    const complete = makeLayer()
    arm(complete, false)
    click(complete, A)
    click(complete, B)
    complete.setTool('select')
    expect(complete.getShapes()).toHaveLength(1)

    const partial = makeLayer()
    arm(partial, false)
    click(partial, A)
    partial.setTool(null)
    expect(partial.getShapes()).toEqual([])
    expect(partial.symbolGraphicState()).toBeNull()
  })

  it('porte le nom saisi pendant la pose', () => {
    const layer = makeLayer()
    arm(layer, false)
    layer.setSymbolGraphicTitle('PL Bravo')
    click(layer, A)
    click(layer, B)
    const id = layer.finishSymbolGraphic()!
    expect(layer.getShape(id)!.title).toBe('PL Bravo')
  })

  it('outil `symbol` sans pose armée : le clic n’est pas capté et rien n’est créé', () => {
    const layer = makeLayer()
    layer.setTool('symbol')
    expect(click(layer, A)).toBe(false)
    expect(layer.getShapes()).toEqual([])
  })

  it('compte avec les icônes, s’efface comme un symbole et survit au GeoJSON', () => {
    const layer = makeLayer()
    layer.placeSymbol('hospital', A)
    arm(layer, true)
    click(layer, A)
    click(layer, B)
    click(layer, C)
    const id = layer.finishSymbolGraphic()!
    expect(layer.symbolCount()).toBe(2)

    const fc = layer.toGeoJSON()
    const feature = fc.features.find((f) => f.id === id)!
    expect(feature.geometry.type).toBe('Polygon')
    expect(feature.properties.symbol).toEqual({ key: 'areaOfOperations', variant: 'hostile' })

    const copy = makeLayer()
    copy.fromGeoJSON(fc)
    const back = copy.getShape(id)!
    expect(back.symbol).toEqual({ key: 'areaOfOperations', variant: 'hostile' })
    expect(back.tags).toEqual(['symbol', 'areaOfOperations'])
    expect(back.points).toEqual([A, B, C])

    // `config.erase.targets.symbol` gouverne aussi les graphiques : « Tout effacer »
    // les retire avec les icônes.
    layer.clear()
    expect(layer.symbolCount()).toBe(0)
  })

  it('au doigt (aucun survol avant l’appui), chaque appui pose SON point', () => {
    const layer = makeLayer()
    arm(layer, false)
    for (const p of [A, B, C]) layer.interceptor('down', p, { detail: 1 } as PointerEvent)
    const id = layer.finishSymbolGraphic()!
    expect(layer.getShape(id)!.points).toEqual([A, B, C])
  })

  it('validé par un clic carte : la fin est annoncée tout de suite', () => {
    const layer = makeLayer()
    const states: Array<SymbolGraphicState | null> = []
    layer.onSymbolGraphicChange = (s) => states.push(s)
    arm(layer, false)
    click(layer, A)
    click(layer, B)
    click(layer, B, 2)
    expect(layer.getShapes()).toHaveLength(1)
    expect(states.at(-1)).toBeNull()
    // Plus rien d'armé : les gestes suivants retournent à la carte. Le `click` carte du
    // relâché de CE geste est retenu par le moteur (appui consommé, cf. `MapEngine`).
    expect(layer.interceptor('up', B, { detail: 2 } as PointerEvent)).toBe(false)
  })

  it('ignore les réglages de trait de l’outil (pointillé, remplissage)', () => {
    const layer = makeLayer()
    layer.defaultsFor = () => ({ ...DEFAULTS, stroke: 'dashed', fillColor: '#000000' })
    arm(layer, true)
    click(layer, A)
    click(layer, B)
    click(layer, C)
    const s = layer.getShape(layer.finishSymbolGraphic()!)!
    expect(s.style.stroke).toBe('solid')
    expect(s.style.fillColor).toBe('#2196F3')
  })

  it('suspendue (palette rouverte) : ni clic, ni Entrée, ni Échap ne la touchent', () => {
    const layer = makeLayer()
    arm(layer, false)
    click(layer, A)
    click(layer, B)
    layer.setSymbolGraphicPaused(true)
    expect(click(layer, C)).toBe(true)
    layer.closeCurrent()
    expect(layer.escape()).toBe(true)
    expect(layer.symbolGraphicState()?.points).toBe(2)
    expect(layer.getShapes()).toEqual([])
    layer.setSymbolGraphicPaused(false)
    click(layer, C)
    layer.closeCurrent()
    expect(layer.getShapes()[0]!.points).toEqual([A, B, C])
  })

  it('undo retire le graphique posé', () => {
    const layer = makeLayer()
    arm(layer, false)
    click(layer, A)
    click(layer, B)
    layer.finishSymbolGraphic()
    layer.undo()
    expect(layer.getShapes()).toEqual([])
  })
})
