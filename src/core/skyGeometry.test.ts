import { describe, expect, it } from 'vitest'
import { RAD2DEG } from './math'
import { daylight, horizonDip } from './skyGeometry'

describe('horizonDip', () => {
  it('vaut 0 au sol et croît avec l’altitude', () => {
    expect(horizonDip(0, 6_371_000)).toBe(0)
    expect(horizonDip(-5, 6_371_000)).toBe(0)
    expect(Math.asin(horizonDip(90_000, 6_371_000)) * RAD2DEG).toBeCloseTo(9.6, 1)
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
