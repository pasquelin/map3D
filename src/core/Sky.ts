// Ciel atmosphérique procédural — vendored, PAS le `Sky` de `three/addons`.
//
// Base : modèle analytique de Preetham (« A Practical Analytic Model for Daylight »), la
// référence de fait pour un ciel calculé. Cette variante ajoute une couche de nuages
// procéduraux (fbm) — d'où les uniforms `cloud*` et `time` absents du Sky d'origine.
//
// Écarts assumés au shader d'origine, pour le moteur globe :
//  1. un uniform `opacity` mélangé en `CustomBlending` : le ciel se révèle en FONDU depuis
//     les étoiles quand on descend (piloté par l'altitude côté MapEngine) ; à `opacity = 0`
//     il est invisible et la vue globe reste strictement inchangée.
//  2. `up` et `sunPosition` sont fournis en repère MONDE (ECEF) par le moteur, pas en
//     (0,1,0) : c'est ce qui oriente correctement l'horizon et le soleil où qu'on soit sur
//     le globe. Le mesh suit la caméra sans rotation ; toute l'orientation vit dans ces
//     deux vecteurs.
//  3. le coucher, la nuit et la lune sont PEINTS en couleurs d'écran : Preetham ne sait pas
//     les produire. L'horizon s'abaisse avec l'altitude.

import {
  AddEquation,
  BackSide,
  BoxGeometry,
  CustomBlending,
  Mesh,
  MeshBasicMaterial,
  OneFactor,
  OneMinusSrcAlphaFactor,
  ShaderMaterial,
  UniformsUtils,
  Vector3,
} from 'three'
import type { BufferGeometry } from 'three'

/** Uniforms typés du ciel — évite l'accès indexé `possibly undefined` sur `material.uniforms`. */
export type SkyUniforms = {
  turbidity: { value: number }
  rayleigh: { value: number }
  mieCoefficient: { value: number }
  mieDirectionalG: { value: number }
  sunPosition: { value: Vector3 }
  up: { value: Vector3 }
  cloudScale: { value: number }
  cloudSpeed: { value: number }
  cloudCoverage: { value: number }
  cloudDensity: { value: number }
  cloudElevation: { value: number }
  showSunDisc: { value: number }
  time: { value: number }
  opacity: { value: number }
  horizonDip: { value: number }
  daylight: { value: number }
  sunset: { value: number }
  nightGlow: { value: number }
  moonPosition: { value: Vector3 }
  moonIntensity: { value: number }
  moonRadius: { value: number }
}

/** Teintes d'horizon (RGB d'écran, 0..1), partagées avec la brume du mode piéton (`skyHaze.ts`). */
export const HORIZON = {
  goldenFront: [1, 0.64, 0.34],
  goldenBack: [0.52, 0.55, 0.71],
  duskFront: [0.96, 0.46, 0.24],
  duskBack: [0.15, 0.18, 0.32],
  night: [0.085, 0.13, 0.23],
} as const

/** Seuils du coucher, partagés eux aussi : réglé d'un seul côté, l'horizon se désaccorderait de la brume. */
export const SUNSET = {
  /** Sinus de la hauteur du soleil : coucher plein sous le premier, absent au-dessus du second. */
  amount: [0.03, 0.22],
  /** Même mesure : crépuscule sous le premier, soleil au ras au-dessus du second. */
  golden: [-0.13, 0.02],
  /** Angle au soleil (0 = dos au soleil, 1 = face à lui). */
  toward: [0.25, 1],
} as const

const floats = (values: readonly number[]): string => values.map((v) => v.toFixed(3)).join(', ')
const glsl = (rgb: readonly number[]): string => `vec3( ${floats(rgb)} )`

const SkyShader = {
  uniforms: {
    turbidity: { value: 2 },
    rayleigh: { value: 1 },
    mieCoefficient: { value: 0.005 },
    mieDirectionalG: { value: 0.8 },
    sunPosition: { value: new Vector3() },
    up: { value: new Vector3(0, 1, 0) },
    cloudScale: { value: 0.0002 },
    cloudSpeed: { value: 0.0001 },
    cloudCoverage: { value: 0.4 },
    cloudDensity: { value: 0.4 },
    cloudElevation: { value: 0.5 },
    showSunDisc: { value: 1 },
    time: { value: 0.0 },
    // Fondu global : 0 = ciel invisible (vue globe / espace), 1 = ciel plein (proche sol).
    opacity: { value: 0.0 },
    // Sinus de l'abaissement de l'horizon : 0 au sol, croît avec l'altitude.
    horizonDip: { value: 0.0 },
    // Part de jour : 0 = nuit (étoiles et lune), 1 = jour (atmosphère opaque).
    daylight: { value: 1.0 },
    sunset: { value: 1.0 },
    nightGlow: { value: 1.0 },
    moonPosition: { value: new Vector3() },
    moonIntensity: { value: 1.0 },
    moonRadius: { value: 0.0136 },
  },

  vertexShader: /* glsl */ `
    uniform vec3 sunPosition;
    uniform float rayleigh;
    uniform float turbidity;
    uniform float mieCoefficient;
    uniform vec3 up;

    varying vec3 vDirection;
    varying vec3 vSunDirection;
    varying float vSunfade;
    varying vec3 vBetaR;
    varying vec3 vBetaM;
    varying float vSunE;

    const float e = 2.71828182845904523536028747135266249775724709369995957;
    const float pi = 3.141592653589793238462643383279502884197169;

    const vec3 lambda = vec3( 680E-9, 550E-9, 450E-9 );
    const vec3 totalRayleigh = vec3( 5.804542996261093E-6, 1.3562911419845635E-5, 3.0265902468824876E-5 );

    const float v = 4.0;
    const vec3 K = vec3( 0.686, 0.678, 0.666 );
    const vec3 MieConst = vec3( 1.8399918514433978E14, 2.7798023919660528E14, 4.0790479543861094E14 );

    // Le ciel s'éteint quand le soleil passe 12° SOUS l'horizon (102°), pas 2° comme dans le
    // modèle d'origine : il était déjà noir au coucher, sans crépuscule.
    const float cutoffAngle = 1.7802358370342162;
    const float steepness = 1.5;
    const float EE = 1000.0;

    float sunIntensity( float zenithAngleCos ) {
      zenithAngleCos = clamp( zenithAngleCos, -1.0, 1.0 );
      return EE * max( 0.0, 1.0 - pow( e, -( ( cutoffAngle - acos( zenithAngleCos ) ) / steepness ) ) );
    }

    vec3 totalMie( float T ) {
      float c = ( 0.2 * T ) * 10E-18;
      return 0.434 * c * MieConst;
    }

    void main() {
      // Dôme centré sur la caméra : pas de position monde (~6 400 km), dont l'arrondi en
      // 32 bits dessinait la lune en escalier.
      vDirection = mat3( modelMatrix ) * position;

      gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
      gl_Position.z = gl_Position.w; // ciel toujours au plan far

      vSunDirection = normalize( sunPosition );

      vSunE = sunIntensity( dot( vSunDirection, up ) );

      // Repère ECEF : l'atténuation « soleil bas » se mesure le long de la verticale
      // locale (dot avec up), pas de l'axe Y monde comme dans le Sky d'origine.
      vSunfade = 1.0 - clamp( 1.0 - exp( ( dot( sunPosition, up ) ) ), 0.0, 1.0 );

      // Borné : négatif (rayleigh faible, soleil couché), il donnait des NaN plus bas.
      float rayleighCoefficient = max( 0.0, rayleigh - ( 1.0 - vSunfade ) );

      vBetaR = totalRayleigh * rayleighCoefficient;
      vBetaM = max( vec3( 1e-9 ), totalMie( turbidity ) * mieCoefficient ); // diviseur : jamais 0
    }`,

  fragmentShader: /* glsl */ `
    varying vec3 vDirection;
    varying vec3 vSunDirection;
    varying vec3 vBetaR;
    varying vec3 vBetaM;
    varying float vSunE;

    uniform float mieDirectionalG;
    uniform vec3 up;
    uniform float cloudScale;
    uniform float cloudSpeed;
    uniform float cloudCoverage;
    uniform float cloudDensity;
    uniform float cloudElevation;
    uniform float showSunDisc;
    uniform float time;
    uniform float opacity;
    uniform float horizonDip;
    uniform float daylight;
    uniform float sunset;
    uniform float nightGlow;
    uniform vec3 moonPosition;
    uniform float moonIntensity;
    uniform float moonRadius;

    float hash( vec2 p ) {
      return fract( sin( dot( p, vec2( 127.1, 311.7 ) ) ) * 43758.5453123 );
    }

    float noise( vec2 p ) {
      vec2 i = floor( p );
      vec2 f = fract( p );
      f = f * f * ( 3.0 - 2.0 * f );
      float a = hash( i );
      float b = hash( i + vec2( 1.0, 0.0 ) );
      float c = hash( i + vec2( 0.0, 1.0 ) );
      float d = hash( i + vec2( 1.0, 1.0 ) );
      return mix( mix( a, b, f.x ), mix( c, d, f.x ), f.y );
    }

    float fbm( vec2 p ) {
      float value = 0.0;
      float amplitude = 0.5;
      for ( int i = 0; i < 5; i ++ ) {
        value += amplitude * noise( p );
        p *= 2.0;
        amplitude *= 0.5;
      }
      return value;
    }

    const float pi = 3.141592653589793238462643383279502884197169;

    const float rayleighZenithLength = 8.4E3;
    const float mieZenithLength = 1.25E3;
    const float sunAngularDiameterCos = 0.999956676946448443553574619906976478926848692873900859324;

    const float THREE_OVER_SIXTEENPI = 0.05968310365946075;
    const float ONE_OVER_FOURPI = 0.07957747154594767;

    float rayleighPhase( float cosTheta ) {
      return THREE_OVER_SIXTEENPI * ( 1.0 + pow( cosTheta, 2.0 ) );
    }

    float hgPhase( float cosTheta, float g ) {
      float g2 = pow( g, 2.0 );
      float inverse = 1.0 / pow( 1.0 - 2.0 * g * cosTheta + g2, 1.5 );
      return ONE_OVER_FOURPI * ( ( 1.0 - g2 ) * inverse );
    }

    // Dégradé vertical à cinq couleurs, de l'horizon (h = 0) au zénith (h = 1).
    vec3 skyGradient( float h, vec3 c0, vec3 c1, vec3 c2, vec3 c3, vec3 c4 ) {
      vec3 c = mix( c0, c1, smoothstep( 0.0, 0.09, h ) );
      c = mix( c, c2, smoothstep( 0.06, 0.24, h ) );
      c = mix( c, c3, smoothstep( 0.18, 0.5, h ) );
      return mix( c, c4, smoothstep( 0.4, 1.0, h ) );
    }

    // Coucher et lever (couleurs d'écran). Preetham ignore l'ozone et la diffusion multiple :
    // il ne sait pas faire de rose. On peint donc les teintes observées, selon la hauteur du
    // soleil et l'angle au soleil ; à l'opposé, l'ombre de la Terre surmontée de sa ceinture rose.
    vec3 sunsetColor( vec3 direction, float h, float sunHeight, float cloud ) {
      vec3 flatDir = direction - up * dot( direction, up );
      vec3 flatSun = vSunDirection - up * sunHeight;
      float toward = 0.5 + 0.5 * dot( flatDir, flatSun ) / max( 1e-4, length( flatDir ) * length( flatSun ) );
      toward = smoothstep( ${floats(SUNSET.toward)}, toward );
      float golden = smoothstep( ${floats(SUNSET.golden)}, sunHeight ); // 0 = crépuscule, 1 = soleil au ras

      vec3 zenith = mix( vec3( 0.07, 0.11, 0.26 ), vec3( 0.30, 0.43, 0.68 ), golden );
      vec3 front = mix(
        skyGradient( h, ${glsl(HORIZON.duskFront)}, vec3( 0.82, 0.41, 0.40 ), vec3( 0.50, 0.33, 0.50 ), vec3( 0.21, 0.24, 0.45 ), zenith ),
        skyGradient( h, ${glsl(HORIZON.goldenFront)}, vec3( 0.99, 0.64, 0.50 ), vec3( 0.92, 0.61, 0.67 ), vec3( 0.60, 0.59, 0.79 ), zenith ),
        golden );
      vec3 back = mix(
        skyGradient( h, ${glsl(HORIZON.duskBack)}, vec3( 0.27, 0.24, 0.40 ), vec3( 0.19, 0.22, 0.41 ), vec3( 0.12, 0.17, 0.35 ), zenith ),
        skyGradient( h, ${glsl(HORIZON.goldenBack)}, vec3( 0.83, 0.64, 0.72 ), vec3( 0.68, 0.64, 0.79 ), vec3( 0.47, 0.56, 0.78 ), zenith ),
        golden );
      vec3 c = mix( back, front, toward );

      // Nuages éclairés par-dessous : roses et orangés face au soleil, mauves ailleurs.
      vec3 lit = mix( vec3( 0.60, 0.48, 0.62 ), vec3( 1.0, 0.60, 0.50 ), toward ) * mix( 0.55, 1.0, golden );
      c = mix( c, lit, cloud * 0.75 );

      float angle = acos( clamp( dot( direction, vSunDirection ), -1.0, 1.0 ) );
      float shining = smoothstep( -0.09, 0.01, sunHeight );
      c += vec3( 1.0, 0.66, 0.34 ) * shining * ( 0.30 * exp( -angle * 5.0 ) + 0.45 * exp( -angle * 22.0 ) );
      float disc = 1.0 - smoothstep( 0.0075, 0.0095, angle );
      return mix( min( c, 1.0 ), vec3( 1.0, 0.95, 0.80 ), disc * shining );
    }

    // Lune : rgb = lumière, a = disque (il masque les étoiles, face sombre comprise).
    vec4 moon( vec3 direction ) {
      vec3 toMoon = normalize( moonPosition );
      float cosSun = dot( toMoon, vSunDirection );
      float lit = 0.5 - 0.5 * cosSun; // part éclairée : 0 = nouvelle lune, 1 = pleine lune
      float angle = acos( clamp( dot( direction, toMoon ), -1.0, 1.0 ) );
      float risen = smoothstep( -0.12, 0.05, dot( toMoon, up ) + horizonDip );
      vec3 tint = vec3( 0.80, 0.87, 1.0 );

      float halo = 0.35 * exp( -angle / ( moonRadius * 2.5 ) ) + 0.10 * exp( -angle * 3.5 );
      vec3 light = tint * halo * lit * risen;

      float r = angle / moonRadius;
      float disc = 1.0 - smoothstep( 0.94, 1.0, r );
      if ( disc > 0.0 ) {
        // Relief de la sphère, orienté vers le soleil : c'est lui qui dessine la phase.
        vec3 side = normalize( vSunDirection - toMoon * cosSun + up * 1e-4 );
        vec3 other = cross( toMoon, side );
        vec2 p = vec2( dot( direction, side ), dot( direction, other ) ) / sin( moonRadius );
        float z = sqrt( max( 0.0, 1.0 - dot( p, p ) ) );
        float shade = smoothstep( -0.05, 0.25, dot( side * p.x + other * p.y - toMoon * z, vSunDirection ) );
        float seas = 0.78 + 0.32 * smoothstep( 0.3, 0.65, fbm( p * 1.8 + 5.0 ) );
        light = mix( light, vec3( 0.96, 0.95, 0.90 ) * min( 1.0, seas ) * ( 0.05 + 0.95 * shade ), disc );
      }
      return vec4( light * moonIntensity, disc * min( 1.0, moonIntensity ) );
    }

    void main() {
      vec3 direction = normalize( vDirection );
      float upness = dot( direction, up );
      float sunHeight = dot( vSunDirection, up );

      // Hauteur au-dessus de l'horizon VISIBLE (0) jusqu'au zénith (1). En altitude il passe
      // sous l'horizontale locale : mesuré depuis celle-ci, tout le ciel à l'écran tombait
      // dans la même bande et se peignait d'un gris uni.
      float skyHeight = clamp( ( upness + horizonDip ) / ( 1.0 + horizonDip ), 0.0, 1.0 );

      float zenithAngle = acos( skyHeight );
      float inverse = 1.0 / ( cos( zenithAngle ) + 0.15 * pow( 93.885 - ( ( zenithAngle * 180.0 ) / pi ), -1.253 ) );
      float sR = rayleighZenithLength * inverse;
      float sM = mieZenithLength * inverse;

      vec3 Fex = exp( -( vBetaR * sR + vBetaM * sM ) );

      float cosTheta = dot( direction, vSunDirection );

      float rPhase = rayleighPhase( cosTheta * 0.5 + 0.5 );
      vec3 betaRTheta = vBetaR * rPhase;

      float mPhase = hgPhase( cosTheta, mieDirectionalG );
      vec3 betaMTheta = vBetaM * mPhase;

      vec3 Lin = pow( vSunE * ( ( betaRTheta + betaMTheta ) / ( vBetaR + vBetaM ) ) * ( 1.0 - Fex ), vec3( 1.5 ) );
      Lin *= mix( vec3( 1.0 ), pow( vSunE * ( ( betaRTheta + betaMTheta ) / ( vBetaR + vBetaM ) ) * Fex, vec3( 1.0 / 2.0 ) ), clamp( pow( 1.0 - sunHeight, 5.0 ), 0.0, 1.0 ) );

      vec3 L0 = vec3( 0.1 ) * Fex;

      float sundisc = smoothstep( sunAngularDiameterCos, sunAngularDiameterCos + 0.00002, cosTheta ) * showSunDisc;
      L0 += ( vSunE * 19000.0 * Fex ) * sundisc;

      vec3 texColor = ( Lin + L0 ) * 0.04 + vec3( 0.0, 0.0003, 0.00075 );

      // Nuages : projetés sur un plan au-dessus de l'horizon local (dot avec up).
      // Sautés en pleine nuit : l'alpha y est nul, et les deux fbm coûtent cher.
      float cloudAmount = 0.0;
      if ( daylight > 0.0 && upness > 0.0 && cloudCoverage > 0.0 ) {
        float elevation = mix( 1.0, 0.1, cloudElevation );
        // Plan tangent LOCAL : les axes monde (x, z) étiraient les nuages en bandes loin du pôle.
        vec3 east = normalize( cross( abs( up.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 ), up ) );
        vec2 cloudUV = vec2( dot( direction, east ), dot( direction, cross( up, east ) ) ) / ( upness * elevation );
        cloudUV *= cloudScale;
        cloudUV += time * cloudSpeed;

        float cloudNoise = fbm( cloudUV * 1000.0 );
        cloudNoise += 0.5 * fbm( cloudUV * 2000.0 + 3.7 );
        cloudNoise = cloudNoise * 0.5 + 0.5;

        float cloudMask = smoothstep( 1.0 - cloudCoverage, 1.0 - cloudCoverage + 0.3, cloudNoise );

        float horizonFade = smoothstep( 0.0, 0.1 + 0.2 * cloudElevation, upness );
        cloudMask *= horizonFade;

        float sunInfluence = dot( direction, vSunDirection ) * 0.5 + 0.5;
        float cloudLight = max( 0.0, sunHeight * 2.0 );

        vec3 atmosphereColor = Lin * 0.04;
        vec3 cloudColor = mix( vec3( 0.3 ), vec3( 1.0 ), cloudLight );
        cloudColor = mix( cloudColor, atmosphereColor + vec3( 1.0 ), sunInfluence * 0.5 );
        cloudColor *= vSunE * 0.00002;

        cloudAmount = cloudMask * cloudDensity;
        texColor = mix( texColor, cloudColor, cloudAmount );
      }

      // Exposition douce : la lumière dépasse largement 1 près de l'horizon et du soleil.
      // Coupée net, elle dessinait un aplat gris à la place du dégradé.
      texColor = 1.0 - exp( -1.15 * texColor );

      // En montant, le zénith s'efface avant l'horizon : les étoiles apparaissent par le haut,
      // l'atmosphère reste en liseré sur la Terre. Au sol (opacity = 1), le ciel est plein.
      float fade = pow( opacity, 1.0 + 6.0 * skyHeight );
      gl_FragColor = vec4( texColor, fade * daylight );

      #include <tonemapping_fragment>
      #include <colorspace_fragment>

      float sunsetAmount = ( 1.0 - smoothstep( ${floats(SUNSET.amount)}, sunHeight ) ) * sunset;
      if ( sunsetAmount > 0.0 && daylight > 0.0 ) {
        gl_FragColor.rgb = mix( gl_FragColor.rgb, sunsetColor( direction, skyHeight, sunHeight, cloudAmount ), sunsetAmount );
      }

      // De nuit, l'atmosphère se calcule en NOIR : opaque, elle cachait les étoiles sans rien
      // montrer. Elle devient transparente, et la nuit (couleurs d'écran) s'AJOUTE aux étoiles.
      gl_FragColor.rgb *= gl_FragColor.a;
      float night = ( 1.0 - daylight ) * fade;
      if ( night > 0.0 ) {
        // Sous l'horizon (sol pas encore chargé, ou coupé par la distance de vue du mode
        // piéton) : ni étoiles ni lune.
        float above = smoothstep( -0.01, 0.0, upness + horizonDip );
        vec4 m = above > 0.0 && moonIntensity > 0.0 ? moon( direction ) : vec4( 0.0 );
        vec3 glow = mix( ${glsl(HORIZON.night)}, vec3( 0.02, 0.032, 0.075 ), pow( skyHeight, 0.45 ) );
        gl_FragColor.rgb += ( glow * nightGlow + m.rgb * above ) * night;
        gl_FragColor.a += max( m.a * above, 1.0 - above ) * night;
      }
    }`,
}

/**
 * Skydome procédural. Boîte inversée (`BackSide`) rendue comme un FOND, pas comme un
 * overlay transparent.
 *
 * Ce moteur peint par ordre de `renderOrder` sans écrire le depth (étoiles -1, océan
 * -0.9, tuiles -0.8…) : un matériau `transparent: true` rendrait APRÈS tous les opaques
 * et recouvrirait la carte. On reste donc dans la passe OPAQUE (`transparent: false`) à
 * `renderOrder -0.95` — juste après les étoiles, avant tout le reste, qui se peint alors
 * par-dessus. Le fondu vient du blending alpha (`opacity` dans `gl_FragColor.a`) via un
 * `CustomBlending` explicite, car three neutralise le blending pour
 * `NormalBlending + transparent:false` ; à `opacity = 0` le ciel ne dessine rien (le moteur
 * le masque en amont). Le moteur le colle à la caméra et pilote ses uniforms.
 */
export class Sky extends Mesh {
  declare material: ShaderMaterial

  /**
   * Noir de l'espace, DERRIÈRE les étoiles. La nuit est transparente pour les laisser voir :
   * sans lui, le fond choisi par l'hôte (`theme.colors.background`) la traversait, et un
   * thème clair donnait une nuit blanche.
   */
  private readonly space: Mesh<BufferGeometry, MeshBasicMaterial>

  constructor() {
    super(
      new BoxGeometry(1, 1, 1),
      new ShaderMaterial({
        name: 'SkyShader',
        uniforms: UniformsUtils.clone(SkyShader.uniforms),
        vertexShader: SkyShader.vertexShader,
        fragmentShader: SkyShader.fragmentShader,
        side: BackSide,
        depthTest: false,
        depthWrite: false,
        transparent: false,
        // Blending alpha EXPLICITE. Three annule le blending pour
        // `NormalBlending + transparent:false` (setMaterial → NoBlending), ce qui rendait
        // l'`opacity` du shader inopérant : le ciel « popait » plein opaque dès `visible`,
        // masquant les étoiles sans fondu (la fameuse bande noire). CustomBlending rétablit
        // le mélange alpha tout en gardant la passe OPAQUE (transparent:false), donc
        // le ciel reste rendu AVANT les tuiles (renderOrder -0.95) sans les recouvrir.
        blending: CustomBlending,
        blendEquation: AddEquation,
        // Couleur déjà multipliée par l'alpha dans le shader : la lueur de nuit peut ainsi
        // s'ajouter sans rien masquer.
        blendSrc: OneFactor,
        blendDst: OneMinusSrcAlphaFactor,
      }),
    )
    this.frustumCulled = false
    // Entre les étoiles (-1) et le fond de carte (océan -0.9, tuiles -0.8) : le ciel se
    // pose sur les étoiles, et la carte se peint par-dessus lui.
    this.renderOrder = -0.95

    this.space = new Mesh(
      this.geometry,
      new MeshBasicMaterial({
        color: 0x000000,
        side: BackSide,
        fog: false,
        depthTest: false,
        depthWrite: false,
        // Même contrainte que le ciel : fondu alpha (facteurs par défaut de three), mais
        // dans la passe opaque.
        blending: CustomBlending,
      }),
    )
    this.space.frustumCulled = false
    this.space.renderOrder = -1.05
    this.add(this.space)
  }

  /**
   * Fondu global du ciel et de son fond : 0 = invisible (vue globe), 1 = plein (près du sol).
   * Plein et de jour (`daylight` = 1), le ciel est opaque : le fond noir ne se dessine pas.
   */
  setOpacity(opacity: number, daylight: number): void {
    this.uniforms.opacity.value = opacity
    this.uniforms.daylight.value = daylight
    this.space.material.opacity = opacity
    this.space.visible = opacity < 1 || daylight < 1
  }

  /** Accès typé aux uniforms (le champ `material.uniforms` de Three est indexé faiblement). */
  get uniforms(): SkyUniforms {
    return this.material.uniforms as unknown as SkyUniforms
  }

  /** Libère les ressources GPU. Le ciel possède son teardown, comme les autres primitives de fond. */
  dispose(): void {
    this.geometry.dispose()
    this.material.dispose()
    this.space.material.dispose()
  }
}
