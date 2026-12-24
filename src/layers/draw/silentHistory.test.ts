import * as THREE from 'three'
import { describe, expect, it, vi } from 'vitest'
import { Projection } from '../../core/Projection'
import { DrawLayer, type NewShape } from '../DrawLayer'

const makeLayer = () =>
  new DrawLayer(new THREE.Group(), new Projection(), document.createElement('div'), {
    color: '#3388ff',
    width: 2,
    fillOpacity: 0.3,
  })

const shape = (id: string, lat = 48): NewShape => ({
  id,
  kind: 'polygon',
  style: { color: '#3388ff', width: 2, fillOpacity: 0.3 },
  points: [
    { lat, lng: 2 },
    { lat: lat + 1, lng: 2 },
    { lat, lng: 3 },
  ],
})
const silent = { silent: true }
const ids = (l: DrawLayer) =>
  l
    .getShapes()
    .map((s) => s.id)
    .sort()
const lat = (l: DrawLayer, id: string) => l.getShape(id)?.points[0]?.lat

describe('une mutation silencieuse ne s’annule pas', () => {
  it('Ctrl+Z après un chargement garde les données du serveur et n’émet rien', () => {
    const l = makeLayer()
    l.replaceShapes([shape('serveur')], silent)
    l.onShapeDelete = vi.fn()
    expect(l.canUndo).toBe(false)
    l.undo()
    expect(ids(l)).toEqual(['serveur'])
    expect(l.onShapeDelete).not.toHaveBeenCalled()
  })

  it('annule le geste de l’utilisateur sans défaire la synchronisation arrivée après', () => {
    const l = makeLayer()
    l.addShape(shape('a'))
    l.replaceShapes([shape('a'), shape('serveur')], silent)
    l.undo()
    expect(ids(l)).toEqual(['serveur'])
    l.redo()
    expect(ids(l)).toEqual(['a', 'serveur'])
  })

  it('l’écho identique du serveur garde l’étape d’annulation, en UN Ctrl+Z', () => {
    const l = makeLayer()
    l.addShape(shape('a', 10))
    l.updateShape('a', { points: shape('a', 20).points })
    l.replaceShapes([shape('a', 20)], silent)
    l.undo()
    expect(lat(l, 'a')).toBe(10)
  })

  it('rattacher un identifiant serveur ne coûte pas l’annulation du déplacement', () => {
    const l = makeLayer()
    l.addShape(shape('a', 10))
    l.updateShape('a', { points: shape('a', 20).points })
    l.updateShape('a', { meta: { uuid: 'x' } }, silent)
    l.undo()
    expect(lat(l, 'a')).toBe(10)
    expect(l.getShape('a')?.meta).toEqual({ uuid: 'x' })
  })

  it('une forme ajoutée ou retirée en silence le reste après Ctrl+Z', () => {
    const l = makeLayer()
    l.addShape(shape('a'))
    l.addShape(shape('b'))
    l.addShape(shape('serveur'), silent)
    l.removeShape('a', silent)
    l.undo()
    expect(ids(l)).toEqual(['serveur'])
  })

  it('un remplacement NON silencieux reste annulable', () => {
    const l = makeLayer()
    l.addShape(shape('a'))
    l.replaceShapes([shape('b')])
    l.undo()
    expect(ids(l)).toEqual(['a'])
  })
})
