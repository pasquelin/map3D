import { describe, expect, it } from 'vitest'
import { DEG2RAD, RAD2DEG } from './math'
import { siderealAngle, sublunarPoint } from './moon'
import { subsolarPoint } from './sun'

/** Angle (degrés) entre la lune et le soleil vus du centre de la Terre. */
function elongation(iso: string): number {
  const date = new Date(iso)
  const [a, b] = [sublunarPoint(date), subsolarPoint(date)]
  const cos =
    Math.sin(a.lat * DEG2RAD) * Math.sin(b.lat * DEG2RAD) +
    Math.cos(a.lat * DEG2RAD) * Math.cos(b.lat * DEG2RAD) * Math.cos((a.lng - b.lng) * DEG2RAD)
  return Math.acos(cos) * RAD2DEG
}

// Les éclipses sont des repères sûrs : la lune y est exactement devant, ou à l'opposé du soleil.
describe('sublunarPoint', () => {
  it('devant le soleil pendant les éclipses solaires', () => {
    expect(elongation('2024-04-08T18:17:00Z')).toBeLessThan(2)
    expect(elongation('2026-08-12T17:46:00Z')).toBeLessThan(2)
  })

  it('à l’opposé du soleil pendant les éclipses lunaires', () => {
    expect(elongation('2025-03-14T06:59:00Z')).toBeGreaterThan(178)
    expect(elongation('2026-03-03T11:34:00Z')).toBeGreaterThan(178)
  })

  it('reste dans les bornes d’une coordonnée, à toute date', () => {
    for (let day = 0; day < 60; day++) {
      const p = sublunarPoint(new Date(Date.UTC(2026, 0, 1, day % 24) + day * 86_400_000))
      expect(Math.abs(p.lat)).toBeLessThan(29)
      expect(p.lng).toBeGreaterThanOrEqual(-180)
      expect(p.lng).toBeLessThan(180)
    }
  })
})

describe('siderealAngle', () => {
  it('donne l’heure sidérale de Greenwich des éphémérides', () => {
    // Meeus, « Astronomical Algorithms », ex. 12.a : 10 avril 1987, 0 h UTC → 13 h 10 min 46 s.
    expect(siderealAngle(new Date('1987-04-10T00:00:00Z'))).toBeCloseTo(197.693 - 360, 1)
  })
})
