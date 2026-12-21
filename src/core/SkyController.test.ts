import * as THREE from 'three'
import { describe, expect, it, vi } from 'vitest'
import { skyDefaults } from '../config/defaults/sky'
import type { Projection } from './Projection'
import { Sky } from './Sky'
import { SkyController } from './SkyController'

vi.mock('./skyAssets', () => ({
  loadStars: () => Promise.reject(new Error('hors ligne')),
  loadMilkyWay: () => Promise.reject(new Error('hors ligne')),
  loadMoonMap: () => Promise.reject(new Error('hors ligne')),
}))

const RADIUS = 6_371_000
/** Au-dessus de `fade.start` : l'atmosphère a disparu. */
const ALTITUDE = 9_000_000
/** Soleil et lune tous deux vers +X : la carte de la lune ne charge pas, seul le soleil compte. */
const projection = { worldNormal: (_: unknown, out: THREE.Vector3) => out.set(1, 0, 0) } as unknown as Projection

function skyAt(position: THREE.Vector3): Sky {
  const scene = new THREE.Scene()
  const camera = new THREE.PerspectiveCamera(60, 1.5)
  camera.position.copy(position).setLength(RADIUS + ALTITUDE)
  camera.lookAt(0, 0, 0)
  camera.updateMatrixWorld()
  const controller = new SkyController(scene, camera, projection, new THREE.Color(), () => {})
  controller.applySky(skyDefaults)
  controller.update(skyDefaults, { lat: 0, lng: 0, altitude: ALTITUDE, heading: 0, tilt: 0 })
  return scene.children.find((child): child is Sky => child instanceof Sky)!
}

describe('SkyController depuis l’espace', () => {
  it('peint encore le soleil quand l’atmosphère a disparu', () => {
    // Soleil 30° sous l'horizontale locale, mais au-dessus de l'horizon visible (−65° à 9 000 km).
    const sky = skyAt(new THREE.Vector3(-0.5, 0, Math.sqrt(0.75)))
    expect(sky.uniforms.opacity.value).toBe(0)
    expect(sky.visible).toBe(true)
  })

  it('ne peint rien quand la Terre cache le soleil', () => {
    expect(skyAt(new THREE.Vector3(-1, 0, 0)).visible).toBe(false)
  })

  it('éblouit face au soleil, pas quand la Terre le cache', () => {
    const veil = (sky: Sky) => sky.material.uniforms.sunVeil?.value
    expect(veil(skyAt(new THREE.Vector3(-0.5, 0, Math.sqrt(0.75))))).toBe(1)
    expect(veil(skyAt(new THREE.Vector3(-1, 0, 0)))).toBe(0)
  })
})
