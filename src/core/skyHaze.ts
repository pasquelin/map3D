import { Color } from 'three'
import type { Vector3 } from 'three'
import { smoothstep } from './math'
import { HORIZON, SUNSET } from './Sky'
import { daylight } from './skyGeometry'

// Composantes d'ÉCRAN, sans conversion : le shader du ciel mélange ces teintes en sRGB. En
// linéaire, la brume du crépuscule sortait plus claire que l'horizon.
const color = ([r, g, b]: readonly [number, number, number]) => new Color().setRGB(r, g, b)

const goldenFront = color(HORIZON.goldenFront)
const goldenBack = color(HORIZON.goldenBack)
const duskFront = color(HORIZON.duskFront)
const duskBack = color(HORIZON.duskBack)
const night = color(HORIZON.night)
const front = new Color()
const back = new Color()

/**
 * Accorde la brume lointaine à l'horizon que peint `Sky` dans la direction du regard. `haze`
 * arrive à sa teinte de jour (`theme.globe.hazeColor`) et ressort à celle de l'heure ; plein
 * jour, elle ne change pas. Une brume restée claire dessinait une barre pâle sur la nuit.
 *
 * Appelée à chaque frame : aucune allocation.
 */
export function tintHaze(
  haze: Color,
  sun: Vector3,
  up: Vector3,
  view: Vector3,
  sunset: number,
  nightGlow: number,
): void {
  const sunHeight = sun.dot(up)
  const amount = (1 - smoothstep(SUNSET.amount[0], SUNSET.amount[1], sunHeight)) * sunset
  const dark = 1 - daylight(sunHeight)
  if (amount <= 0 && dark <= 0) return
  haze.convertLinearToSRGB()
  if (amount > 0) {
    const viewHeight = view.dot(up)
    const flat = Math.sqrt(Math.max(1e-8, (1 - viewHeight * viewHeight) * (1 - sunHeight * sunHeight)))
    const facing = 0.5 + (0.5 * (view.dot(sun) - viewHeight * sunHeight)) / flat
    const toward = smoothstep(SUNSET.toward[0], SUNSET.toward[1], facing)
    const golden = smoothstep(SUNSET.golden[0], SUNSET.golden[1], sunHeight)
    front.lerpColors(duskFront, goldenFront, golden)
    back.lerpColors(duskBack, goldenBack, golden).lerp(front, toward)
    haze.lerp(back, amount)
  }
  if (dark > 0) haze.lerp(front.copy(night).multiplyScalar(nightGlow), dark)
  haze.convertSRGBToLinear()
}
