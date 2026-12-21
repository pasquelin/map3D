import {
  BackSide,
  BoxGeometry,
  BufferGeometry,
  Color,
  Group,
  Mesh,
  Points,
  ShaderMaterial,
  type Texture,
  Vector3,
} from 'three'
import { AT_INFINITY, BACKGROUND } from './Sky'

// L'air éteint les astres bas : `X` est l'épaisseur d'atmosphère traversée (1 au zénith).
// Dans l'espace, c'est le soleil qui éblouit : il noie les astres autour de lui.
const EXTINCTION = /* glsl */ `
  uniform vec3 up;
  uniform float opacity;
  uniform float horizonDip;
  uniform vec3 sunPosition;
  uniform float sunVeil;
  float extinction( vec3 dir ) {
    float height = dot( dir, up ) + horizonDip;
    float X = 1.0 / ( max( height, 0.0 ) + 0.04 );
    float air = mix( 1.0, exp( -0.13 * ( X - 1.0 ) ) * smoothstep( -0.01, 0.01, height ), opacity );
    return air * ( 1.0 - sunVeil * exp( -2.2 * acos( clamp( dot( dir, sunPosition ), -1.0, 1.0 ) ) ) );
  }`

/**
 * Voûte céleste réelle : Voie lactée (carte de la NASA) et étoiles du catalogue de Yale, donc
 * les vraies constellations. Orientée par l'heure sidérale (`setSiderealAngle`), elle se peint
 * derrière tout le reste ; `Sky` pose l'atmosphère par-dessus.
 */
export class NightSky extends Group {
  /** Communs aux étoiles et au fond : un seul objet, partagé par les deux matériaux. */
  readonly uniforms = {
    up: { value: new Vector3(0, 0, 1) },
    /** Fondu de l'atmosphère : 0 = dans l'espace, 1 = près du sol. */
    opacity: { value: 0 },
    /** Sinus de l'abaissement de l'horizon : 0 au sol, croît avec l'altitude. */
    horizonDip: { value: 0 },
    /** Direction du soleil (unitaire). */
    sunPosition: { value: new Vector3() },
    /** Éblouissement par le soleil : 0 près du sol ou derrière la Terre, 1 dans l'espace. */
    sunVeil: { value: 0 },
    starLight: { value: 1 },
    milkyWayLight: { value: 1 },
    milkyWay: { value: null as Texture | null },
    /** Fond uni (couleur d'écran), quand l'horizon est hors cadre et que `Sky` ne se peint pas. */
    backdrop: { value: new Color(0) },
    pixelRatio: { value: 1 },
  }
  private readonly space: Mesh<BoxGeometry, ShaderMaterial>
  private readonly stars: Points<BufferGeometry, ShaderMaterial>

  constructor() {
    super()
    /**
     * Fond de l'espace. Noir et opaque près du sol : la nuit de `Sky` est transparente, et le
     * fond choisi par l'hôte (`theme.colors.background`) la traverserait — un thème clair
     * donnait une nuit blanche. En vue globe, seule la Voie lactée s'ajoute à ce fond.
     */
    this.space = new Mesh(
      new BoxGeometry(2, 2, 2),
      new ShaderMaterial({
        ...BACKGROUND,
        name: 'MilkyWay',
        side: BackSide,
        uniforms: this.uniforms,
        vertexShader: /* glsl */ `
          varying vec3 vCelestial;
          varying vec3 vDirection;
          void main() {
            vCelestial = position;
            vec3 dir = mat3( modelMatrix ) * position;
            vDirection = dir;
            ${AT_INFINITY}
          }`,
        fragmentShader: /* glsl */ `
          varying vec3 vCelestial;
          varying vec3 vDirection;
          uniform sampler2D milkyWay;
          uniform float milkyWayLight;
          uniform vec3 backdrop;
          ${EXTINCTION}
          void main() {
            vec3 light = backdrop * opacity;
            if ( milkyWayLight > 0.0 ) {
              vec3 d = normalize( vCelestial );
              vec2 uv = vec2( 0.5 - atan( d.y, d.x ) / 6.28318530718, 0.5 + asin( clamp( d.z, -1.0, 1.0 ) ) / 3.14159265359 );
              light = texture2D( milkyWay, uv ).rgb;
              // Contraste : le bandeau ressort, le voile diffus s'efface.
              light = 0.82 * ( 1.0 - exp( -1.6 * pow( light, vec3( 1.35 ) ) ) );
              light *= milkyWayLight * extinction( normalize( vDirection ) );
            }
            gl_FragColor = vec4( light, opacity );
          }`,
      }),
    )
    this.space.renderOrder = -1.05

    this.stars = new Points(
      new BufferGeometry(),
      new ShaderMaterial({
        ...BACKGROUND,
        name: 'Stars',
        uniforms: this.uniforms,
        vertexShader: /* glsl */ `
          attribute vec3 color;
          attribute float magnitude;
          uniform float pixelRatio;
          uniform float starLight;
          varying vec3 vLight;
          varying float vGlare;
          ${EXTINCTION}
          void main() {
            vec3 dir = mat3( modelMatrix ) * position;
            ${AT_INFINITY}
            // L'œil compresse les écarts : entre Sirius et la limite visible, l'éclat réel varie
            // de 1 à 1000. La taille en porte une part, la luminosité l'autre.
            float rank = clamp( ( 6.2 - magnitude ) / 7.6, 0.0, 1.0 ); // 0 = à peine visible, 1 = Sirius
            vGlare = smoothstep( 0.55, 1.0, rank );
            vLight = color * starLight * extinction( dir ) * mix( 0.38, 1.0, smoothstep( 0.0, 0.5, rank ) );
            gl_PointSize = pixelRatio * ( 2.8 + 5.4 * rank + 11.0 * vGlare );
          }`,
        fragmentShader: /* glsl */ `
          varying vec3 vLight;
          varying float vGlare;
          void main() {
            float r = 2.0 * length( gl_PointCoord - 0.5 );
            float edge = 1.0 - smoothstep( 0.7, 1.0, r );
            float core = exp( -r * r * mix( 3.0, 26.0, vGlare ) );
            float halo = vGlare * 0.28 * exp( -r * 3.5 );
            // Le cœur d'une étoile vive sature en blanc ; sa teinte se lit autour.
            gl_FragColor = vec4( ( mix( vLight, vec3( max( vLight.r, vLight.b ) ), core * vGlare * 0.7 ) * core + vLight * halo ) * edge, 0.0 );
          }`,
      }),
    )
    this.stars.renderOrder = -1
    // La densité change en cours de route (résolution adaptative, `capture`) : lue à la peinture.
    this.stars.onBeforeRender = (renderer) => {
      this.uniforms.pixelRatio.value = renderer.getPixelRatio()
      this.stars.material.uniformsNeedUpdate = true
    }

    for (const part of [this.space, this.stars]) part.frustumCulled = false
    this.add(this.space, this.stars)
  }

  setStars(geometry: BufferGeometry): void {
    this.stars.geometry.dispose()
    this.stars.geometry = geometry
  }

  /**
   * Écarte ce qui ne peindrait rien. À appeler une fois les uniforms de la frame posés.
   * Horizon hors cadre : seul reste le fond uni, vu là où les tuiles manquent encore.
   */
  cull(starry: boolean): void {
    const { opacity, milkyWayLight, starLight } = this.uniforms
    this.space.visible = opacity.value > 0 || milkyWayLight.value > 0
    this.stars.visible = starry && starLight.value > 0 && this.stars.geometry.hasAttribute('position')
  }

  /** Tourne la voûte selon l'heure sidérale de Greenwich (radians). */
  setSiderealAngle(angle: number): void {
    this.rotation.z = -angle
  }

  dispose(): void {
    for (const part of [this.space, this.stars]) {
      part.geometry.dispose()
      part.material.dispose()
    }
    this.uniforms.milkyWay.value?.dispose()
  }
}
