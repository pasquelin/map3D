import { act, createElement } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import type { PluginField } from '../../plugins/types'
import { PluginConfigControls } from './PluginConfigControls'

const schema: PluginField[] = [{ key: 'rayon', label: 'Rayon', type: 'number', default: 10, min: 0, max: 100 }]

describe('PluginConfigControls — réglage numérique', () => {
  let root: Root
  let container: HTMLDivElement
  const onChange = vi.fn()
  const field = () => container.querySelector<HTMLInputElement>('input[type="number"]')!

  /** Passe par le setter natif : React ignore une valeur posée par le sien. */
  const type = (value: string) =>
    act(() => {
      Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')!.set!.call(field(), value)
      field().dispatchEvent(new Event('input', { bubbles: true }))
    })
  const leave = () => act(() => void field().dispatchEvent(new FocusEvent('focusout', { bubbles: true })))

  beforeEach(() => {
    ;(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true
    onChange.mockClear()
    container = document.createElement('div')
    document.body.appendChild(container)
    root = createRoot(container)
    act(() => root.render(createElement(PluginConfigControls, { schema, config: { rayon: 10 }, onChange })))
  })
  afterEach(() => {
    act(() => root.unmount())
    container.remove()
  })

  it('transmet une valeur valide dès la frappe', () => {
    type('42')
    expect(onChange).toHaveBeenCalledWith({ rayon: 42 })
  })

  it("ne réécrit pas à la sortie une valeur que l'hôte a changée entre-temps", () => {
    type('42')
    onChange.mockClear()
    act(() => root.render(createElement(PluginConfigControls, { schema, config: { rayon: 80 }, onChange })))
    leave()
    expect(onChange).not.toHaveBeenCalled()
    expect(field().value).toBe('80')
  })

  it('ne transmet rien quand le champ est vidé, et réaffiche la valeur à la sortie', () => {
    type('')
    expect(field().value).toBe('')
    leave()
    expect(onChange).not.toHaveBeenCalled()
    expect(field().value).toBe('10')
  })

  it('ramène une saisie hors bornes à la sortie du champ', () => {
    type('5000')
    expect(onChange).not.toHaveBeenCalled()
    leave()
    expect(onChange).toHaveBeenCalledExactlyOnceWith({ rayon: 100 })
  })

  it('nomme les deux contrôles pour un lecteur d’écran', () => {
    const names = Array.from(container.querySelectorAll('input'), (el) => el.getAttribute('aria-label'))
    expect(names).toEqual(['Rayon', 'Rayon'])
  })
})
