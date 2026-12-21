import { Color, Vector3 } from 'three'
import { describe, expect, it } from 'vitest'
import { DEG2RAD } from './math'
import { tintHaze } from './skyHaze'

const DAY = '#c4d6e4'
const up = new Vector3(0, 0, 1)
const north = new Vector3(0, 1, 0)
const south = new Vector3(0, -1, 0)
/** Soleil au nord, à la hauteur donnée. */
const sunAt = (deg: number) => new Vector3(0, Math.cos(deg * DEG2RAD), Math.sin(deg * DEG2RAD))

function haze(sunDeg: number, view = north, sunset = 1, glow = 1): Color {
  const c = new Color(DAY)
  tintHaze(c, sunAt(sunDeg), up, view, sunset, glow)
  return c
}

describe('tintHaze', () => {
  it('garde la teinte du thème en plein jour', () => {
    expect(haze(45).getHexString()).toBe(new Color(DAY).getHexString())
  })

  it('devient sombre la nuit, même sans couleurs de coucher', () => {
    for (const sunset of [0, 1]) {
      const c = haze(-40, north, sunset)
      expect(Math.max(c.r, c.g, c.b)).toBeLessThan(0.1)
    }
  })

  it('au coucher, orange face au soleil et bleutée à l’opposé', () => {
    const front = haze(0)
    const back = haze(0, south)
    expect(front.r).toBeGreaterThan(front.b * 2)
    expect(back.b).toBeGreaterThan(back.r)
  })

  it('au crépuscule, même teinte que l’horizon du ciel (mélanges en couleurs d’écran)', () => {
    for (const [deg, r, g, b] of [
      [-6, 211, 107, 62],
      [-8, 135, 76, 60],
      [-10, 59, 47, 59],
    ] as const) {
      const c = haze(deg).convertLinearToSRGB()
      for (const [got, want] of [
        [c.r, r],
        [c.g, g],
        [c.b, b],
      ] as const)
        expect(Math.abs(got * 255 - want)).toBeLessThan(3)
    }
  })

  it('reste finie en regardant droit en l’air ou soleil au zénith', () => {
    for (const c of [haze(-2, up), haze(90, up)]) expect(Number.isFinite(c.r + c.g + c.b)).toBe(true)
  })
})
