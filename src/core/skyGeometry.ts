import { smoothstep } from './math'

/** Sinus de l'angle dont l'horizon s'abaisse sous l'horizontale locale à `altitude` (m). */
export function horizonDip(altitude: number, earthRadius: number): number {
  const ratio = earthRadius / (earthRadius + Math.max(0, altitude))
  return Math.sqrt(1 - ratio * ratio)
}

/** Part de jour (0 = nuit, 1 = jour) pour un soleil à `sunHeight` (sinus de son élévation). */
export function daylight(sunHeight: number): number {
  // Nuit pleine à 12° sous l'horizon ; ciel encore opaque jusqu'à 4° sous l'horizon (les
  // premières étoiles percent après le coucher, pas pendant).
  return smoothstep(-0.21, -0.07, sunHeight)
}
