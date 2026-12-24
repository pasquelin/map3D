import { act, createElement, type ReactNode, useMemo } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { CatalogRegistry } from '../catalog/registry'
import { CatalogStore } from '../catalog/store'
import type { CatalogSource } from '../catalog/types'
import { defaultConfig } from '../config/defaultConfig'
import { DragRegistry } from '../core/DragRegistry'
import type { MapEngine } from '../core/MapEngine'
import { TemplateRegistry } from '../core/templates/TemplateRegistry'
import type { TemplateProvider } from '../core/templates/TemplateProvider'
import { defaultTheme } from '../theme/defaultTheme'
import { Confirm } from './components/Confirm'
import { Dropdown, DropdownProvider, useYieldsToDropdown } from './components/Dropdown'
import { DragOverlay } from './components/DragOverlay'
import { MapContext } from './context'
import { useCatalogHost } from './hooks/useCatalog'
import { useDraggable } from './hooks/useDraggable'
import { useSpacePan } from './hooks/useSpacePan'
import { type TemplatesView, useTemplates } from './hooks/useTemplates'

// Ce qui reste quand un composant s'en va : écouteurs globaux, état partagé, requêtes.
// Le moteur est réduit aux registres que ces composants lisent — aucun WebGL ici.
const makeEngine = () => {
  let mode = 'pan'
  return {
    drag: new DragRegistry(),
    catalog: new CatalogRegistry(),
    catalogState: new CatalogStore(),
    templates: new TemplateRegistry(null),
    invalidate: vi.fn(),
    setDrawingSuspended: vi.fn(),
    getDragMode: () => mode,
    setDragMode: (m: string) => {
      mode = m
    },
  }
}

let engine: ReturnType<typeof makeEngine>
let container: HTMLElement
let overlay: HTMLElement
let root: Root
/** Écouteurs `window` posés et non retirés. */
let live: number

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
  localStorage.clear()
  engine = makeEngine()
  container = document.createElement('div')
  container.className = 'm3d-root'
  overlay = document.createElement('div')
  const host = document.createElement('div')
  container.append(overlay, host)
  document.body.append(container)
  root = createRoot(host)
  const seen = new Set<string>()
  const ids = new WeakMap<object, number>()
  let n = 0
  const key = (type: string, fn: unknown, o: unknown) => {
    const f = fn as object
    if (!ids.has(f)) ids.set(f, ++n)
    return `${type}:${ids.get(f)}:${typeof o === 'boolean' ? o : !!(o as AddEventListenerOptions | undefined)?.capture}`
  }
  live = 0
  const track = (verb: 'addEventListener' | 'removeEventListener', note: (k: string) => void) => {
    const real = window[verb].bind(window) as (t: string, f: unknown, o?: unknown) => void
    const spy = (type: string, fn: unknown, o?: unknown) => {
      note(key(type, fn, o))
      live = seen.size
      real(type, fn, o)
    }
    vi.spyOn(window, verb).mockImplementation(spy as never)
  }
  track('addEventListener', (k) => seen.add(k))
  track('removeEventListener', (k) => seen.delete(k))
})
afterEach(() => {
  act(() => root.unmount())
  container.remove()
  vi.restoreAllMocks()
  vi.unstubAllGlobals()
})

function Shell({ children }: { children?: ReactNode }) {
  const value = useMemo(() => ({ engine: engine as unknown as MapEngine, overlay, theme: defaultTheme }), [])
  return createElement(MapContext.Provider, { value }, children)
}
const render = (...children: ReactNode[]) => act(() => root.render(createElement(Shell, null, ...children)))
const fire = (target: EventTarget, type: string, init: Record<string, unknown> = {}) =>
  act(() => {
    target.dispatchEvent(Object.assign(new Event(type, { bubbles: true, cancelable: true }), init))
  })
const settle = () => act(async () => void (await new Promise((r) => setTimeout(r, 0))))

describe('useDraggable', () => {
  const Item = () => createElement('i', { id: 'item', ...useDraggable({ payload: { type: 't', id: 1 } }) })

  it('ne laisse aucun écouteur quand un second doigt se pose avant le relâchement', () => {
    engine.drag.registerZone('z', { onDrop: () => {} })
    render(createElement(Item))
    const before = live
    const el = container.querySelector('#item')!
    fire(el, 'pointerdown', { button: 0, clientX: 0, clientY: 0 })
    fire(el, 'pointerdown', { button: 0, clientX: 5, clientY: 5 })
    fire(window, 'pointerup')
    expect(live).toBe(before)
  })

  it('un geste volé par le navigateur efface le fantôme', () => {
    render(createElement(DragOverlay))
    act(() => engine.drag.begin({ type: 't', id: 1 }, 'x', 0, 0))
    expect(container.classList.contains('m3d-dragging')).toBe(true)
    fire(window, 'pointercancel')
    expect(engine.drag.active).toBeNull()
    expect(container.classList.contains('m3d-dragging')).toBe(false)
  })
})

describe('Dropdown', () => {
  const Probe = () => createElement('b', { id: 'probe' }, String(useYieldsToDropdown()))
  const tree = (shown: boolean) =>
    createElement(
      DropdownProvider,
      null,
      shown ? createElement(Dropdown, { label: 'menu', children: () => 'contenu' }) : null,
      createElement(Probe),
    )

  it('rend la place quand il se démonte ouvert', () => {
    render(tree(true))
    act(() => container.querySelector<HTMLElement>('button[aria-label="menu"]')!.click())
    expect(container.querySelector('#probe')!.textContent).toBe('true')
    render(tree(false))
    expect(container.querySelector('#probe')!.textContent).toBe('false')
    expect(container.classList.contains('m3d-dropdown-open')).toBe(false)
  })
})

describe('Confirm', () => {
  it('Entrée sur « Annuler » ne confirme pas', () => {
    const onConfirm = vi.fn()
    render(createElement(Confirm, { message: 'm', confirmLabel: 'ok', cancelLabel: 'non', onConfirm, onCancel() {} }))
    fire(container.querySelector('.m3d-confirm-cancel')!, 'keydown', { key: 'Enter' })
    expect(onConfirm).not.toHaveBeenCalled()
    fire(window, 'keydown', { key: 'Enter' })
    expect(onConfirm).toHaveBeenCalledTimes(1)
  })
})

describe('useSpacePan', () => {
  const onHold = vi.fn()
  let armed = true
  const Tool = () => {
    useSpacePan(engine as unknown as MapEngine, overlay, { canHold: () => armed, onHold })
    return null
  }
  const press = (type: string, init: Record<string, unknown>) => fire(window, type, init)

  it('gèle l’outil, tourne avec Maj, puis rend le mode d’origine', () => {
    render(createElement(Tool))
    press('keydown', { code: 'Space', key: ' ' })
    expect(onHold).toHaveBeenLastCalledWith(true)
    press('keydown', { key: 'Shift' })
    expect(engine.getDragMode()).toBe('rotate')
    press('keyup', { code: 'Space', key: ' ' })
    expect(engine.getDragMode()).toBe('pan')
    expect(onHold).toHaveBeenLastCalledWith(false)
  })

  it('ne prend rien sans outil armé, et relâche tout au démontage', () => {
    armed = false
    render(createElement(Tool))
    press('keydown', { code: 'Space', key: ' ' })
    expect(container.classList.contains('m3d-space-pan')).toBe(false)
    armed = true
    press('keydown', { code: 'Space', key: ' ' })
    expect(container.classList.contains('m3d-space-pan')).toBe(true)
    render()
    expect(container.classList.contains('m3d-space-pan')).toBe(false)
    expect(engine.setDrawingSuspended).toHaveBeenLastCalledWith(false)
  })
})

describe('useCatalogHost — restauration', () => {
  const Host = () => {
    useCatalogHost()
    return null
  }
  const KEY = defaultConfig.data.storageKeys.catalog
  const seed = () => {
    const s = new CatalogStore()
    s.configure({ selection: KEY, settings: 'réglages', persistDebounceMs: 0 })
    s.markSelected('zones:1')
    s.flushPersist()
  }
  const zones = (geometry: CatalogSource['id'] | (() => Promise<unknown>)) =>
    ({ id: 'zones', label: 'Zones', icon: '', load: async () => ({ items: [] }), geometry }) as unknown as CatalogSource
  const shape = { id: 'a', kind: 'circle', center: { lat: 0, lng: 0 }, radiusMeters: 1 }

  it('attend un plugin inscrit après le montage au lieu de perdre sa sélection', async () => {
    seed()
    render(createElement(Host))
    await settle()
    expect(engine.catalogState.selection()).toEqual(['zones:1'])
    act(() => void engine.catalog.register(zones(async () => [shape])))
    await settle()
    expect(engine.catalogState.shapes()).toHaveLength(1)
  })

  it('un démontage pendant le chargement garde la sélection', async () => {
    seed()
    engine.catalog.register(zones(() => new Promise((_r, reject) => setTimeout(() => reject(new Error('coupé')), 1))))
    render(createElement(Host))
    render()
    await act(async () => void (await new Promise((r) => setTimeout(r, 10))))
    expect(engine.catalogState.selection()).toEqual(['zones:1'])
    expect(engine.catalogState.pendingRestores()).toEqual(['zones:1'])
  })
})

describe('useTemplates', () => {
  it('publie l’échec d’une opération, et l’efface à la suivante', async () => {
    const seen = vi.fn<(view: TemplatesView) => void>()
    const view = () => seen.mock.lastCall![0]
    let down = true
    const provider = {
      list: async () => [],
      remove: async () => {
        if (down) throw new Error('réseau')
      },
    } as unknown as TemplateProvider
    const Host = () => {
      seen(useTemplates({ provider }))
      return null
    }
    render(createElement(Host))
    await settle()
    await act(async () => void (await expect(view().remove('x')).rejects.toThrow('réseau')))
    expect(view().failed).toBe(true)
    down = false
    await act(async () => void (await view().remove('x')))
    expect(view().failed).toBe(false)
  })
})
