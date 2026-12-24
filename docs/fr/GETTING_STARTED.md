# Démarrage

**Français** · [English](../en/GETTING_STARTED.md) · [↑ Index](README.md)

D'un dossier vide à une carte en ligne. Chaque étape a été exécutée sur des projets neufs
Vite 9, Next.js 16 et Electron.

1. [Installer](#1-installer)
2. [Votre première carte](#2-votre-première-carte)
3. [Votre framework](#3-votre-framework)
4. [Choisir le fond de carte](#4-choisir-le-fond-de-carte)
5. [Activer la 3D photoréaliste](#5-activer-la-3d-photoréaliste)
6. [L'adapter à votre application](#6-ladapter-à-votre-application)
7. [Avant la production](#7-avant-la-production)

---

## 1. Installer

```bash
npm i @pasquelin/map3d three react react-dom
```

| Prérequis | Version |
|---|---|
| `react`, `react-dom` | 19 |
| `three` | 0.160 ou plus |
| Navigateur | WebGL 2 |

Aucune feuille de style à importer : la lib injecte la sienne. Les types TypeScript sont dans le
paquet. Ajoutez `@types/three` (`npm i -D @types/three`) si votre code manipule des objets three.js.

## 2. Votre première carte

```tsx
import { Map, markersLayer, type MarkerData } from '@pasquelin/map3d'

type Place = { note: string }

const places: MarkerData<Place>[] = [
  { id: 1, type: 'monument', position: { lat: 48.8584, lng: 2.2945 }, title: 'Eiffel Tower', data: { note: 'Built in 1889' } },
  { id: 2, type: 'museum', position: { lat: 48.8606, lng: 2.3376 }, title: 'Louvre', data: { note: 'Closed on Tuesday' } },
]

export default function CityMap() {
  return (
    <div style={{ height: '100vh' }}>
      <Map
        center={{ lat: 48.8584, lng: 2.3159 }}
        zoom={13}
        layers={[markersLayer<Place>({ points: places, cluster: { enabled: true } })]}
      />
    </div>
  )
}
```

Vous obtenez une carte complète : fond de carte, barre de dessin à gauche, navigation à droite,
regroupement des markers et raccourcis clavier. Rien d'autre n'est à monter.

> **Le conteneur doit avoir une hauteur.** La carte remplit son parent. Un parent sans hauteur
> donne une page vide : c'est le problème le plus fréquent au premier essai.

## 3. Votre framework

### Vite

Rien à configurer. Affichez `<CityMap />` depuis `App.tsx`.

### Next.js (App Router)

Mettez la carte dans son propre fichier, qui commence par `'use client'` :

```tsx
// components/CityMap.tsx
'use client'

import { Map, markersLayer } from '@pasquelin/map3d'
// … le composant du § 2
```

```tsx
// app/page.tsx — reste un Server Component
import CityMap from '@/components/CityMap'

export default function Page() {
  return <CityMap />
}
```

La directive est obligatoire, car `markersLayer()` est un appel de fonction : un Server Component
ne peut pas appeler une fonction cliente. `dynamic(…, { ssr: false })` est inutile : la page se
prérend.

### Electron

Rien à configurer dans la fenêtre, que vous chargiez une adresse ou un fichier local (`loadFile`).

### Ne charger la carte qu'au besoin

Dans une application Vite neuve, la page entière — React, three.js et map3d — pèse environ
**516 ko** compressés. Si la carte n'est pas sur le premier écran, séparez-la :

```tsx
import { lazy, Suspense } from 'react'

const CityMap = lazy(() => import('./CityMap'))

export const Page = () => (
  <Suspense fallback={null}>
    <CityMap />
  </Suspense>
)
```

Le SDK des symboles MIL-STD (1,4 Mo compressés) est déjà à part : seule une carte qui affiche des
symboles le télécharge.

## 4. Choisir le fond de carte

**Vous n'avez rien à régler pour commencer.** Sans serveur ni clé, la carte utilise deux services
publics gratuits, sur `localhost` comme sur votre domaine :

| Calque | Service |
|---|---|
| fond 2D | [OpenStreetMap](https://operations.osmfoundation.org/policies/tiles/) |
| bâtiments 3D | [OpenFreeMap](https://openfreemap.org) |

La carte affiche les mentions exigées par ces services. Ne les masquez pas.

⚠️ **Ces services sont sans garantie.** Ils peuvent limiter ou couper l'accès sans prévenir. Pour une
application professionnelle ou un fort trafic, utilisez votre propre source :

| Vous voulez | Réglez |
|---|---|
| le plan 2D de Google | `googleMapsApiKey` et `providers.tiles.provider: 'external'` |
| votre serveur de tuiles | `providers.internal.origin` |
| un autre fournisseur XYZ | `providers.tiles.internalTileUrl`, avec son adresse complète |

```tsx
// Google
<Map
  center={{ lat: 48.8584, lng: 2.3159 }}
  zoom={13}
  googleMapsApiKey={import.meta.env.VITE_GOOGLE_MAPS_KEY}
  config={{ providers: { tiles: { provider: 'external' } } }}
/>
```

```tsx
// Votre serveur
<Map
  center={{ lat: 48.8584, lng: 2.3159 }}
  zoom={13}
  config={{
    providers: {
      internal: {
        origin: 'https://tiles.example.com',
        attribution: [{ label: '© OpenStreetMap contributors', url: 'https://www.openstreetmap.org/copyright' }],
      },
    },
  }}
/>
```

Dès que vous donnez `origin`, plus rien ne part vers les services publics. Votre serveur doit envoyer
un en-tête `Access-Control-Allow-Origin` pour votre domaine, car les tuiles deviennent des textures
WebGL. Détails : [TILES.md](TILES.md).

## 5. Activer la 3D photoréaliste

Deux sources pour les mêmes Google Photorealistic 3D Tiles. Les deux demandent
`providers.tiles3d.provider: 'external'` :

```tsx
import { Map } from '@pasquelin/map3d'
import { cesiumIon } from '@pasquelin/map3d/cesium-ion'

export const City3D = () => (
  <Map
    center={{ lat: 48.8584, lng: 2.3159 }}
    zoom={16}
    mapMode="3d"
    tileset3d={cesiumIon({ token: import.meta.env.VITE_CESIUM_ION_TOKEN })}
    config={{ providers: { tiles3d: { provider: 'external' } } }}
  />
)
```

- **Cesium ion** : passez `tileset3d`, comme ci-dessus.
- **Google en direct** : passez `googleMapsApiKey` à la place de `tileset3d`.

Une clé de navigateur est visible par tous. Limitez-la à vos domaines dans la console du
fournisseur. Détails : [TILES.md § 7](TILES.md#7-le-volume-photoréaliste--sa-source).

## 6. L'adapter à votre application

| Arbre | Change | Référence |
|---|---|---|
| `theme` | couleurs, tailles, animations | [THEME.md](THEME.md) |
| `labels` | tous les textes, unités, règle du pluriel | [LABELS.md](LABELS.md) |
| `config` | fournisseurs, gestes, budgets | [CONFIG.md](CONFIG.md) |

**L'interface parle français par défaut.** Chaque texte se remplace, clé par clé :

```tsx
<Map
  center={{ lat: 48.8584, lng: 2.3159 }}
  zoom={13}
  labels={{
    controls: { fullscreen: 'Fullscreen' },
    toolbar: { undo: 'Undo', redo: 'Redo' },
    plural: (n) => (n === 1 ? 'one' : 'other'),
  }}
/>
```

[LABELS.md](LABELS.md) donne le jeu complet, prêt à copier et à traduire.

**À lire ensuite**

| Vous voulez… | Guide |
|---|---|
| recharger les données au déplacement | [DATA.md](DATA.md) |
| styler les markers, ouvrir des menus | [MARKERS.md](MARKERS.md) |
| laisser dessiner, exporter en GeoJSON | [DRAWING.md](DRAWING.md) |
| déplacer la caméra depuis votre code | [CAMERA.md](CAMERA.md) |
| retrouver un type ou une fonction | [API.md](API.md) |

## 7. Avant la production

- [ ] Le fond de carte convient à votre trafic : les services publics sont sans garantie (§ 4).
- [ ] Les clés d'API sont limitées à vos domaines.
- [ ] Les textes sont dans la langue de vos utilisateurs (§ 6).
- [ ] Votre politique de sécurité (CSP) autorise `worker-src blob:`, les styles en ligne et vos serveurs de tuiles.
- [ ] Votre licence convient : l'usage commercial demande une [licence séparée](../../README.md#license).

Un problème ? Voir [TROUBLESHOOTING.md](TROUBLESHOOTING.md).
