import * as THREE from 'three'
import type { SkyConfig } from '../config/types'
import type { LatLng } from '../shared'
import type { CameraState } from './Camera'
import { clamp, DEG2RAD, EARTH_RADIUS_MEAN, easeInOutCubic, smoothstep } from './math'
import { siderealAngle, sublunarPoint } from './moon'
import { NightSky } from './NightSky'
import type { Projection } from './Projection'
import { RISE, Sky } from './Sky'
import { loadMilkyWay, loadMoonMap, loadStars } from './skyAssets'
import { clearance, daylight, horizonDip, horizonInView } from './skyGeometry'
import { tintHaze } from './skyHaze'
import { subsolarPoint } from './sun'

/** Demi-diamètre apparent réel de la lune et du soleil : presque le même, d'où les éclipses. */
const DISC_RADIUS = 0.26 * DEG2RAD

/**
 * Sous-système « ciel » du moteur : voûte céleste (`NightSky`) et skydome atmosphérique
 * procédural (`Sky`). Détient son propre état (voûte, dome, point subsolaire figé,
 * instant de montage) ; le moteur l'instancie, l'appelle aux mêmes moments qu'avant et lit
 * `active` pour savoir si le dome existe. Ses dépendances (scène, caméra, projection) sont
 * injectées ; la config est passée à l'appel (le moteur reste la source de vérité).
 */
export class SkyController {
  /** Voie lactée et étoiles. Ses données se chargent à son premier affichage, vue globe comprise. */
  private readonly night = new NightSky()
  /** Chargements déjà demandés — un seul essai chacun, même en échec. */
  private readonly requested = new Set<() => Promise<unknown>>()
  private disposed = false
  /** Carte de la lune — gardée ici : `sky.enabled` peut détruire puis recréer le dome. */
  private moonMap: THREE.Texture | null = null
  /** Ciel atmosphérique procédural (null quand `config.sky.enabled` est faux). */
  private sky: Sky | null = null
  /** Point subsolaire figé (dépend de la seule date) — recalculé à `applySky`, pas par frame. */
  private subsolar: LatLng = { lat: 0, lng: 0 }
  /** Point sublunaire, figé au même instant. */
  private sublunar: LatLng = { lat: 0, lng: 0 }
  /** Instant du soleil et de la lune, résolu (ms epoch) ; capturé une fois quand `config.sky.date` vaut 0. */
  private skyEpoch = 0
  /** Direction du regard — scratch. */
  private readonly view = new THREE.Vector3()

  constructor(
    private readonly scene: THREE.Scene,
    private readonly camera: THREE.PerspectiveCamera,
    private readonly projection: Projection,
    /** Teinte de jour de la brume (`theme.globe.hazeColor`). */
    private readonly hazeColor: THREE.Color,
    /** Redemande une image, quand des données arrivent après coup. */
    private readonly invalidate: () => void,
  ) {}

  /** Le dome atmosphérique existe-t-il ? (le fond dépend de sa présence, cf. brouillard piéton). */
  get active(): boolean {
    return this.sky !== null
  }

  /** Ajoute la voûte céleste à la scène, peinte en premier : toujours derrière la carte. */
  mountStars(): void {
    this.scene.add(this.night)
  }

  /**
   * (Re)configure le ciel depuis `config.sky` : le crée/le détruit selon `enabled`, pousse
   * les uniforms statiques (atmosphère + nuages) et fige soleil et lune depuis la date.
   * Appelée au montage et à chaque `setConfig` — jamais par frame.
   */
  applySky(cfg: SkyConfig): void {
    // `date` explicite (> 0) : instant fixe. Sinon on fige l'heure de montage, capturée
    // une seule fois puis conservée (jour/nuit stable au fil des `setConfig`).
    if (!(cfg.date > 0) && this.skyEpoch === 0) this.skyEpoch = Date.now()
    const date = new Date(cfg.date > 0 ? cfg.date : this.skyEpoch)
    this.subsolar = subsolarPoint(date)
    this.sublunar = sublunarPoint(date)
    this.night.setSiderealAngle(siderealAngle(date) * DEG2RAD)
    this.night.uniforms.starLight.value = cfg.night.stars
    if (!cfg.enabled) {
      if (this.sky) {
        this.scene.remove(this.sky)
        this.sky.dispose()
        this.sky = null
      }
      return
    }
    if (!this.sky) {
      this.sky = new Sky(this.night.uniforms)
      this.sky.uniforms.moonMap.value = this.moonMap
      this.scene.add(this.sky)
    }
    const u = this.sky.uniforms
    u.turbidity.value = cfg.turbidity
    u.rayleigh.value = cfg.rayleigh
    u.mieCoefficient.value = cfg.mieCoefficient
    u.mieDirectionalG.value = cfg.mieDirectionalG
    u.cloudCoverage.value = cfg.clouds.coverage
    u.cloudDensity.value = cfg.clouds.density
    u.cloudScale.value = cfg.clouds.scale
    u.cloudElevation.value = cfg.clouds.elevation
    u.sunset.value = clamp(cfg.sunset, 0, 1)
    u.nightGlow.value = cfg.night.glow
    u.moonRadius.value = DISC_RADIUS * Math.max(1, cfg.night.moonSize)
    u.sunRadius.value = DISC_RADIUS * Math.max(1, cfg.sun.size)
    u.sunGlow.value = cfg.sun.glow
  }

  /**
   * Passe par frame. Fondu déduit de l'altitude : au-dessus de `fade.start` l'atmosphère est
   * invisible (vue globe), sous `fade.end` elle est pleine. Le soleil et la lune ne suivent pas
   * ce fondu : seule la Terre les cache. Horizon hors cadre — la vue de dessus, la plus
   * courante — : un simple fond uni. En plein jour : pas de voûte céleste.
   */
  update(cfg: SkyConfig, state: CameraState): void {
    const { start, end } = cfg.fade
    const { sky, night, camera } = this
    const opacity = sky ? easeInOutCubic(clamp((start - state.altitude) / Math.max(1, start - end), 0, 1)) : 0
    const dip = horizonDip(state.altitude, EARTH_RADIUS_MEAN)

    // Verticale de la CAMÉRA, pas du point visé : en vue inclinée des centaines de kilomètres
    // les séparent, et l'horizon du ciel ne tombait plus sur celui de la Terre. Le facteur sur
    // z passe du rayon terrestre à la normale de l'ellipsoïde (1 / (1 - e²)).
    const n = night.uniforms
    n.up.value.copy(camera.position)
    n.up.value.z *= 1.0067395
    n.up.value.normalize()
    n.opacity.value = opacity
    n.horizonDip.value = dip

    // En mode piéton (brume), le sol s'arrête à la distance de vue : le ciel se voit dessous.
    const inView =
      this.scene.fog !== null ||
      horizonInView(camera.getWorldDirection(this.view).dot(n.up.value), camera.fov * DEG2RAD, camera.aspect, dip)

    let day = 0
    let moonUp = false
    n.sunVeil.value = 0
    if (sky) {
      const u = sky.uniforms
      this.projection.worldNormal(this.subsolar, u.sunPosition.value)
      this.projection.worldNormal(this.sublunar, u.moonPosition.value)
      const sunHeight = u.sunPosition.value.dot(u.up.value)
      day = daylight(sunHeight)
      u.daylight.value = day
      u.sunClearance.value = clearance(sunHeight, dip)
      u.moonClearance.value = clearance(u.moonPosition.value.dot(u.up.value), dip)
      // Marge du disque entier : la face de la lune ne s'éteint pas avec sa clarté.
      moonUp = u.moonClearance.value > RISE.moon[0] - u.moonRadius.value
      u.moonIntensity.value = this.moonMap && moonUp ? cfg.night.moon : 0
      const sunShine = smoothstep(RISE.sun[0], RISE.sun[1], u.sunClearance.value)
      n.sunVeil.value = (1 - opacity) * Math.min(1, cfg.sun.glow) * sunShine
      sky.visible = inView && (opacity > 0 || sunShine > 0 || u.moonIntensity.value > 0)
    }

    // Plein jour près du sol : le ciel opaque recouvrirait la voûte.
    const starry = inView && !(opacity >= 1 && day >= 1)
    night.visible = starry || !inView
    if (starry) this.loadNight(cfg, moonUp)
    // Même teinte que la brume : sans tuiles, incliner la carte ne fait pas sauter la couleur.
    if (inView) n.backdrop.value.set(0)
    else this.tintHaze(n.backdrop.value).convertLinearToSRGB()
    n.milkyWayLight.value = starry && sky && n.milkyWay.value ? cfg.night.milkyWay : 0
    night.cull(starry)
  }

  /** Demande les données de nuit, une par une et seulement si elles se verront. */
  private loadNight(cfg: SkyConfig, moonlit: boolean): void {
    const { requested, night, sky } = this
    if (cfg.night.stars > 0 && !requested.has(loadStars)) {
      this.request(loadStars, (geometry) => night.setStars(geometry))
    }
    if (sky && cfg.night.milkyWay > 0 && !requested.has(loadMilkyWay)) {
      this.request(loadMilkyWay, (texture) => (night.uniforms.milkyWay.value = texture))
    }
    if (sky && moonlit && cfg.night.moon > 0 && !requested.has(loadMoonMap)) {
      this.request(loadMoonMap, (texture) => {
        this.moonMap = texture
        if (this.sky) this.sky.uniforms.moonMap.value = texture
      })
    }
  }

  private request<T extends { dispose(): void }>(load: () => Promise<T>, use: (data: T) => void): void {
    this.requested.add(load)
    load().then(
      (data) => {
        if (this.disposed) return data.dispose()
        use(data)
        this.invalidate()
      },
      // Réseau coupé, image refusée : la carte continue, avec un ciel plus simple.
      () => {},
    )
  }

  /**
   * Écrit dans `haze` la teinte de jour du thème, accordée à l'heure peinte par le ciel. Lit le
   * soleil et la verticale que pose `update` : à appeler après eux.
   */
  tintHaze(haze: THREE.Color): THREE.Color {
    haze.copy(this.hazeColor)
    if (!this.sky) return haze
    const u = this.sky.uniforms
    this.camera.getWorldDirection(this.view)
    tintHaze(haze, u.sunPosition.value, u.up.value, this.view, u.sunset.value, u.nightGlow.value)
    return haze
  }

  /** Libère les ressources GPU des étoiles et du dome. */
  dispose(): void {
    this.disposed = true
    this.night.dispose()
    this.moonMap?.dispose()
    this.sky?.dispose()
  }
}
