// Ciel atmosphérique procédural — vendored, PAS le `Sky` de `three/addons`.
//
// Base : modèle analytique de Preetham (« A Practical Analytic Model for Daylight »), la
// référence de fait pour un ciel calculé. Cette variante ajoute une couche de nuages
// procéduraux (fbm) — d'où les uniforms `cloud*` absents du Sky d'origine.
//
// Écarts assumés au shader d'origine, pour le moteur globe :
//  1. un uniform `opacity` mélangé en `CustomBlending` : le ciel se révèle en FONDU depuis
//     les étoiles quand on descend (piloté par l'altitude côté MapEngine) ; à `opacity = 0`
//     l'atmosphère est invisible.
//  2. `up` et `sunPosition` sont fournis en repère MONDE (ECEF) par le moteur, pas en
//     (0,1,0) : c'est ce qui oriente correctement l'horizon et le soleil où qu'on soit sur
//     le globe. Le mesh ne bouge ni ne tourne ; toute l'orientation vit dans ces deux
//     vecteurs.
//  3. le coucher, la nuit et la lune sont PEINTS en couleurs d'écran : Preetham ne sait pas
//     les produire. L'horizon s'abaisse avec l'altitude.
//  4. le soleil et la lune ne suivent PAS le fondu de l'atmosphère : dans l'espace, seule la
//     Terre les cache.

import {
  AddEquation,
  BackSide,
  BoxGeometry,
  CustomBlending,
  Mesh,
  OneFactor,
  OneMinusSrcAlphaFactor,
  ShaderMaterial,
  UniformsUtils,
  type Texture,
  Vector3,
} from 'three'

/** Uniforms typés du ciel — évite l'accès indexé `possibly undefined` sur `material.uniforms`. */
export type SkyUniforms = {
  turbidity: { value: number }
  rayleigh: { value: number }
  mieCoefficient: { value: number }
  mieDirectionalG: { value: number }
  sunPosition: { value: Vector3 }
  up: { value: Vector3 }
  cloudScale: { value: number }
  cloudCoverage: { value: number }
  cloudDensity: { value: number }
  cloudElevation: { value: number }
  sunRadius: { value: number }
  sunGlow: { value: number }
  opacity: { value: number }
  horizonDip: { value: number }
  sunClearance: { value: number }
  moonClearance: { value: number }
  daylight: { value: number }
  sunset: { value: number }
  nightGlow: { value: number }
  moonPosition: { value: Vector3 }
  moonIntensity: { value: number }
  moonRadius: { value: number }
  moonMap: { value: Texture | null }
}

/** Uniforms que le ciel partage avec la voûte (`NightSky`) : les mêmes objets, posés une seule fois. */
export type HorizonUniforms = Pick<SkyUniforms, 'up' | 'opacity' | 'horizonDip' | 'sunPosition'>

/**
 * Réglages de rendu d'un FOND : passe opaque, sans profondeur, couleur déjà multipliée par
 * l'alpha — la lueur de nuit s'ajoute ainsi sans rien masquer.
 *
 * Blending EXPLICITE : three l'annule pour `NormalBlending + transparent:false` (setMaterial →
 * NoBlending). Le ciel « popait » alors plein opaque, sans fondu avec les étoiles.
 */
export const BACKGROUND = {
  transparent: false,
  depthTest: false,
  depthWrite: false,
  blending: CustomBlending,
  blendEquation: AddEquation,
  blendSrc: OneFactor,
  blendDst: OneMinusSrcAlphaFactor,
} as const

/**
 * Projette `dir`, une direction du monde. Seule la ROTATION de la caméra compte : le ciel est à
 * l'infini. Sans position monde, pas d'arrondi 32 bits (il dessinait la lune en escalier), et ni
 * le near ni le far ne peuvent couper le ciel.
 */
export const AT_INFINITY = /* glsl */ `
  gl_Position = projectionMatrix * vec4( mat3( viewMatrix ) * dir, 1.0 );
  gl_Position.z = gl_Position.w;`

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

/**
 * Lever des astres, en angle (rad) au-dessus de l'horizon visible : éteint sous le premier, plein
 * au-dessus du second. Partagé avec `SkyController`, qui masque le ciel sous le premier.
 */
export const RISE = {
  sun: [-0.09, 0.01],
  moon: [-0.12, 0.05],
} as const

const floats = (values: readonly number[]): string => values.map((v) => v.toFixed(3)).join(', ')
const glsl = (rgb: readonly number[]): string => `vec3( ${floats(rgb)} )`

const SkyShader = {
  uniforms: {
    turbidity: { value: 2 },
    rayleigh: { value: 1 },
    mieCoefficient: { value: 0.005 },
    mieDirectionalG: { value: 0.8 },
    cloudScale: { value: 0.0002 },
    cloudCoverage: { value: 0.4 },
    cloudDensity: { value: 0.4 },
    cloudElevation: { value: 0.5 },
    sunRadius: { value: 0.028 },
    // Angle (rad) de chaque astre au-dessus de l'horizon visible (cf. `clearance`).
    sunClearance: { value: 0 },
    moonClearance: { value: 0 },
    sunGlow: { value: 1.0 },
    // Part de jour : 0 = nuit (étoiles et lune), 1 = jour (atmosphère opaque).
    daylight: { value: 1.0 },
    sunset: { value: 1.0 },
    nightGlow: { value: 1.0 },
    moonPosition: { value: new Vector3() },
    moonIntensity: { value: 1.0 },
    moonRadius: { value: 0.036 },
    moonMap: { value: null as Texture | null },
  },

  vertexShader: /* glsl */ `
    uniform vec3 sunPosition;
    uniform float rayleigh;
    uniform float turbidity;
    uniform float mieCoefficient;
    uniform vec3 up;

    varying vec3 vDirection;
    varying vec3 vSunDirection;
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
      vec3 dir = position;
      vDirection = dir;
      ${AT_INFINITY}

      vSunDirection = normalize( sunPosition );

      vSunE = sunIntensity( dot( vSunDirection, up ) );

      // Repère ECEF : l'atténuation « soleil bas » se mesure le long de la verticale
      // locale (dot avec up), pas de l'axe Y monde comme dans le Sky d'origine.
      float sunfade = 1.0 - clamp( 1.0 - exp( ( dot( sunPosition, up ) ) ), 0.0, 1.0 );

      // Borné : négatif (rayleigh faible, soleil couché), il donnait des NaN plus bas.
      float rayleighCoefficient = max( 0.0, rayleigh - ( 1.0 - sunfade ) );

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
    uniform float cloudCoverage;
    uniform float cloudDensity;
    uniform float cloudElevation;
    uniform float sunRadius;
    uniform float sunClearance;
    uniform float moonClearance;
    uniform float sunGlow;
    uniform float opacity;
    uniform float horizonDip;
    uniform float daylight;
    uniform float sunset;
    uniform float nightGlow;
    uniform vec3 moonPosition;
    uniform float moonIntensity;
    uniform float moonRadius;
    uniform sampler2D moonMap;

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
    const float MOON_RELIEF = 0.32;

    const float rayleighZenithLength = 8.4E3;
    const float mieZenithLength = 1.25E3;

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
    vec3 sunsetColor( vec3 direction, float h, float sunHeight ) {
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
      return mix( back, front, toward );
    }

    float cloudEdge( float n ) {
      // 0 = rares, 1 = ciel couvert sans trou : le bruit vaut toujours plus que le seuil haut.
      float edge = 0.74 - 0.44 * ( cloudCoverage + pow( cloudCoverage, 4.0 ) );
      return smoothstep( edge, edge + 0.24, n );
    }

    // Bruit à deux octaves, même moyenne que \`fbm\` : assez pour une ombre ou un voile, et bien
    // moins cher — les nuages sont le plus gros coût du ciel de jour.
    float softNoise( vec2 p ) {
      return 0.62 * noise( p ) + 0.35 * noise( p * 2.0 );
    }

    // Nuages (couleurs d'écran) : rgb = teinte, a = opacité. Deux couches sur un plan au-dessus
    // du lieu : des cumulus modelés par le soleil, et de fins cirrus plus haut.
    vec4 clouds( vec3 direction, float upness, float sunHeight, float low ) {
      // Au-dessus de ~10 km, la caméra a dépassé les nuages : ils ne sont plus dans le ciel.
      float below = 1.0 - smoothstep( 0.04, 0.075, horizonDip );
      float fadeIn = smoothstep( 0.0, 0.16, upness ) * below * cloudDensity;
      if ( fadeIn <= 0.0 || cloudCoverage <= 0.0 ) return vec4( 0.0 );

      // Plan tangent LOCAL : les axes monde étiraient les nuages en bandes loin du pôle.
      vec3 east = normalize( cross( abs( up.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 ), up ) );
      vec3 north = cross( up, east );
      // + 0.07 : la voûte se courbe, sans quoi les nuages s'écrasent en traits à l'horizon.
      float scale = 4000.0 * cloudScale / ( ( upness + 0.07 ) * mix( 1.0, 0.1, cloudElevation ) );
      vec2 p = vec2( dot( direction, east ), dot( direction, north ) ) * scale;
      vec2 q = p + 0.55 * vec2( noise( p * 1.3 + 7.1 ), noise( p * 1.3 + 2.8 ) ); // contours cassés

      float cover = cloudEdge( fbm( q ) );
      // Cirrus : le même bruit, étiré dans le vent d'altitude.
      float cirrus = smoothstep( 0.45, 0.85, softNoise( vec2( p.x * 0.35 + p.y * 0.2, p.y * 1.5 ) + 31.0 ) ) * 0.45 * cloudCoverage;
      if ( cover + cirrus <= 0.0 ) return vec4( 0.0 );

      // Ombre propre : ce qu'il reste de lumière après le nuage situé vers le soleil.
      float light = 1.0;
      if ( cover > 0.0 ) {
        vec2 toSun = vec2( dot( vSunDirection, east ), dot( vSunDirection, north ) ) / max( 0.35, abs( sunHeight ) );
        float shadow = 0.6 * cloudEdge( softNoise( q + toSun * 0.10 ) ) + 0.4 * cloudEdge( softNoise( q + toSun * 0.26 ) );
        light = exp( -1.5 * shadow * cover );
      }
      float toward = max( 0.0, dot( direction, vSunDirection ) );
      vec3 day = mix( vec3( 0.60, 0.66, 0.76 ), vec3( 1.0, 0.995, 0.98 ), light );
      // Coucher : rose et orangé face au soleil, mauve ailleurs, dessous sombres.
      vec3 dusk = mix( vec3( 0.72, 0.56, 0.68 ), vec3( 1.0, 0.62, 0.46 ), pow( toward, 1.5 ) ) * mix( 0.62, 1.05, light );
      // Le jour baisse aussi quand l'hôte coupe les couleurs du coucher (sky.sunset: 0).
      float sunUp = smoothstep( -0.12, 0.02, sunHeight );
      dusk *= mix( 0.5, 1.0, sunUp );
      day *= mix( 0.25, 1.0, sunUp );
      vec3 color = mix( day, dusk, low );
      color += vec3( 1.0, 0.92, 0.80 ) * 0.5 * pow( toward, 12.0 ) * ( 1.0 - cover ); // liseré à contre-jour

      return vec4( min( color, 1.0 ), max( cover * 0.95, cirrus ) * fadeIn );
    }

    // Soleil (couleurs d'écran) : disque et éclat, blancs en plein ciel, dorés près de l'horizon.
    // rgb = lumière à fondre dans le ciel, a = part du fond noyée. Le disque se voile derrière les nuages.
    vec4 sunLight( vec3 direction, float above, float cloud ) {
      float low = ( 1.0 - smoothstep( 0.0, 0.35, dot( vSunDirection, up ) ) ) * opacity; // sans air, il reste blanc
      float shining = smoothstep( ${floats(RISE.sun)}, sunClearance );
      if ( shining <= 0.0 ) return vec4( 0.0 );
      float angle = acos( clamp( dot( direction, vSunDirection ), -1.0, 1.0 ) );
      float r = angle / sunRadius;
      float away = max( 0.0, angle - sunRadius );

      float halo = 0.55 * exp( -away / ( sunRadius * 0.7 ) ) + 0.30 * exp( -away / ( sunRadius * 2.8 ) ) + 0.14 * exp( -away * 2.6 );
      // Dans l'espace, aucun ciel clair ne porte l'éclat : l'éblouissement s'élargit. La voûte
      // baisse ses astres d'elle-même (sunVeil) : voilés ici, le fond de l'hôte noircirait aussi.
      float space = 1.0 - opacity;
      if ( space > 0.0 ) {
        halo += space * ( 0.45 * exp( -away / ( sunRadius * 2.2 ) ) + 0.22 * exp( -away / ( sunRadius * 6.0 ) ) );
      }
      vec3 light = mix( vec3( 1.0, 0.95, 0.84 ), vec3( 1.0, 0.64, 0.32 ), low ) * halo * sunGlow;

      // Haut, il éblouit : bord fondu dans l'éclat. Bas, l'air le filtre : disque net, bord orangé.
      float disc = 1.0 - smoothstep( mix( 0.62, 0.94, low ), 1.0, r );
      vec3 core = mix( vec3( 1.0, 0.99, 0.95 ), vec3( 1.0, 0.93, 0.70 ), low );
      vec3 limb = mix( vec3( 1.0, 0.97, 0.88 ), vec3( 1.0, 0.70, 0.36 ), low );
      vec3 face = mix( core, limb, 1.0 - sqrt( max( 0.0, 1.0 - r * r ) ) );
      // Dans l'espace, l'éclat sature en blanc : un disque teinté y ferait un anneau.
      light = mix( min( light, 1.0 ), max( face, vec3( space ) ), disc * above );
      light *= shining * ( 1.0 - 0.6 * cloud );
      return vec4( light, max( light.r, max( light.g, light.b ) ) );
    }

    // Lune : rgb = lumière, a = part des étoiles masquée (disque, face sombre comprise, et voile de clarté).
    vec4 moon( vec3 direction ) {
      vec3 toMoon = normalize( moonPosition );
      float cosSun = dot( toMoon, vSunDirection );
      float lit = 0.5 - 0.5 * cosSun; // part éclairée : 0 = nouvelle lune, 1 = pleine lune
      float risen = smoothstep( ${floats(RISE.moon)}, moonClearance );
      // Basse, l'air la dore comme le soleil.
      vec3 air = mix( vec3( 1.0 ), vec3( 1.0, 0.80, 0.56 ), ( 1.0 - smoothstep( 0.0, 0.25, dot( toMoon, up ) ) ) * opacity );

      // Halo centré sur la partie éclairée. Il passe aussi DEVANT la face sombre : coupé au
      // bord du disque, il y découpait une ombre noire.
      vec3 side = normalize( vSunDirection - toMoon * cosSun + up * 1e-4 );
      float away = length( direction - toMoon - side * moonRadius * 0.55 * ( 1.0 - lit ) );
      // Plancher : le voile est CONSTANT sur le disque, égal à celui du ciel qui le borde.
      away = max( moonRadius * 0.45, away - moonRadius * 0.8 );
      float halo = 0.42 * exp( -away / ( moonRadius * 0.45 ) ) + 0.13 * exp( -away / ( moonRadius * 2.0 ) ) + 0.05 * exp( -away * 3.0 );
      vec3 light = vec3( 0.74, 0.83, 1.0 ) * air * halo * lit * risen;

      // Vue de face, nord de la lune vers le pôle céleste : elle se couche donc penchée.
      vec3 north = normalize( vec3( 0.0, 0.0, 1.0 ) - toMoon * toMoon.z );
      vec3 right = cross( toMoon, north );
      vec2 p = vec2( dot( direction, right ), dot( direction, north ) ) / sin( moonRadius );
      float r = length( p );
      float disc = ( 1.0 - smoothstep( 1.0 - max( 0.01, 1.5 * fwidth( r ) ), 1.0, r ) ) * step( 0.0, dot( direction, toMoon ) );
      // Dérivées prises HORS du test : dedans, le choix du niveau de détail serait indéfini.
      vec2 uv = vec2( p.x * 0.5, p.y ) * 0.485 + vec2( 0.25, 0.5 );
      vec2 dx = dFdx( uv );
      vec2 dy = dFdy( uv );
      if ( disc > 0.0 ) {
        vec3 albedo = textureGrad( moonMap, uv, dx, dy ).rgb;
        vec2 slope = textureGrad( moonMap, uv + vec2( 0.5, 0.0 ), dx, dy ).rg - 0.5;
        float z = sqrt( max( 0.0, 1.0 - dot( p, p ) ) );
        // Relief exagéré : il se lit le long de la limite jour/nuit, comme aux jumelles.
        vec3 normal = normalize( right * ( p.x - slope.x * MOON_RELIEF ) + north * ( p.y - slope.y * MOON_RELIEF ) - toMoon * z );

        // Loi de Lommel-Seeliger : la poussière lunaire ne s'assombrit PAS vers le bord. C'est
        // ce qui donne à la pleine lune son air de disque plat, et non de boule éclairée.
        float mu0 = smoothstep( -0.03, 0.10, dot( normal, vSunDirection ) ) * max( 0.02, dot( normal, vSunDirection ) );
        float shade = pow( clamp( 2.0 * mu0 / ( mu0 + z + 0.06 ), 0.0, 1.1 ), 0.65 );

        vec3 ground = pow( albedo, vec3( 1.7 ) ) * vec3( 1.24, 1.21, 1.15 ) * air;
        vec3 surface = ground * ( shade + vec3( 0.010, 0.013, 0.020 ) ); // + clair de Terre
        light += min( surface, 1.0 ) * disc * ( 1.0 - light * min( shade, 1.0 ) );
      }
      // La clarté de la lune noie les astres voisins : la Voie lactée ne s'arrête donc pas net au
      // bord de la face sombre, qui se fond dans le ciel au lieu d'y faire une ombre.
      // Sans air, pas de voile : il noircirait le fond choisi par l'hôte, et la face sombre cache
      // simplement ce qu'il y a derrière elle.
      float veil = opacity * sqrt( lit ) * risen * 0.95 * exp( -away / ( moonRadius * 5.0 ) );
      return vec4( light * moonIntensity, max( disc, veil ) * min( 1.0, moonIntensity ) );
    }

    void main() {
      vec3 direction = normalize( vDirection );
      float upness = dot( direction, up );
      float sunHeight = dot( vSunDirection, up );

      // Hauteur au-dessus de l'horizon VISIBLE (0) jusqu'au zénith (1). En altitude il passe
      // sous l'horizontale locale : mesuré depuis celle-ci, tout le ciel à l'écran tombait
      // dans la même bande et se peignait d'un gris uni.
      float skyHeight = clamp( ( upness + horizonDip ) / ( 1.0 + horizonDip ), 0.0, 1.0 );

      // En montant, le zénith s'efface avant l'horizon : les étoiles apparaissent par le haut,
      // l'atmosphère reste en liseré sur la Terre. Au sol (opacity = 1), le ciel est plein.
      float fade = pow( opacity, 1.0 + 6.0 * skyHeight );
      float sunsetAmount = ( 1.0 - smoothstep( ${floats(SUNSET.amount)}, sunHeight ) ) * sunset;
      gl_FragColor = vec4( 0.0, 0.0, 0.0, fade * daylight );

      // Sauté quand rien n'en resterait : espace, nuit pleine, ou coucher qui recouvre tout.
      bool airlit = opacity > 0.0 && daylight > 0.0;
      if ( airlit && sunsetAmount < 1.0 ) {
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

        vec3 texColor = ( Lin + L0 ) * 0.04 + vec3( 0.0, 0.0003, 0.00075 );

        // Exposition douce, sur la LUMINANCE : appliquée par couleur, elle poussait chaque canal
        // vers le blanc et délavait le bleu en gris. Plafonnée sous le blanc : le soleil doit
        // rester ce qu'il y a de plus lumineux.
        float luminance = max( 1e-5, dot( texColor, vec3( 0.2126, 0.7152, 0.0722 ) ) );
        float exposed = 0.62 * ( 1.0 - exp( -0.95 * luminance ) );
        texColor *= exposed / luminance;
        texColor = max( vec3( 0.0 ), mix( vec3( exposed ), texColor, 1.25 ) );
        texColor /= max( 1.0, max( texColor.r, max( texColor.g, texColor.b ) ) );

        // Brume d'horizon : bleu pâle. Seul, le modèle y vire au gris rosé.
        texColor = mix( texColor, exposed * vec3( 0.86, 1.0, 1.16 ), 0.85 * exp( -skyHeight * 9.0 ) );

        // Plus on monte, moins il y a d'air au-dessus : le zénith fonce, l'horizon reste clair.
        texColor *= 1.0 - 0.75 * smoothstep( 0.05, 0.18, horizonDip ) * smoothstep( 0.0, 0.5, skyHeight );
        gl_FragColor.rgb = texColor;

        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }

      float overcast = 0.0;
      if ( airlit ) {
        if ( sunsetAmount > 0.0 ) {
          gl_FragColor.rgb = mix( gl_FragColor.rgb, sunsetColor( direction, skyHeight, sunHeight ), sunsetAmount );
        }
        vec4 cloud = clouds( direction, upness, sunHeight, sunsetAmount );
        gl_FragColor.rgb = mix( gl_FragColor.rgb, cloud.rgb, cloud.a );
        overcast = cloud.a;
      }

      // De nuit, l'atmosphère se calcule en NOIR : opaque, elle cachait les étoiles sans rien
      // montrer. Elle devient transparente, et la nuit (couleurs d'écran) s'AJOUTE aux étoiles.
      gl_FragColor.rgb = min( gl_FragColor.rgb, 1.0 ) * gl_FragColor.a;
      float night = ( 1.0 - daylight ) * fade;
      if ( night > 0.0 ) {
        vec3 glow = mix( ${glsl(HORIZON.night)}, vec3( 0.02, 0.032, 0.075 ), pow( skyHeight, 0.45 ) );
        gl_FragColor.rgb += glow * nightGlow * night;
      }

      // La lune se voit partout où l'air éclairé ne la noie pas : la nuit, et depuis l'espace.
      // Sous l'horizon (sol pas encore chargé, ou coupé par la distance de vue du mode
      // piéton) : ni étoiles ni lune.
      float above = smoothstep( -0.01, 0.0, upness + horizonDip );
      float unlit = 1.0 - gl_FragColor.a;
      vec4 m = unlit > 0.0 && above > 0.0 && moonIntensity > 0.0 ? moon( direction ) : vec4( 0.0 );
      gl_FragColor.rgb += m.rgb * above * unlit;
      gl_FragColor.a += max( m.a * above * unlit, ( 1.0 - above ) * night );

      // Soleil en dernier, sur l'air comme sur le vide. Fusion « écran » : la lumière s'ajoute sans
      // jamais saturer en aplat.
      vec4 sun = sunLight( direction, above, overcast );
      gl_FragColor = 1.0 - ( 1.0 - min( gl_FragColor, 1.0 ) ) * ( 1.0 - sun );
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
 * par-dessus. Le fondu vient du blending alpha (cf. `BACKGROUND`) ; à `opacity = 0` il ne reste
 * que le soleil et la lune. Le moteur pilote ses uniforms.
 */
export class Sky extends Mesh {
  declare material: ShaderMaterial

  constructor(horizon: HorizonUniforms) {
    super(
      new BoxGeometry(1, 1, 1),
      new ShaderMaterial({
        name: 'SkyShader',
        // Ajoutés APRÈS le clone, qui casserait le partage avec la voûte.
        uniforms: { ...UniformsUtils.clone(SkyShader.uniforms), ...horizon },
        vertexShader: SkyShader.vertexShader,
        fragmentShader: SkyShader.fragmentShader,
        side: BackSide,
        ...BACKGROUND,
      }),
    )
    this.frustumCulled = false
    // Entre les étoiles (-1) et le fond de carte (océan -0.9, tuiles -0.8) : le ciel se
    // pose sur les étoiles, et la carte se peint par-dessus lui.
    this.renderOrder = -0.95
  }

  /** Accès typé aux uniforms (le champ `material.uniforms` de Three est indexé faiblement). */
  get uniforms(): SkyUniforms {
    return this.material.uniforms as unknown as SkyUniforms
  }

  /** Libère les ressources GPU. Le ciel possède son teardown, comme les autres primitives de fond. */
  dispose(): void {
    this.geometry.dispose()
    this.material.dispose()
  }
}
