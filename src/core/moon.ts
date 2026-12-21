// Position de la lune, pure et testable — même convention que `sun.ts` : le **point
// sublunaire** (lat/lng où la lune est au zénith), direction géocentrique indépendante du
// lieu regardé. La phase s'en déduit avec le soleil, sans calcul à part.

import type { LatLng } from '../shared'
import { DEG2RAD, normalizeLng, RAD2DEG } from './math'

/** Jours écoulés entre l'époque Unix et J2000 (1ᵉʳ janvier 2000, 12 h UTC). */
const J2000_DAYS = 10957.5

const daysSinceJ2000 = (date: Date): number => date.getTime() / 86_400_000 - J2000_DAYS

/**
 * Heure sidérale de Greenwich (degrés modulo 360, négatif avant 2000) : la rotation de la Terre
 * par rapport aux étoiles.
 */
export function siderealAngle(date: Date): number {
  return (280.46062 + 360.98564737 * daysSinceJ2000(date)) % 360
}

/**
 * Point sublunaire pour une date (UTC). Série réduite aux termes principaux (équation du
 * centre, évection, variation) : ~0,5° d'erreur, le diamètre apparent de la lune.
 */
export function sublunarPoint(date: Date): LatLng {
  const d = daysSinceJ2000(date)
  const sin = (deg: number) => Math.sin(deg * DEG2RAD)
  const cos = (deg: number) => Math.cos(deg * DEG2RAD)

  const anomaly = 134.963 + 13.064993 * d
  const elongation = 297.85 + 12.190749 * d
  // Longitude et latitude écliptiques (degrés).
  const lon =
    218.316 + 13.176396 * d + 6.289 * sin(anomaly) + 1.274 * sin(2 * elongation - anomaly) + 0.658 * sin(2 * elongation)
  const lat = 5.128 * sin(93.272 + 13.22935 * d)

  // Écliptique → équatorial, puis rotation de la Terre (temps sidéral de Greenwich).
  const tilt = 23.439
  const x = cos(lat) * cos(lon)
  const y = cos(tilt) * cos(lat) * sin(lon) - sin(tilt) * sin(lat)
  const z = sin(tilt) * cos(lat) * sin(lon) + cos(tilt) * sin(lat)
  return { lat: Math.asin(z) * RAD2DEG, lng: normalizeLng(Math.atan2(y, x) * RAD2DEG - siderealAngle(date)) }
}
