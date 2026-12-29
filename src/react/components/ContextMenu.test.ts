import { act, createElement } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import { defaultConfig } from '../../config/defaultConfig'
import type { MenuItem } from '../../menu'
import { ConfigContext } from '../context'
import { ContextMenu } from './ContextMenu'

let root: Root
let container: HTMLElement
beforeEach(() => {
  vi.stubGlobal(
    'ResizeObserver',
    class {
      observe() {}
      disconnect() {}
    },
  )
  container = document.body.appendChild(document.createElement('div'))
  root = createRoot(container)
})
afterEach(() => {
  act(() => root.unmount())
  container.remove()
  vi.unstubAllGlobals()
})

const show = (items: MenuItem[]) =>
  act(() =>
    root.render(
      createElement(
        ConfigContext.Provider,
        { value: defaultConfig },
        createElement(ContextMenu, { items, onClose: () => {}, autoFocus: true }),
      ),
    ),
  )
const sub = () => [...container.querySelectorAll<HTMLElement>('.m3d-menu-sub [role="menuitem"]')]
const press = (key: string) =>
  act(() => {
    document.activeElement!.dispatchEvent(new KeyboardEvent('keydown', { key, bubbles: true }))
  })
const parent = (children: MenuItem[]): MenuItem => ({ id: 'calls', label: 'Appels', children })

it('un sous-menu ouvert suit les données, reste sous sa ligne et se ferme avec elle', () => {
  const old = vi.fn()
  show([parent([{ label: 'Appeler', onSelect: old }])])
  press('ArrowRight')
  expect(document.activeElement).toBe(sub()[0])

  show([{ label: 'Nouveau' }, parent([{ label: 'Appeler', disabled: true, onSelect: old }])])
  expect(sub()[0]!.closest('[aria-expanded="true"]')!.textContent).toContain('Appels')
  act(() => sub()[0]!.click())
  expect(old).not.toHaveBeenCalled()

  show([{ label: 'Nouveau' }])
  expect(sub()).toEqual([])
  expect(document.activeElement!.textContent).toBe('Nouveau')
})
