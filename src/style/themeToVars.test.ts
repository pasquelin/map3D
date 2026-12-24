import { describe, expect, it } from 'vitest'
import { defaultTheme } from '../theme/defaultTheme'
import type { MapTheme } from '../theme/types'
import { opaqueColor, themeToVars } from './themeToVars'

// `theme.animations.{pulse,halo,bob,markerEnter,clusterEnter,menuOpen}` étaient typés et
// documentés, mais seule `--m3d-menu-dur` était émise : la feuille de styles lisait
// `--m3d-enter-dur`, `--m3d-pulse-scale`, `--m3d-bob-amp`… et retombait toujours sur
// ses replis. Chaque clé doit désormais avoir sa variable, valeur du thème comprise.
describe('themeToVars — animations', () => {
  const vars = themeToVars(defaultTheme)
  const a = defaultTheme.animations

  it('publie durée, easing et amplitude de chaque animation de marker', () => {
    if (a.pulse === false || a.halo === false || a.bob === false) throw new Error('défauts inattendus')
    expect(vars['--m3d-pulse-dur']).toBe(`${a.pulse.duration}ms`)
    expect(vars['--m3d-pulse-ease']).toBe(a.pulse.easing)
    expect(vars['--m3d-pulse-scale']).toBe(String(a.pulse.scale))
    expect(vars['--m3d-halo-dur']).toBe(`${a.halo.duration}ms`)
    expect(vars['--m3d-halo-ease']).toBe(a.halo.easing)
    expect(vars['--m3d-halo-scale']).toBe(String(a.halo.maxScale))
    expect(vars['--m3d-bob-dur']).toBe(`${a.bob.duration}ms`)
    expect(vars['--m3d-bob-amp']).toBe(`${a.bob.amplitude}px`)
  })

  it('publie les entrées de marker et de cluster, décalage compris', () => {
    expect(vars['--m3d-enter-dur']).toBe(`${a.markerEnter.duration}ms`)
    expect(vars['--m3d-enter-ease']).toBe(a.markerEnter.easing)
    expect(vars['--m3d-enter-stagger']).toBe(`${a.markerEnter.stagger}ms`)
    expect(vars['--m3d-cluster-enter-dur']).toBe(`${a.clusterEnter.duration}ms`)
    expect(vars['--m3d-cluster-enter-ease']).toBe(a.clusterEnter.easing)
    expect(vars['--m3d-cluster-enter-stagger']).toBe(`${a.clusterEnter.stagger}ms`)
  })

  it("publie l'ouverture des menus, easing compris", () => {
    expect(vars['--m3d-menu-dur']).toBe(`${a.menuOpen.duration}ms`)
    expect(vars['--m3d-menu-ease']).toBe(a.menuOpen.easing)
  })

  it('une animation coupée (`false`) publie une durée nulle', () => {
    const theme: MapTheme = { ...defaultTheme, animations: { ...a, pulse: false, halo: false, bob: false } }
    const cut = themeToVars(theme)
    expect(cut['--m3d-pulse-dur']).toBe('0ms')
    expect(cut['--m3d-halo-dur']).toBe('0ms')
    expect(cut['--m3d-bob-dur']).toBe('0ms')
  })

  it('les valeurs du thème sont celles que le CSS prenait en repli', () => {
    // Zéro régression visuelle : émettre les variables ne doit rien changer à l'écran.
    expect(vars['--m3d-enter-dur']).toBe('460ms')
    expect(vars['--m3d-enter-ease']).toBe('cubic-bezier(.32,1.5,.5,1)')
    expect(vars['--m3d-pulse-scale']).toBe('1.16')
    expect(vars['--m3d-bob-amp']).toBe('4px')
    expect(vars['--m3d-halo-scale']).toBe('2.1')
    expect(vars['--m3d-menu-dur']).toBe('200ms')
    expect(vars['--m3d-menu-ease']).toBe('cubic-bezier(.32,1.3,.5,1)')
  })
})

describe('themeToVars — surfaces', () => {
  const withBlur = (blur: number): MapTheme => ({ ...defaultTheme, surfaces: { blur } })

  it('rend les barres opaques et sans flou par défaut : leur teinte ne suit pas la carte', () => {
    const vars = themeToVars(defaultTheme)
    expect(vars['--m3d-panel']).toBe('rgb(20,26,30)')
    expect(vars['--m3d-surface-filter']).toBe('none')
  })

  it('garde un thème écrit avant `surfaces`', () => {
    const { surfaces: _surfaces, ...older } = defaultTheme
    expect(themeToVars(older)['--m3d-surface-filter']).toBe('none')
  })

  it('rend le verre dépoli à qui le demande', () => {
    const vars = themeToVars(withBlur(20))
    expect(vars['--m3d-panel']).toBe(defaultTheme.colors.ui.panel)
    expect(vars['--m3d-surface-filter']).toBe('blur(20px)')
  })
})

describe('opaqueColor', () => {
  it.each([
    ['rgba(20, 26, 30, 0.9)', 'rgb(20, 26, 30)'],
    ['rgb(20 26 30 / 90%)', 'rgb(20 26 30)'],
    ['hsla(200,10%,10%,.5)', 'hsl(200,10%,10%)'],
    ['oklch(0.2 0.02 240 / 0.9)', 'oklch(0.2 0.02 240)'],
    ['#141a1ee6', '#141a1e'],
    ['#123c', '#123'],
    ['#141a1e', '#141a1e'],
    ['rgb(1,2,3)', 'rgb(1,2,3)'],
    ['var(--host-panel)', 'var(--host-panel)'],
    ['color-mix(in srgb, #fff 50%, #000)', 'color-mix(in srgb, #fff 50%, #000)'],
  ])('%s → %s', (input, output) => expect(opaqueColor(input)).toBe(output))
})
