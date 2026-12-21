import { BufferAttribute, BufferGeometry, LinearFilter, MathUtils, NoColorSpace, RepeatWrapping, Texture } from 'three'
import { DEG2RAD, TAU } from './math'

// Un `import()` par fichier : chacun devient un morceau à part du paquet, téléchargé seulement
// quand le ciel de nuit entre à l'écran. Sources et fabrication : `scripts/make-sky-assets.py`.

async function loadTexture(module: Promise<{ default: string }>): Promise<Texture> {
  const image = new Image()
  image.src = (await module).default
  // Décodée HORS du fil principal : posée brute, l'image se décoderait pendant une frame.
  await image.decode()
  const texture = new Texture(image)
  texture.colorSpace = NoColorSpace // le ciel se compose en couleurs d'écran
  texture.needsUpdate = true
  return texture
}

/** Face visible de la lune : couleur à gauche, pente du relief à droite. */
export const loadMoonMap = (): Promise<Texture> => loadTexture(import('./assets/moon.webp?inline'))

/** Voie lactée en coordonnées célestes : 0 h au centre, ascension droite croissante vers la gauche. */
export async function loadMilkyWay(): Promise<Texture> {
  const texture = await loadTexture(import('./assets/milky-way.webp?inline'))
  // Toujours agrandie à l'écran : les niveaux réduits ne serviraient pas, et leur choix saute au
  // raccord 0/360° — une ligne fine traversait le ciel.
  texture.generateMipmaps = false
  texture.minFilter = LinearFilter
  texture.wrapS = RepeatWrapping
  return texture
}

/** Étoiles visibles à l'œil nu, à leur vraie place : direction (repère équatorial), éclat, teinte. */
export async function loadStars(): Promise<BufferGeometry> {
  const packed = atob((await import('./assets/stars')).default)
  return starGeometry(Uint8Array.from(packed, (c) => c.charCodeAt(0)))
}

const STAR_BYTES = 6

/** Teinte d'une étoile selon son indice B-V : bleue (chaude) → blanche → orangée (froide). */
const TINTS = [
  [-0.4, 0.62, 0.74, 1],
  [0, 0.8, 0.87, 1],
  [0.4, 0.97, 0.97, 1],
  [0.7, 1, 0.94, 0.84],
  [1.1, 1, 0.82, 0.62],
  [2, 1, 0.66, 0.42],
] as const

function starGeometry(bytes: Uint8Array): BufferGeometry {
  const { lerp } = MathUtils
  const count = Math.floor(bytes.length / STAR_BYTES)
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength)
  const position = new Float32Array(count * 3)
  const color = new Float32Array(count * 3)
  const magnitude = new Float32Array(count)
  for (let i = 0; i < count; i++) {
    const at = i * STAR_BYTES
    const ra = (view.getUint16(at, true) / 65536) * TAU
    const dec = (view.getInt16(at + 2, true) / 32767) * 90 * DEG2RAD
    position.set([Math.cos(dec) * Math.cos(ra), Math.cos(dec) * Math.sin(ra), Math.sin(dec)], i * 3)
    magnitude[i] = view.getUint8(at + 4) / 30 - 2
    const bv = view.getUint8(at + 5) / 100 - 0.4
    let k = 1
    while (k < TINTS.length - 1 && TINTS[k]![0] < bv) k++
    const [a, b] = [TINTS[k - 1]!, TINTS[k]!]
    const t = (bv - a[0]) / (b[0] - a[0])
    color.set([lerp(a[1], b[1], t), lerp(a[2], b[2], t), lerp(a[3], b[3], t)], i * 3)
  }
  const geometry = new BufferGeometry()
  geometry.setAttribute('position', new BufferAttribute(position, 3))
  geometry.setAttribute('color', new BufferAttribute(color, 3))
  geometry.setAttribute('magnitude', new BufferAttribute(magnitude, 1))
  return geometry
}
