import { describe, expect, it } from 'vitest'
import { DEG2RAD, RAD2DEG } from './math'
import { daylight, horizonDip, horizonInView } from './skyGeometry'

describe('horizonDip', () => {
  it('vaut 0 au sol et croît avec l’altitude', () => {
    expect(horizonDip(0, 6_371_000)).toBe(0)
    expect(horizonDip(-5, 6_371_000)).toBe(0)
    expect(Math.asin(horizonDip(90_000, 6_371_000)) * RAD2DEG).toBeCloseTo(9.6, 1)
  })
})

describe('horizonInView', () => {
  const fov = 60 * DEG2RAD
  const looking = (deg: number) => Math.sin(deg * DEG2RAD)

  it('faux en vue de dessus, vrai vers l’horizon et vers le ciel', () => {
    expect(horizonInView(looking(-90), fov, 1.6, 0)).toBe(false)
    expect(horizonInView(looking(-10), fov, 1.6, 0)).toBe(true)
    expect(horizonInView(looking(80), fov, 1.6, 0)).toBe(true)
  })

  it('tient compte des coins du cadre et de l’horizon abaissé en altitude', () => {
    expect(horizonInView(looking(-45), fov, 1.6, 0)).toBe(true) // demi-diagonale : 47,5°
    expect(horizonInView(looking(-50), fov, 1.6, 0)).toBe(false)
    expect(horizonInView(looking(-50), fov, 1.6, looking(10))).toBe(true)
    expect(horizonInView(looking(-60), fov, 1.6, looking(10))).toBe(false)
  })
})

describe('daylight', () => {
  it('jour plein au-dessus de l’horizon, nuit pleine sous le crépuscule', () => {
    expect(daylight(0.5)).toBe(1)
    expect(daylight(0)).toBe(1)
    expect(daylight(-0.14)).toBeCloseTo(0.5, 6)
    expect(daylight(-0.5)).toBe(0)
  })
})
