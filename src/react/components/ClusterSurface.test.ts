import { WGS84_ELLIPSOID } from '3d-tiles-renderer'
import { act, createElement } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import * as THREE from 'three'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { defaultConfig } from '../../config/defaultConfig'
import type { ClusteringConfig } from '../../config/types'
import { Camera } from '../../core/Camera'
import { ClusterRegistry } from '../../core/ClusterRegistry'
import { CounterRegistry } from '../../core/CounterRegistry'
import { DragRegistry } from '../../core/DragRegistry'
import type { MapEngine } from '../../core/MapEngine'
import { MarkerRegistry } from '../../core/MarkerQuery'
import { altitudeForZoom, zoomForAltitude } from '../../core/math'
import { Projection } from '../../core/Projection'
import { SelectableRegistry } from '../../core/Selectables'
import { TagFilter } from '../../core/TagFilter'
import type { MarkerData } from '../../data/types'
import { SearchRegistry } from '../../search/registry'
import { defaultTheme } from '../../theme/defaultTheme'
import { ConfigContext, MapContext } from '../context'
import { ClusterSurface } from './ClusterSurface'
import type { MenuItem } from '../../menu'
import { MarkerLayer } from './MarkerLayer'

// Vrai ellipsoïde, vraie caméra, vrais registres : seule la boucle WebGL manque. La question
// posée — « ce zoom sépare-t-il ces points ? » — n'a de sens que sur la vraie géométrie.
const PARIS = { lat: 48.8566, lng: 2.3522 }
/** `n` mètres au nord de Paris. */
const north = (n: number) => ({ lat: PARIS.lat + n / 111_200, lng: PARIS.lng })
const marker = (id: string, position = PARIS): MarkerData => ({
  id,
  position,
  type: 'alert',
  title: `Alerte ${id}`,
  data: null,
})

function makeEngine(mode: 'orbit' | 'pedestrian') {
  const projection = new Projection()
  projection.setConfig(defaultConfig)
  const group = new THREE.Group()
  projection.setContext(WGS84_ELLIPSOID, group)
  projection.setViewportSize(1200, 800)
  const three = new THREE.PerspectiveCamera(60, 1.5, 1, 1e7)
  const camera = new Camera(three, projection)
  camera.setConfig(defaultConfig)
  return {
    projection,
    camera,
    threeCamera: three,
    overlayAnchor: group,
    tiles: { ellipsoid: WGS84_ELLIPSOID },
    clusters: new ClusterRegistry(),
    counters: new CounterRegistry(),
    drag: new DragRegistry(),
    markers: new MarkerRegistry(),
    search: new SearchRegistry(),
    selectables: new SelectableRegistry(),
    tags: new TagFilter(),
    addLayer: vi.fn(),
    removeLayer: vi.fn(),
    listeners: new Set<() => void>(),
    on(event: string, fn: () => void) {
      if (event === 'camera') this.listeners.add(fn)
      return () => this.listeners.delete(fn)
    },
    getPedestrian: () => ({ mode, phase: 'active' }),
    getView: () => ({ zoom: zoomForAltitude(camera.getState().altitude) }),
  }
}

let engine: ReturnType<typeof makeEngine>
let container: HTMLElement
let root: Root
let nodes: () => HTMLElement[]

const setup = (zoom: number, mode: 'orbit' | 'pedestrian' = 'orbit') => {
  engine = makeEngine(mode)
  engine.camera.jumpTo(PARIS, altitudeForZoom(zoom))
  engine.threeCamera.updateMatrixWorld()
  // Hors boucle de rendu, les nœuds des markers ne rejoignent pas le document : on les y met.
  nodes = () => {
    const found: HTMLElement[] = []
    engine.overlayAnchor.traverse((o) => {
      const el = (o as unknown as { element?: HTMLElement }).element
      if (el) found.push(el)
    })
    for (const el of found) if (!el.isConnected) container.append(el)
    return found
  }
}

beforeEach(() => {
  ;(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true
  vi.stubGlobal(
    'ResizeObserver',
    class {
      observe() {}
      unobserve() {}
      disconnect() {}
    },
  )
  container = document.createElement('div')
  container.className = 'm3d-root'
  container.append(document.createElement('div'), document.createElement('div'))
  document.body.append(container)
  root = createRoot(container.lastElementChild!)
})
afterEach(() => {
  act(() => root.unmount())
  container.remove()
  vi.unstubAllGlobals()
})

type Layer = {
  id?: string
  icon?: (m: MarkerData) => string
  size?: number
  cluster?: { enabled: boolean; core?: boolean; coreMinZoom?: number }
  points: MarkerData[]
  onSelect?: (m: unknown) => void
  menu?: (m: MarkerData) => MenuItem[]
}

const render = (layers: Layer[], clustering: Partial<ClusteringConfig>) => {
  const config = { ...defaultConfig, clustering: { ...defaultConfig.clustering, ...clustering } }
  const value = {
    engine: engine as unknown as MapEngine,
    overlay: container.firstElementChild as HTMLElement,
    theme: defaultTheme,
  }
  act(() =>
    root.render(
      createElement(
        ConfigContext.Provider,
        { value: config },
        createElement(
          MapContext.Provider,
          { value },
          ...layers.map((l, i) => createElement(MarkerLayer, { key: i, ...l })),
          // Clé : une couche en moins ne doit pas remonter la surface.
          createElement(ClusterSurface, { key: 'surface' }),
        ),
      ),
    ),
  )
  nodes()
}

const fire = (el: Element, type: string, init: MouseEventInit & KeyboardEventInit = {}) =>
  act(() => {
    const Ctor = type.startsWith('key') ? KeyboardEvent : MouseEvent
    el.dispatchEvent(new Ctor(type, { bubbles: true, cancelable: true, ...init }))
  })
const chip = () => container.querySelector('[role="button"]:has(.m3d-cluster)')!
const rows = () => [...container.querySelectorAll<HTMLElement>('[role="menuitem"]')]
/** Déplacement (px) du menu ouvert depuis son point d'ouverture. */
const shift = () =>
  container
    .querySelector<HTMLElement>('.m3d-menu')!
    .style.transform.match(/-?[\d.]+(e-?\d+)?/g)!
    .map(Number)
const labels = () => rows().map((r) => r.querySelector('.m3d-menu-label')!.textContent)

describe('ClusterSurface — pastille inséparable', () => {
  it('liste les markers confondus de plusieurs couches, au point du clic, sans bouger la caméra', () => {
    setup(15)
    const fly = vi.spyOn(engine.camera, 'flyTo')
    render([{ points: [marker('a')] }, { points: [marker('b')] }], { inseparable: 'list' })
    fire(chip(), 'click', { clientX: 120, clientY: 80 })
    expect(labels().sort()).toEqual(['Alerte a', 'Alerte b'])
    const panel = container.querySelector<HTMLElement>('.m3d-menu-panel')!
    expect([panel.style.left, panel.style.top]).toEqual(['120px', '80px'])
    expect(fly).not.toHaveBeenCalled()
  })

  it('choisir une ligne sélectionne le marker de SA couche, puis ouvre son menu', () => {
    setup(15)
    const first = vi.fn()
    const second = vi.fn()
    const open = vi.fn()
    // Même id métier dans les deux couches : seul le titre les distingue.
    render(
      [
        { points: [marker('1')], onSelect: first },
        {
          points: [{ ...marker('1'), title: 'Agent' }],
          onSelect: second,
          menu: () => [{ label: 'Ouvrir', onSelect: open }],
        },
      ],
      { inseparable: 'list' },
    )
    fire(chip(), 'click')
    fire(
      rows().find((r) => r.textContent === 'Agent')!,
      'click',
    )
    expect(first).not.toHaveBeenCalled()
    expect(second).toHaveBeenCalledExactlyOnceWith(expect.objectContaining({ title: 'Agent' }))
    expect(labels()).toEqual(['Ouvrir'])
    fire(rows()[0]!, 'click')
    expect(open).toHaveBeenCalledOnce()
    expect(rows()).toEqual([])
  })

  describe('les données vivent pendant que le menu est ouvert', () => {
    const onSelect = vi.fn()
    const open = vi.fn()
    const menu = (m: MarkerData): MenuItem[] => [
      { label: `Ouvrir ${m.title}`, disabled: m.type === 'closed', onSelect: () => open(m) },
    ]
    /** Une couche témoin, et celle du marker suivi. */
    const show = async (points: MarkerData[] | null, menuOf = menu) => {
      const layers: Layer[] = [{ points: [witness] }]
      if (points) layers.push({ points, onSelect, menu: menuOf })
      render(layers, { inseparable: 'list' })
      // L'index se reconstruit en microtâche.
      await act(async () => {})
    }
    const witness = marker('témoin')
    const pick = () =>
      fire(
        rows().find((r) => r.textContent === 'Alerte a')!,
        'click',
      )

    beforeEach(async () => {
      onSelect.mockClear()
      open.mockClear()
      setup(15)
      await show([marker('a')])
      fire(chip(), 'click')
    })

    it('ferme le menu du marker choisi quand ce marker disparaît', async () => {
      pick()
      await show([marker('b')])
      expect(rows()).toEqual([])
    })

    it('ferme le menu du marker choisi quand sa couche disparaît', async () => {
      pick()
      await show(null)
      expect(rows()).toEqual([])
    })

    it('grise une entrée devenue inactive, par les données ou par le menu de l’hôte', async () => {
      pick()
      await show([{ ...marker('a'), type: 'closed' }])
      fire(rows()[0]!, 'click')
      expect(open).not.toHaveBeenCalled()
      const points = [marker('a')]
      await show(points)
      expect(rows()[0]!.getAttribute('aria-disabled')).not.toBe('true')
      await show(points, () => [{ label: 'Ouvrir', disabled: true, onSelect: () => open() }])
      fire(rows()[0]!, 'click')
      expect(open).not.toHaveBeenCalled()
    })

    it('un marker qui bouge garde son menu, sans rejouer le clic, et l’action vise le marker courant', async () => {
      pick()
      const moved = marker('a', north(1))
      await show([moved])
      expect(labels()).toEqual(['Ouvrir Alerte a'])
      expect(onSelect).toHaveBeenCalledOnce()
      fire(rows()[0]!, 'click')
      expect(open).toHaveBeenCalledExactlyOnceWith(expect.objectContaining(moved))
      expect(rows()).toEqual([])
    })

    it('la liste relit ses lignes et retire celles des markers disparus', async () => {
      await show([{ ...marker('a'), title: 'Renommée' }])
      expect(labels().sort()).toEqual(['Alerte témoin', 'Renommée'])
      await show(null)
      expect(labels()).toEqual(['Alerte témoin'])
    })
  })

  it('se ferme à Échap, au clic ailleurs et au second clic sur la pastille', () => {
    setup(15)
    render([{ points: [marker('a'), marker('b')] }], { inseparable: 'list' })
    const closers = [
      () => fire(document.body, 'keydown', { key: 'Escape' }),
      () => fire(document.body, 'pointerdown'),
      () => {
        fire(chip(), 'pointerdown')
        fire(chip(), 'click')
      },
    ]
    for (const close of closers) {
      fire(chip(), 'click')
      expect(rows()).toHaveLength(2)
      close()
      expect(rows()).toEqual([])
    }
  })

  it('le menu suit la pastille quand la caméra bouge', () => {
    setup(15)
    render([{ points: [marker('a'), marker('b')] }], { inseparable: 'list' })
    fire(chip(), 'click', { clientX: 120, clientY: 80 })
    engine.camera.jumpTo(north(100), altitudeForZoom(15))
    engine.threeCamera.updateMatrixWorld()
    act(() => engine.listeners.forEach((fn) => fn()))
    const [x, y] = shift()
    expect(x).toBeCloseTo(0, 0)
    expect(y).toBeGreaterThan(20)
  })

  it('le menu du marker choisi reste sur la pastille quand l’hôte recentre la carte', () => {
    setup(15)
    const onSelect = () => {
      engine.camera.jumpTo(north(100), altitudeForZoom(15))
      engine.threeCamera.updateMatrixWorld()
    }
    render([{ points: [marker('a'), marker('b')], onSelect, menu: () => [{ label: 'Ouvrir' }] }], {
      inseparable: 'list',
    })
    fire(chip(), 'click', { clientX: 120, clientY: 80 })
    fire(rows()[0]!, 'click')
    expect(labels()).toEqual(['Ouvrir'])
    expect(shift()[1]).toBeGreaterThan(20)
  })

  it('se ferme quand la pastille passe derrière la caméra', () => {
    setup(15)
    render([{ points: [marker('a'), marker('b')] }], { inseparable: 'list' })
    fire(chip(), 'click')
    engine.threeCamera.rotateX(Math.PI)
    engine.threeCamera.updateMatrixWorld()
    act(() => engine.listeners.forEach((fn) => fn()))
    expect(rows()).toEqual([])
  })

  it('un second tap sur le point au sol referme la liste', () => {
    setup(15)
    render([{ points: [marker('a'), marker('b')] }], { inseparable: 'list' })
    const dot = chip().closest('.m3d-marker-anchor')!.querySelector('.m3d-marker-dot')!
    const tap = () => {
      fire(dot, 'pointerdown')
      fire(dot, 'pointerup')
    }
    tap()
    expect(rows()).toHaveLength(2)
    tap()
    expect(rows()).toEqual([])
  })

  it('une touche Entrée maintenue ne choisit pas la première ligne', () => {
    setup(15)
    const onSelect = vi.fn()
    render([{ points: [marker('a'), marker('b')], onSelect }], { inseparable: 'list' })
    fire(chip(), 'keydown', { key: 'Enter' })
    fire(rows()[0]!, 'keydown', { key: 'Enter', repeat: true })
    expect(onSelect).not.toHaveBeenCalled()
    expect(rows()).toHaveLength(2)
  })

  // Sol à 80 m : la garde au sol arrête la caméra à 100 m, où 5 m restent regroupés.
  it('sur un relief, le menu suit la pastille à la hauteur du sol', () => {
    setup(15)
    vi.spyOn(engine.projection, 'sampleGroundHeightCached').mockReturnValue(1000)
    render([{ points: [marker('a'), marker('b')] }], { inseparable: 'list' })
    engine.camera.jumpTo(PARIS, 1200)
    engine.threeCamera.updateMatrixWorld()
    fire(chip(), 'click')
    engine.camera.jumpTo(north(50), 1200)
    engine.threeCamera.updateMatrixWorld()
    act(() => engine.listeners.forEach((fn) => fn()))
    // 50 m vus à 200 m sur 800 px et 60° : ~173 px (30 px depuis l'ellipsoïde).
    expect(shift()[1]).toBeGreaterThan(150)
  })

  it('sur un relief, liste dès le premier clic', () => {
    setup(15)
    vi.spyOn(engine.projection, 'sampleGroundHeightCached').mockReturnValue(80)
    const fly = vi.spyOn(engine.camera, 'flyTo')
    render([{ points: [marker('a'), marker('b', north(5))] }], { inseparable: 'list' })
    fire(chip(), 'click')
    expect(fly).not.toHaveBeenCalled()
    expect(rows()).toHaveLength(2)
  })

  it('au clavier, prend le focus à l’ouverture et le rend à la pastille', () => {
    setup(15)
    render([{ points: [marker('a'), marker('b')] }], { inseparable: 'list' })
    fire(chip(), 'keydown', { key: 'Enter' })
    expect(document.activeElement).toBe(rows()[0])
    fire(rows()[0]!, 'keydown', { key: 'ArrowDown' })
    expect(document.activeElement).toBe(rows()[1])
    fire(rows()[1]!, 'keydown', { key: 'Escape' })
    expect(rows()).toEqual([])
    expect(document.activeElement).toBe(chip())
    fire(chip(), 'keydown', { key: 'Enter' })
    fire(rows()[0]!, 'keydown', { key: 'Enter' })
    expect(rows()).toEqual([])
    expect(document.activeElement).toBe(chip())
    fire(chip(), 'keydown', { key: 'Enter', repeat: true })
    expect(rows()).toEqual([])
    fire(chip(), 'click')
    act(() => rows()[0]!.focus())
    fire(rows()[0]!, 'click')
    expect(document.activeElement).not.toBe(chip())
  })

  it('au clavier, garde le focus sur la même ligne quand les données bougent', () => {
    setup(15)
    const points = [marker('a'), marker('b'), marker('c')]
    render([{ points }], { inseparable: 'list' })
    fire(chip(), 'keydown', { key: 'Enter' })
    fire(rows()[0]!, 'keydown', { key: 'ArrowDown' })
    fire(rows()[1]!, 'keydown', { key: 'ArrowDown' })
    const third = rows()[2]!
    render([{ points: [...points] }], { inseparable: 'list' })
    act(() => engine.clusters.rows.itemsChanged())
    expect(document.activeElement).toBe(third)
    render([{ points: points.slice(1) }], { inseparable: 'list' })
    expect(rows()).toHaveLength(2)
    expect(document.activeElement).toBe(third)
    expect(rows()[1]).toBe(third)
  })

  // 200 m : séparables. 2 m : jamais, le zoom maximal en montre toujours moins que le rayon.
  it.each([18, 30])('zoome tant que le zoom sépare, liste sinon (maxZoom %i)', (maxZoom) => {
    setup(14)
    const fly = vi.spyOn(engine.camera, 'flyTo')
    render([{ points: [marker('a'), marker('b', north(200))] }], { inseparable: 'list', maxZoom })
    fire(chip(), 'click')
    expect(fly).toHaveBeenCalledOnce()
    expect(rows()).toEqual([])
    render([{ points: [marker('a'), marker('b', north(2))] }], { inseparable: 'list', maxZoom })
    fire(chip(), 'click')
    expect(fly).toHaveBeenCalledOnce()
    expect(rows()).toHaveLength(2)
  })

  it('au plus près, garde les markers à leur place et les liste', () => {
    setup(19)
    render([{ points: [marker('a'), marker('b')] }], { inseparable: 'list' })
    expect(engine.markers.visualNodeOf('a')?.memberIds).toHaveLength(2)
    fire(chip(), 'click')
    expect(rows()).toHaveLength(2)
  })

  // Le rond du milieu retient ses deux voisins, pourtant assez loin l'un de l'autre au plus près.
  it('trois markers en ligne : des zooms, puis la liste, jamais d’aller-retour', () => {
    setup(15)
    const fly = vi.spyOn(engine.camera, 'flyTo').mockImplementation((to) => {
      engine.camera.jumpTo({ ...PARIS, ...to }, to.altitude!)
      engine.threeCamera.updateMatrixWorld()
    })
    const points = [marker('m'), marker('n', north(4.5)), marker('s', north(-4.5))]
    render([{ points }], { inseparable: 'list' })
    for (let i = 0; i < 4 && rows().length === 0; i++) {
      fire(chip(), 'click')
      render([{ points: [...points] }], { inseparable: 'list' })
    }
    const altitudes = fly.mock.calls.map(([to]) => to.altitude!)
    expect(altitudes).toEqual([...altitudes].sort((a, b) => b - a))
    expect(rows()).toHaveLength(3)
  })

  it('un clic pour l’outil sélection referme la liste ouverte', () => {
    setup(15)
    render([{ points: [marker('a'), marker('b')] }], { inseparable: 'list' })
    fire(chip(), 'click')
    engine.selectables.consumer = { pick: vi.fn() } as unknown as typeof engine.selectables.consumer
    fire(chip(), 'click')
    expect(rows()).toEqual([])
  })

  it('au ras du sol, liste au lieu de zoomer', () => {
    setup(17, 'pedestrian')
    const fly = vi.spyOn(engine.camera, 'flyTo')
    render([{ points: [marker('a'), marker('b', north(15))] }], { inseparable: 'list', maxZoom: 18 })
    fire(chip(), 'click')
    expect(fly).not.toHaveBeenCalled()
    expect(rows()).toHaveLength(2)
  })

  it('par défaut rien ne change : zoom au clic, éventail au plus près', () => {
    setup(15)
    const fly = vi.spyOn(engine.camera, 'flyTo')
    render([{ points: [marker('a'), marker('b')] }], {})
    fire(chip(), 'click')
    expect(fly).toHaveBeenCalledOnce()
    expect(rows()).toEqual([])
    act(() => root.unmount())
    root = createRoot(container.lastElementChild!)
    setup(19)
    render([{ points: [marker('a'), marker('b')] }], {})
    expect(chip()).toBeNull()
  })
})

describe('marker mis en avant (`cluster.core`)', () => {
  const chosen = (points: MarkerData[], id: string) => ({
    points: points.filter((m) => m.id === id).map((m) => ({ ...m, new: true })),
    icon: () => '<svg id="choisi"/>',
    size: 60,
    cluster: { enabled: false, core: true },
  })
  const event = (id: string, position = PARIS): MarkerData => ({ ...marker(id, position), type: 'event' })
  const segments = () => [...container.querySelectorAll('.m3d-cluster-sat')].map((g) => g.textContent)
  const images = () => container.querySelectorAll('image')

  it('devient le centre de sa pastille ; l’anneau compte les autres', () => {
    const points = [event('e1'), event('e2', north(1)), marker('a1', north(2))]
    setup(17)
    render([{ points }, chosen(points, 'e1')], { inseparable: 'list' })

    expect(container.querySelectorAll('.m3d-cluster')).toHaveLength(1)
    expect(images()).toHaveLength(1)
    expect(decodeURIComponent(images()[0]!.getAttribute('href')!)).toContain('choisi')
    expect(segments()).toEqual(['1', '1'])
    expect(container.querySelectorAll('.m3d-marker-img')).toHaveLength(0)
    expect(container.querySelectorAll('.m3d-sonar')).toHaveLength(1)
  })

  it('le survol du centre n’est pas celui de la part, même d’un seul type', () => {
    const points = [event('e1'), event('e2', north(1))]
    setup(17)
    render([{ points }, chosen(points, 'e1')], { inseparable: 'list' })

    expect(container.querySelector<SVGElement>('.m3d-cluster-core')!.style.pointerEvents).toBe('')
  })

  it('seul de son type, il ne laisse aucune part vide', () => {
    const points = [event('e1'), marker('a1', north(1))]
    setup(17)
    render([{ points }, chosen(points, 'e1')], { inseparable: 'list' })

    expect(segments()).toEqual(['1'])
  })

  it('sous `coreMinZoom`, la pastille reste ordinaire : total au centre, tout est compté, rien par-dessus', () => {
    const points = [event('e1'), event('e2', north(1)), marker('a1', north(2))]
    const front = { ...chosen(points, 'e1'), cluster: { enabled: false, core: true, coreMinZoom: 18 } }
    setup(17)
    render([{ points }, front], { inseparable: 'list' })

    expect(images()).toHaveLength(0)
    expect(container.querySelector('.m3d-cluster-core')!.textContent).toBe('3')
    expect(segments().sort()).toEqual(['1', '2'])
    expect(container.querySelectorAll('.m3d-marker-img')).toHaveLength(0)
    expect(container.querySelectorAll('.m3d-sonar')).toHaveLength(0)

    render([{ points }, { ...front, cluster: { ...front.cluster, coreMinZoom: 16 } }], { inseparable: 'list' })
    expect(images()).toHaveLength(1)
  })

  it('franchir `coreMinZoom` redessine la pastille, même à regroupement égal', async () => {
    const points = [event('e1'), marker('a1', north(1))]
    setup(15)
    render([{ points }, { ...chosen(points, 'e1'), cluster: { enabled: false, core: true, coreMinZoom: 16 } }], {
      inseparable: 'list',
    })
    expect(images()).toHaveLength(0)

    engine.camera.jumpTo(PARIS, altitudeForZoom(17))
    engine.threeCamera.updateMatrixWorld()
    await act(async () => {
      engine.listeners.forEach((fn) => fn())
      await new Promise((done) => setTimeout(done, 200))
    })
    nodes()
    expect(images()).toHaveLength(1)
  })

  it('deux markers mis en avant dans une pastille : un au centre, l’autre dessiné par sa couche', () => {
    const points = [event('e1'), event('e2', north(1)), marker('a1', north(2))]
    const front = chosen(points, 'e1')
    setup(17)
    render([{ points }, { ...front, points: [...front.points, ...chosen(points, 'e2').points] }], {
      inseparable: 'list',
    })

    expect(images()).toHaveLength(1)
    expect(container.querySelectorAll('.m3d-marker-img')).toHaveLength(1)
  })

  it('hors pastille, sa couche le pose', () => {
    const points = [event('e1'), marker('a1', north(900))]
    setup(17)
    render([{ points }, chosen(points, 'e1')], { inseparable: 'list' })

    expect(container.querySelector('.m3d-cluster')).toBeNull()
    expect(container.querySelectorAll('.m3d-marker-img')).toHaveLength(1)
  })

  it('le choix retiré, la pastille reprend son total', () => {
    const points = [event('e1'), marker('a1', north(1))]
    setup(17)
    render([{ points }, chosen(points, 'e1')], { inseparable: 'list' })
    render([{ points }, chosen(points, 'autre')], { inseparable: 'list' })

    expect(images()).toHaveLength(0)
    expect(container.querySelector('.m3d-cluster-core')!.textContent).toBe('2')
  })
})
