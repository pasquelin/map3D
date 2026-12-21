import { describe, expect, it } from 'vitest'
import { defaultTheme } from '../../theme/defaultTheme'
import { rowMenuPosition } from './rowMenuPosition'

const at = (left: number, top: number, width: number, height: number): Element => {
  const el = document.createElement('div')
  el.getBoundingClientRect = () => new DOMRect(left, top, width, height)
  return el
}

describe('rowMenuPosition', () => {
  const { rowMenuW } = defaultTheme.sizing
  const { edge, rowMenuGap } = defaultTheme.spacing
  const root = at(100, 50, 1000, 600)

  it('aligne le menu sur le bord droit du bouton, juste dessous, dans le repère de la carte', () => {
    const pos = rowMenuPosition(root, at(600, 200, 20, 20), defaultTheme)
    expect(pos).toEqual({ left: 520 - rowMenuW, top: 170 + rowMenuGap })
  })

  it('reste dans la carte quand le bouton touche un bord', () => {
    expect(rowMenuPosition(root, at(100, 200, 20, 20), defaultTheme).left).toBe(edge)
    expect(rowMenuPosition(root, at(1090, 200, 20, 20), defaultTheme).left).toBe(1000 - rowMenuW - edge)
  })
})
