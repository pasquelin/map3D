import { DEG2RAD } from './math'
import { describe, expect, it } from 'vitest'
import { loadStars } from './skyAssets'

describe('loadStars', () => {
  it('rend les étoiles du catalogue, la plus vive d’abord : Sirius, à sa place', async () => {
    const stars = await loadStars()
    expect(stars.getAttribute('position').count).toBe(6331)
    expect(stars.getAttribute('magnitude').getX(0)).toBeCloseTo(-1.46, 1)
    // Sirius : ascension droite 101,29°, déclinaison -16,72°.
    const p = stars.getAttribute('position')
    expect(p.getZ(0)).toBeCloseTo(Math.sin(-16.72 * DEG2RAD), 3)
    expect(Math.atan2(p.getY(0), p.getX(0)) / DEG2RAD).toBeCloseTo(101.29, 1)
  })

  it('teinte Bételgeuse en orangé et Rigel en bleuté', async () => {
    const stars = await loadStars()
    const [p, c] = [stars.getAttribute('position'), stars.getAttribute('color')]
    const near = (ra: number, dec: number) => {
      for (let i = 0; i < 40; i++) {
        const lng = Math.atan2(p.getY(i), p.getX(i)) / DEG2RAD
        if (Math.abs(lng - ra) < 0.1 && Math.abs(Math.asin(p.getZ(i)) / DEG2RAD - dec) < 0.1) return i
      }
      throw new Error('étoile absente')
    }
    const [betelgeuse, rigel] = [near(88.79, 7.41), near(78.63, -8.2)]
    expect(c.getX(betelgeuse)).toBeGreaterThan(c.getZ(betelgeuse))
    expect(c.getZ(rigel)).toBeGreaterThan(c.getX(rigel))
  })
})
