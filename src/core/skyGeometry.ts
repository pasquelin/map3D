import { clamp, smoothstep } from './math'

/** Sinus de l'angle dont l'horizon s'abaisse sous l'horizontale locale à `altitude` (m). */
export function horizonDip(altitude: number, earthRadius: number): number {
  const ratio = earthRadius / (earthRadius + Math.max(0, altitude))
  return Math.sqrt(1 - ratio * ratio)
}

/**
 * Angle (rad) entre une direction, donnée par le sinus de sa hauteur, et l'horizon VISIBLE. En angle,
 * pas en sinus : de loin, l'écart des sinus s'écrase et un astre derrière la Terre passerait pour levé.
 */
export function clearance(height: number, dip: number): number {
  return Math.asin(clamp(height, -1, 1)) + Math.asin(clamp(dip, 0, 1))
}

/**
 * L'horizon entre-t-il dans le cadre ? Vue de dessus, tout l'écran est du sol : le ciel n'a pas
 * à être calculé. `viewHeight` = sinus de l'élévation du regard ; angles d'ouverture en radians.
 */
export function horizonInView(viewHeight: number, fovY: number, aspect: number, dip: number): boolean {
  // Demi-DIAGONALE du cadre : le coin est le premier à atteindre l'horizon, quel que soit le roulis.
  const halfDiagonal = Math.atan(Math.tan(fovY / 2) * Math.hypot(1, aspect))
  return clearance(viewHeight, dip) + halfDiagonal > -0.02
}

/** Part de jour (0 = nuit, 1 = jour) pour un soleil à `sunHeight` (sinus de son élévation). */
export function daylight(sunHeight: number): number {
  // Nuit pleine à 12° sous l'horizon ; ciel encore opaque jusqu'à 4° sous l'horizon (les
  // premières étoiles percent après le coucher, pas pendant).
  return smoothstep(-0.21, -0.07, sunHeight)
}
