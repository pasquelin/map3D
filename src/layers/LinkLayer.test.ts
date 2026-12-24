import * as THREE from 'three'
import { describe, expect, it, vi } from 'vitest'
import type { FrameContext } from '../core/Layer'
import type { Projection } from '../core/Projection'
import type { LatLng } from '../shared'
import { LinkLayer, type LinkVisual } from './LinkLayer'

/** Sol plat, 1° = 100 km : seul compte ici ce qui tombe dans le cadre et ce qui est rééchantillonné. */
const setup = () => {
  const toWorld = (p: LatLng, out: THREE.Vector3, h = 0) => out.set(p.lng * 1e5, h, -p.lat * 1e5)
  const resolveAnchorHeight = vi.fn((_p: LatLng): number | null => 0)
  const projection = {
    isReady: () => true,
    surfaceFallbackHeight: 0,
    resolveAnchorHeight,
    metersPerPixel: () => 1,
    latLngToWorld: toWorld,
    getENUAxes: (p: LatLng, o: THREE.Vector3, e: THREE.Vector3, n: THREE.Vector3, u: THREE.Vector3, h: number) => {
      toWorld(p, o, h)
      e.set(1, 0, 0)
      n.set(0, 0, -1)
      u.set(0, 1, 0)
    },
    enuBasis: (o: THREE.Vector3, _e: unknown, _n: unknown, _u: unknown, out = new THREE.Matrix4()) =>
      out.makeTranslation(o),
  } as unknown as Projection
  const layer = new LinkLayer(new THREE.Scene(), projection, document.createElement('div'), {
    renderOrder: 1,
    casingWidth: 0,
    casingColor: '#000',
    hoverDarken: 1,
  })
  const camera = new THREE.PerspectiveCamera(50, 1, 1, 1e5)
  camera.position.set(0, 1000, 0)
  camera.lookAt(0, 0, 0)
  camera.updateMatrixWorld()
  const invalidate = vi.fn()
  const tick = () =>
    (layer as unknown as { onUpdate(c: FrameContext): void }).onUpdate({
      camera,
      dt: 0.016,
      invalidate,
    } as unknown as FrameContext)
  return { layer, tick, invalidate, resolveAnchorHeight }
}
const link = (from: LatLng, to: LatLng): LinkVisual => ({
  id: 'l',
  label: null,
  points: [from, to],
  color: '#f00',
  width: 2,
  opacity: 1,
  dash: { length: 8, gap: 4, speed: 10, gapOpacity: 0 },
})

describe('LinkLayer — rendu à la demande', () => {
  it('un pointillé hors cadre laisse la carte dormir', () => {
    const { layer, tick, invalidate } = setup()
    layer.setLinks([link({ lat: 5, lng: 5 }, { lat: 5.001, lng: 5 })])
    tick()
    expect(invalidate).not.toHaveBeenCalled()
  })

  it('un pointillé qui TRAVERSE le cadre l’anime, même si ses deux bouts sont dehors', () => {
    const { layer, tick, invalidate } = setup()
    layer.setLinks([link({ lat: 0, lng: -1 }, { lat: 0, lng: 1 })])
    tick()
    expect(invalidate).toHaveBeenCalledTimes(1)
  })

  it('une ancre déplacée reprend la hauteur du sol à son nouveau point, et elle seule', () => {
    const { layer, resolveAnchorHeight } = setup()
    const to = { lat: 0.001, lng: 0 }
    layer.setLinks([link({ lat: 0, lng: 0 }, to)])
    resolveAnchorHeight.mockClear()
    layer.setLinks([link({ lat: 0, lng: 0.002 }, to)])
    expect(resolveAnchorHeight).toHaveBeenCalledTimes(1)
    resolveAnchorHeight.mockClear()
    layer.setLinks([link({ lat: 0, lng: 0.002 }, { lat: 0.002, lng: 0 })])
    expect(resolveAnchorHeight).not.toHaveBeenCalled()
  })
})
