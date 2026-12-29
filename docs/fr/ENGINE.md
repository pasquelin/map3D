# Moteur — le niveau bas

**Français** · [English](../en/ENGINE.md) · [↑ Index](README.md)

Ce que `<Map>` monte, ce que les couches consomment, et par où passer quand l'API
React ne suffit pas.

À lire si vous écrivez une **couche custom**, si vous intégrez map3d **hors React**, ou
si vous voulez comprendre pourquoi certaines API de haut niveau sont faites ainsi.

---

## 1. `MapEngine`

Scène Three, `TilesRenderer` (Google Photorealistic 3D Tiles ou tileset custom),
`GlobeControls` (navigation façon Google Earth), globe ellipsoïde de repli, boucle de
rendu.

Le repère est **géocentrique (ECEF)** : c'est ce qui **ancre** markers et formes à leur
coordonnée géographique, au lieu de les recaler par frame.

```ts
const engine = useMap()   // ou map.current?.engine
```

### Membres publics

| Membre | Rôle |
|---|---|
| `scene`, `threeCamera`, `renderer`, `labelRenderer` | Three brut |
| `tiles`, `controls` | `TilesRenderer` et `GlobeControls` |
| `camera` | le contrôleur `Camera` (vols, cadrage, suivi) — cf. [CAMERA.md](CAMERA.md) |
| `projection` | conversions géo ↔ monde ↔ écran, hauteurs de terrain |
| `overlayAnchor` | groupe parent des overlays DOM ancrés (markers) |
| `annotations` | groupe parent des couches drapées — **hérite du masquage pendant l'intro** |
| `tags` | filtre par tags partagé (`TagFilter`) |
| `search` | registre de recherche (`SearchRegistry`) |
| `markers` | inventaire des markers (`MarkerRegistry`) |
| `clusters` | registre de regroupement (`ClusterRegistry`) — alimenté par les couches, consommé par `<ClusterSurface>` |
| `selectables` | registre des sélectionnables au marquee |
| `erasables` | registre des objets hôte effaçables par la gomme (`ErasableRegistry`) |
| `counters` | compteurs du panneau de diagnostic (`CounterRegistry`) |
| `catalog` | registre des sources de catalogue (`CatalogRegistry`) — cf. [CATALOG.md](CATALOG.md) |
| `enrichment` | orchestrateur d'enrichissement au pick de bâtiment (`PluginEnrichment`) — cf. [PLUGINS.md](PLUGINS.md) |
| `drag` | registre du drag-and-drop (`DragRegistry`) |
| `ready` | booléen synchrone (cf. [CAMERA.md § 2](CAMERA.md#2--la-carte-est-prête--ready)) |
| `interactive` | mode courant (`true` \| `'view'` \| `false`) |

### Méthodes

```ts
engine.addLayer(layer) / engine.removeLayer(layer)
engine.setConfig(config)
engine.setInteractive(mode)
engine.setDrawing(active) / engine.setDrawingSuspended(suspended)
engine.setMapMode('3d' | 'plan') / engine.getBasemap() / engine.setTrafficVisible(v)
engine.flyToTopDown() / engine.flyToGlobe() / engine.tiltBy(step)
engine.setDragMode('pan' | 'rotate') / engine.getDragMode()
engine.getView()                                     // { center, zoom, bounds }
engine.pickLatLngAtClient(clientX, clientY, fallbackToEllipsoid?)
engine.terrainHeight
engine.invalidate() / engine.stats()
engine.start() / engine.stop() / engine.setSize(w, h) / engine.dispose()
```

`pickLatLngAtClient` est le pont entre un `PointerEvent` et une coordonnée : raycast
sur le terrain, repli optionnel sur l'ellipsoïde si le pointeur sort du globe.

### Rendu à la demande

Carte immobile, la boucle reproduisait 60 fois par seconde une image identique. Elle
tourne toujours — les couches avancent, les tuiles arrivent, les gestes répondent — mais
les deux passes de **rendu** (WebGL et overlays DOM) ne s'exécutent que si quelque chose
l'a demandé (`performance.renderOnDemand`).

Le moteur le fait pour tout ce qu'il pilote : mouvement de caméra, interaction, tuiles en
vol, changement de mode ou de réglage. Une couche le fait pour son travail en cours, via
`ctx.invalidate()`. Il ne reste à l'hôte qu'à appeler `engine.invalidate()` s'il touche à
la scène three.js directement.

```ts
engine.invalidate()          // peindre les prochaines frames
engine.stats()               // → MapStats : drawCalls, triangles, painted/frames, …
```

`stats()` lit les compteurs que le renderer tient déjà (coût nul). Les deux à regarder en
premier : `painted` face à `frames` — à carte immobile, l'écart mesure exactement ce que le
rendu à la demande économise — et `resolutionScale`, qui dit si le GPU tient la cadence
(`performance.adaptiveResolution`).

---

## 2. Events

```ts
const off = engine.on('viewport', (view) => refetch(view.bounds))
```

| Event | Charge | Cadence |
|---|---|---|
| `camera` | `CameraState` | **chaque mouvement** — pas de réseau ici |
| `viewport` | `MapView` | après stabilisation |
| `click` | `{ latLng, originalEvent }` | clic sur la carte |
| `dragmode` | `'pan' \| 'rotate'` | changement de mode |
| `basemap` | `{ mode, traffic, canPlan, can3d, trafficAvailable, canPickBuildings, credits }` | changement de fond **ou de capacités** |
| `pedestrian` | `PedestrianState` | entrée/sortie du mode piéton, immersion, disponibilité, rotation perceptible — cf. `usePedestrian` ([HOOKS.md](HOOKS.md)) |
| `buildingpickmode` | `boolean` | l'outil « sélectionner un bâtiment » vient d'être armé ou quitté |
| `buildingclick` | `{ hit: { ref, info }, originalEvent }` | un bâtiment du volume interne a été cliqué, l'outil actif — cf. [BUILDINGS.md](BUILDINGS.md) |
| `graticule` | `boolean` | la grille de coordonnées vient d'être allumée ou éteinte |
| `templatesave` / `templateremove` / `templateapply` | cf. [TEMPLATES.md](TEMPLATES.md) | création/renommage, suppression, application d'un template |
| `ready` | `MapEngine` | **une seule fois**, rejoué pour qui s'abonne après coup |

Version React : `useMapEvents({ onClick, onCameraChange, onViewportChange, onReady })`.

### `BasemapState` — l'état du fond ET ses capacités

`basemap` ne dit pas seulement ce qui est affiché, mais ce qui est **possible** : les
fournisseurs de tuiles n'offrent pas les mêmes options (cf. [TILES.md](TILES.md)). Une UI
lit ces drapeaux plutôt que de redériver la règle — c'est ainsi que `<MapControls>` retire
le bouton trafic là où il n'aurait rien à allumer.

| Champ | Sens |
|---|---|
| `mode` | `'plan'` (carte plate) ou `'3d'` (volume) |
| `traffic` | calque trafic allumé |
| `canPlan` | une carte plate est servable : clé Google en `external`, votre `origin` ou le service public en `internal`. Sans elle, le groupe de boutons du fond n'a rien à proposer |
| `can3d` | du volume est servable : tileset photoréaliste en `external`, relief/bâtiments en `internal`. **Informatif** — ne masque aucun bouton |
| `trafficAvailable` | trafic proposable : fond 2D présent, hors mode 3D, servi par Google — ou fond interne pouvant l'**emprunter** (clé Google + `providers.tiles.trafficViaExternal`) |
| `canPickBuildings` | un bâtiment est **désignable** : volume interne (emprises MVT extrudées, chacune avec son identité) — le photoréaliste externe, maillage fusionné, est hors de portée par nature |
| `credits` | mentions légales (`{ label, url }`) dues par les tuiles **à l'écran** ; la carte les affiche en bas à droite, vide sous Google |

`engine.supportsBasemap2d` reste disponible : c'est l'alias historique de `canPlan`.
`setMapMode('plan')` sans `canPlan`, comme `setTrafficVisible(true)` sans
`trafficAvailable`, sont **sans effet** — un état accepté sans rien à l'écran vaut moins
qu'un refus net.

Ces drapeaux sortent d'une fonction pure exportée, `deriveBasemapCapabilities(mode, support,
traffic)`, dont l'entrée `BasemapSupport` décrit ce que le moteur sait de ses sources — cf.
[TILES.md § 4](TILES.md#4-ce-que-linterface-propose-capacités).

---

## 3. Écrire une couche

```ts
type Layer = {
  update(ctx: FrameContext): void    // avance l'état 3D (géométrie)
  project(ctx: FrameContext): void   // écrit les overlays DOM — passe d'ÉCRITURE pure
  dispose(): void
  setConfig?(config: MapConfig): void
  setGrounded?(grounded: boolean): void  // caméra au ras du sol (mode piéton)
}

type FrameContext = {
  camera: THREE.PerspectiveCamera
  cameraState: CameraState
  projection: Projection
  view: MapView
  size: { width: number; height: number }
  dt: number                          // secondes depuis la frame précédente
  invalidate(): void                  // « j'ai de quoi changer l'image »
}
```

La séparation `update` / `project` n'est pas cosmétique : **toutes les lectures de
layout se font en `update`, toutes les écritures en `project`**. Les mélanger provoque
un layout thrashing dès qu'il y a plus d'une poignée d'overlays.

`invalidate()` est à appeler tant que la couche a du travail en cours — animation,
géométrie en construction, données qui arrivent. Sans lui, le moteur peut sauter le rendu
de la frame : la couche continue d'être `update`/`project`, mais son résultat n'est pas
peint, et l'animation se fige jusqu'au prochain mouvement. Le signaler ne coûte rien.

⚠️ La passe `project` **lit** les matrices monde, elle ne les écrit pas : le moteur descend
la scène des overlays une fois, entre les deux passes. Une couche qui appelle
`getWorldPosition()` par élément refait donc, par élément et par frame, une remontée de
chaîne déjà faite pour tous — lire `obj.matrixWorld` suffit.

`setConfig` est diffusé **par le moteur** (à l'ajout, puis à chaque `setConfig`), et
non par un wrapper React : câblé côté React, l'effet de l'enfant s'exécuterait avant
celui du parent qui pose la nouvelle config — la couche lirait donc l'ancienne, sans
que sa dépendance rebouge.

`setGrounded` emprunte le même canal, à l'entrée et à la sortie du mode piéton. Ce n'est
pas un réglage mais un **état de vue** : il change avec la caméra, pas avec ce que l'hôte
demande. Une couche qui drape des annotations plates s'en sert pour décider leur test de
profondeur — vue du ciel une forme au sol se dessine par-dessus le relief, sinon elle
serait occluse et invisible ; à hauteur d'homme on est *dedans*, et la même règle lui
ferait recouvrir tout l'écran.

⚠️ Cet état se relit **à chaque construction de géométrie**, jamais une fois pour toutes :
un drape peut être reconstruit à tout instant par le resettle LOD, et il renaîtrait avec
le mauvais réglage. Retoucher les matériaux déjà en scène ne suffit donc pas.

La couche de markers l'écoute aussi, pour une autre raison : elle y **coupe son test
d'horizon**. `isAboveHorizon` suppose une caméra qui domine la scène ; à hauteur d'homme la
courbure ne pèse plus rien sur la portée de vue, et le test se réduit à « le point est-il
plus bas que les yeux » — il masquait alors tout marker posé en hauteur, c'est-à-dire sur
un toit, donc la quasi-totalité d'entre eux en ville.

### Le montage React

```tsx
export function MaCouche({ items }: Props) {
  const engine = useMap()
  const layerRef = useRef<MaCoucheCore | null>(null)

  useEffect(() => {
    const layer = new MaCoucheCore(engine.annotations, engine.projection)
    engine.addLayer(layer)
    layerRef.current = layer
    return () => {
      engine.removeLayer(layer)   // `dispose()` est appelé par le moteur
      layerRef.current = null
    }
  }, [engine])

  useEffect(() => {
    layerRef.current?.setItems(items)
  }, [items])

  return null   // une couche ne rend rien : elle pilote la scène
}
```

`engine.addLayer` / `removeLayer` sont le contrat public. `<ShapeLayer>` et
`<PathLayer>` passent en interne par deux helpers (`useLayer`, `useLayerSync`) qui
factorisent ce patron ; ils **ne sont pas exportés** — recopiez les deux effets.

### Si la couche est drapée au sol

En interne, la lib mutualise le protocole dans `DrapedLayer` (mémoïsation des hauteurs,
raffinement LOD par lots, rebuild à la bande d'épaisseur, réapplication des bases au
rebase, purge des drapes invalides) — mais **cette classe n'est pas exportée** : on ne
peut pas en hériter depuis l'extérieur.

Ce qui l'est, et qui en porte le morceau difficile : **`AnchorHeightCache`** — raycast
amorti, retentative des tuiles absentes, invalidation 2D ↔ 3D. Construisez-le avec
`(projection, config.performance.resettle.retryFrames)` et interrogez-le par frame
plutôt que de raycaster vous-même.

---

## 4. `Projection`

| Méthode | Rôle |
|---|---|
| `latLngToWorld(p, out?, height?)` / `worldToLatLng(v)` | géo ↔ monde |
| `worldToScreen(v, camera, out?)` | monde → écran (`{ sx, sy, z }`) |
| `worldNormal(p, out?)` | normale à la surface |
| `pickLatLng(x, y, camera)` / `pickEllipsoidLatLng(x, y, camera)` | écran → géo (terrain / ellipsoïde) |
| `pickHeight(x, y, camera)` / `heightAtWorld(v)` | hauteur sous un point |
| `resolveAnchorHeight(p)` | hauteur d'ancre, `null` si non résolue |
| `sampleGroundHeight(p, radius?)` / `sampleSurfaceHeight(p, maxDrop?)` | échantillonnage du sol |
| `sampleGroundHeightCached(p)` | le précédent, mémoïsé par cellule (`performance.groundSample`) — à préférer dans une boucle de frame : un appel exact coûte 9 raycasts |
| `setGroundPlane(h)` | niveau de rue **analytique** — court-circuite `sampleGroundHeight` |
| `metersPerPixel(p, camera, viewportH, height?)` | résolution — c'est ce qui convertit une épaisseur px → mètres |
| `groundDistance(a, b)` | distance au sol |
| `getENUAxes(...)` / `enuBasis(...)` / `enuBasisFor(anchor, out, height?)` | repère local |
| `isAboveHorizon(worldPos, cameraPos)` | occlusion par le globe — ne vaut que si la caméra domine la scène (cf. `setGrounded`) |
| `setViewDirection(camera)` puis `isBehindCamera(worldPos, camPos)` | dos de la caméra, indépendamment du `far`. Le sens de visée se pose **une fois par passe** : `getWorldDirection` réinverse la matrice monde de la caméra à chaque appel |
| `isReady()` | la projection résout des hauteurs |

`EnuFrame` est la façade pratique : `frame.local(latLng)` / `frame.toLatLng(pt)` /
`frame.group()`.

---

## 5. Les registres

Le même patron partout : **une couche s'inscrit comme fournisseur, un consommateur
interroge sans connaître aucune couche.** C'est ce qui permet à des éléments créés à
l'exécution (formes dessinées, symboles posés) d'être cherchables, sélectionnables et
inventoriables sans que `<Map>` ait à les inventorier.

| Registre | Fournisseur | Consommateur |
|---|---|---|
| `engine.tags` | couches (`report(source, counts)`) | panneau « Couches », filtrage |
| `engine.clusters` | couches de markers (`ClusterContributor`) | `<ClusterSurface>` — l'index de regroupement **unique de la carte** |
| `engine.search` | couches (`register` + `report`) | `<SearchBox>` |
| `engine.markers` | couches de markers | outil loupe, moteur de relations |
| `engine.selectables` | couches de markers, couches custom | marquee de l'outil sélection |
| `engine.drag` | `useDraggable` / `useDropZone` | l'état du geste lui-même |
| `engine.counters` | couches et surfaces | compteurs de diagnostic | le panneau `<StatsPanel>` |

### `MarkerRegistry` (`engine.markers`)

```ts
type MarkerProvider = {
  markersInBounds?(bounds: Bounds): MarkerData[]
  markerById?(id): MarkerData | null
  visualNodeOf?(id): VisualNode | null   // le cluster qui agrège ce marker, ou lui-même
}
```

Les trois méthodes sont **facultatives** : un fournisseur ne déclare que ce qu'il sait.
`<ClusterSurface>` ne connaît aucune donnée source mais est seule à savoir quelle
pastille agrège quoi, et ne déclare donc que `visualNodeOf`.

`visualNodeOf` répond depuis l'état de clustering **déjà calculé** : interroger ne
déclenche aucun recompute et ne change jamais le zoom. C'est ce qui permet aux liens de
relation de viser un cluster sans l'éclater.

### `ClusterRegistry` (`engine.clusters`)

```ts
type ClusterContributor = {
  key: string                              // clé STABLE de la couche (`useId()`)
  points(): readonly MarkerData[]          // ce que la couche afficherait
  idOf(m: MarkerData): string | number     // sa clé, telle que la couche la voit
  place(placement: ClusterPlacement): void // ce qu'elle doit poser, et où
  row?(m: MarkerData): ClusterRow          // sa ligne dans la liste d'une pastille, et son clic
  coreSize?(): number                      // met en avant : ses markers deviennent le centre des pastilles
  coreMinZoom?: number                     // zoom à partir duquel ils prennent ce centre
}
```

Le contrat tient en deux gestes : la couche **donne** ses points, et **pose** ce que la
surface lui rend (`absorbed` : agrégés dans une pastille, à ne pas poser ; `moved` :
décollés par l'éventail). Elle ne connaît ni les autres couches, ni les pastilles.

`coreSize` change le rôle de la couche : ses points ne sont plus regroupés. Ils désignent, par leur `id`, des
markers d'autres couches. Celui qu'une pastille agrège en devient le centre, à ce diamètre, avec l'image de `row`.

`row` sert avec `clustering.inseparable: 'list'` et pour l'image d'un `coreSize`. Sans elle, le point est listé par son
titre, sans action. `ClusterRow.menu()` est relu tant que le menu est ouvert : aucun effet de bord.
Quand il change sans que les points changent, appelle `engine.clusters.rows.itemsChanged()`.

`key` préfixe les uid du registre : deux couches peuvent porter le même id métier, et un
rang attribué à l'inscription changerait à chaque remontage — donc tous les uid, le cache
de feuilles de l'index et les clés DOM des pastilles. `place` n'est appelée que lorsque
le placement de CETTE couche a réellement changé.

### `SelectableRegistry` (`engine.selectables`)

```ts
type SelectableProvider = {
  screenItems(): { id, x, y }[]
  setSelected(ids: ReadonlySet<string | number>): void
  info(id): { type: string } | null
}
```

Branchez-y votre propre couche pour la rendre sélectionnable au marquee.
`itemsChanged()` signale une modification (prune de la sélection).

### `ErasableRegistry` (`engine.erasables`)

Miroir de `selectables` pour la **gomme**, mais séparé : un objet effaçable n'est pas pour
autant sélectionnable, et réciproquement. Une couche hôte y branche un provider ; le
`DrawLayer` l'interroge au clic ou au finalize d'un marquee, jamais par frame.

```ts
type ErasableProvider = {
  readonly kind: HostLayerKind   // 'path' | 'shape' — régi par `config.erase.targets`
  items(): ErasableItem[]        // { id, ring: LatLng[], closed, kind } — seulement les objets `erasable`
  has(): boolean                 // répond SANS construire la liste : décide si la gomme a lieu d'être
}
const off = engine.erasables.register(provider)
```

La lib ne possède pas ces objets (ce sont vos props) : elle n'en connaît qu'un anneau
géodésique, et la suppression effective passe par votre `onErase`. `all()` concatène les
objets de tous les providers ; `hasAny(targets)` répond au premier trouvé, sans rien allouer.

### `CounterRegistry` (`engine.counters`)

Ce que la vue **contient réellement**, pour le panneau de diagnostic (`<StatsPanel>`). Une couche s'y inscrit et déclare ses éléments ; le panneau agrège.

```ts
const off = engine.counters.register({
  stats: (bounds) => ({ kind: 'shapes', visible: countIn(bounds), total: all.length }),
})
// `off()` au démontage — un compteur qui survit à sa couche affiche un chiffre figé.
```

⚠️ **Strictement en lecture.** Un compteur ne décide de rien : retirer ce registre rendrait le panneau vide, et c'est tout. C'est la condition pour qu'un outil de mesure ne devienne pas la cause de ce qu'il mesure.

`stats(bounds)` reçoit le cadre de la vue et n'est appelé qu'à la cadence du panneau (`performance.readoutRefreshMs`), **et seulement pendant qu'il est ouvert** — c'est là, jamais dans une passe de frame, que le balayage se paie.

`engine.viewStats(out)` rend l'instantané complet (contenu, rendu, tuiles) en écrivant dans `out`, réutilisable d'un appel à l'autre.

`statLevel(value, threshold)` est le verdict (`'ok' | 'warn' | 'bad'`) que le panneau applique à chaque grandeur d'après `performance.statThresholds` — exporté pour un panneau maison qui colore ses propres cellules. Le sens se déduit de l'ordre des deux bornes (`ok < warn` : petit est bon, comme les triangles ; `ok > warn` : grand est bon, comme les fps), et une valeur non finie rend `'ok'` — une grandeur qu'on ne sait pas encore mesurer n'est pas une alerte, la peindre en rouge apprendrait à ignorer le rouge.

### `DragRegistry` (`engine.drag`)

Source de vérité du drag-and-drop : zones (`registerZone`), acceptation
(`acceptsAny(payload)`), phase du geste, `onZonesChange`. Piloté par la couche React —
`useDraggable`, `useDropZone`, `useMapDropZone`.

### `PersistedVersionedStore` (socle de `engine.plugins` / `engine.templates`)

Base commune des deux registres persistés : store versionné pour `useSyncExternalStore`
(`version`, `on`) + persistance localStorage **débouncée** (`dispose()` flush au démontage).
La sous-classe n'implémente que `serialize()` — ce qu'elle écrit. Exportée pour bâtir un
registre custom sans réécrire ces précautions.

---

## 6. Interception de pointeur

Un outil (dessin, loupe) s'arme en posant un `PointerInterceptor` sur `engine.inputInterceptor` :

```ts
type PointerInterceptor = (phase: 'down' | 'move' | 'up', latLng: LatLng | null, event: PointerEvent) => boolean

engine.inputInterceptor = monIntercepteur   // `null` pour désarmer
```

`latLng` est déjà résolu par le moteur (raycast sur le terrain) : l'intercepteur n'a pas
à repicker lui-même le point sous le pointeur.

Rendre `true` **consomme** l'événement : la caméra ne bouge pas. C'est ce qui rend le
dessin et la loupe **mutuellement exclusifs** — il n'y a qu'un intercepteur.

Un appui consommé (`true` en phase `down`) donne **tout le geste** à l'outil : son relâché
n'émet jamais de `click` carte, même si l'intercepteur rend `false` en phase `up` ou a été
désarmé entre-temps (outil qui se relâche à l'appui, comme la validation d'un graphique
multi-points au double-clic). En mode dessin, pan et rotation restent gelés jusqu'au
relâché, sauf barre espace enfoncée.

`setDrawingSuspended(true)` le neutralise temporairement : c'est ce que fait la barre
espace (pan caméra pendant un tracé, qui reprend exactement où il en était).

En mode figé (`interactive` ≠ `true`), l'intercepteur n'est plus appelé du tout.

### Molette

```html
<div data-m3d-wheel-surface>…</div>
```

`WHEEL_SURFACE_ATTR` marque une **surface carte** : un overlay au-dessus du canvas dont
la molette doit zoomer la carte (markers, marquee, zone de la loupe). Les barres et
panneaux ne le portent pas — leur molette ne zoome pas.

C'est une **donnée portée par l'élément**, pas une liste de classes connue du moteur :
une nouvelle surface se déclare elle-même, sans toucher au core, et renommer une classe
CSS ne casse rien.

---

## 7. Utilitaires transverses

| Export | Rôle |
|---|---|
| `MapMath` | `altitudeForZoom`, `zoomForAltitude`, `clamp`, `metersPerPixelAt`, easings… |
| `CAMERA_FOV`, `TILE_SIZE` | constantes à source unique |
| `fetchWithPolicy(url, init, policy)` / `HttpError` | timeout, réessais, backoff exponentiel **jitteré** |
| `fetchJsonWithPolicy<T>(url, init, policy)` | idem, et lit le corps JSON sous le même timeout. À préférer pour du JSON : `fetchWithPolicy` rend la main dès les en-têtes |
| `setGeometryWarner(fn \| null)` | rediriger (ou couper) les avertissements de géométrie |
| `injectStyles()`, `themeToVars()`, `configToVars()`, `tilesFilterCss()` | feuille de styles et variables CSS |
| `svgToDataUri(svg)` | SVG → data-URI, idempotent |
| `boundsContains(bounds, p)` | test d'appartenance à un cadre géo |
| `resolveLocale()` / `resolveRegion()` | 🌍 résolution de `'auto'` en locale/région effectives |
| `DEFAULT_STROKE_OPACITY`, `MEASURE_STROKE_OPACITY` | opacités de trait de référence |
| `VERSION` | version du paquet, lue dans `package.json` au build — pour un diagnostic ou un garde-fou de compatibilité côté hôte |
| `RemoveButton` / `REMOVE_ICON_PATH` | bouton « supprimer » partagé (`label`, `withText?`, `className?`, `onRemove`) — barre d'état de relation, dock, indice de retrait au drag — et son tracé d'icône `mdiClose` ; pour qu'un geste de retrait maison ait le même visage |

**Sur `setGeometryWarner`** : les géométries dont les coordonnées ne sont pas finies
sont écartées et signalées **une fois par origine**. Redirigez-les vers le journal de
votre application, ou coupez-les (`null`) — une lib n'a pas à écrire d'autorité dans la
console de l'application.

**Sur `fetchWithPolicy`** : réessayer sans attendre est ce qu'il ne faut pas faire face
à un serveur en difficulté — les trois tentatives partent dans la même poignée de
millisecondes, frappent l'incident qui n'a pas eu le temps de passer, et n'ont
pratiquement aucune chance de réussir là où la première a échoué, pour trois fois le
coût. D'où le backoff doublé et jitteré (`config.providers.*.fetch`).

---

## 8. Sans React

Le core est utilisable seul : `MapEngine`, `Camera`, `Projection`, `TagFilter`,
`ShapeLayer`, `PathLayer`, `DrawLayer`, `ClusterEngine`, `RelationEngine`,
`ViewportController`, `SearchRegistry`. Aucun de ces modules n'importe React.

Le moteur de relations en particulier est publié **avec son contrat**, pas seulement
son composant : il tourne côté serveur ou en test avec un fournisseur factice (ni
Three, ni React, ni `fetch`).

---

**Options du constructeur** (`MapEngineOptions`) : parmi elles, `landColor?: string` peint les
terres du globe de repli — sous React, `<Map>` y passe `theme.globe.landColor`.
`tileset3d?: Tileset3dSource` branche la source des tuiles 3D photoréalistes, lue une fois à
la construction ; elle prime sur `googleMapsApiKey` pour le volume
(cf. [TILES.md § 7](TILES.md#7-le-volume-photoréaliste--sa-source)).

## Voir aussi

- [HOOKS.md](HOOKS.md) — les façades React de tout ceci
- [CAMERA.md](CAMERA.md) — `Camera`, events de vue, fond de carte
- [CONFIG.md](CONFIG.md) — tous les budgets et seuils cités ici
- [ZONES.md](ZONES.md) — `DrapedLayer` en pratique
- [BUILDINGS.md](BUILDINGS.md) — `buildingMenu`, sélection de bâtiments
- [TEMPLATES.md](TEMPLATES.md) — événements `templatesave` / `templateremove` / `templateapply`
