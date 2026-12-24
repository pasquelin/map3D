# Getting started

[Français](../fr/GETTING_STARTED.md) · **English** · [↑ Index](README.md)

From an empty folder to a deployed map. Every step below was run on new Vite 9, Next.js 16
and Electron projects.

1. [Install](#1-install)
2. [Your first map](#2-your-first-map)
3. [Your framework](#3-your-framework)
4. [Choose your basemap](#4-choose-your-basemap)
5. [Turn on photorealistic 3D](#5-turn-on-photorealistic-3d)
6. [Make it yours](#6-make-it-yours)
7. [Before production](#7-before-production)

---

## 1. Install

```bash
npm i @pasquelin/map3d three react react-dom
```

| Requirement | Version |
|---|---|
| `react`, `react-dom` | 19 |
| `three` | 0.160 or later |
| Browser | WebGL 2 |

There is no stylesheet to import: the library injects its own. TypeScript types ship with the
package. Add `@types/three` (`npm i -D @types/three`) if your code handles three.js objects.

## 2. Your first map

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

You get a full map: basemap, drawing bar on the left, navigation on the right, clustering and
keyboard shortcuts. Nothing else has to be mounted.

> **The container needs a height.** The map fills its parent. A parent with no height gives an
> empty page: this is the most frequent first-run problem.

## 3. Your framework

### Vite

Nothing to configure. Render `<CityMap />` from `App.tsx`.

### Next.js (App Router)

Put the map in its own file and start that file with `'use client'`:

```tsx
// components/CityMap.tsx
'use client'

import { Map, markersLayer } from '@pasquelin/map3d'
// … the component from § 2
```

```tsx
// app/page.tsx — stays a Server Component
import CityMap from '@/components/CityMap'

export default function Page() {
  return <CityMap />
}
```

The directive is required because `markersLayer()` is a function call, and a Server Component
cannot call a client function. No `dynamic(…, { ssr: false })` is needed: the page prerenders.

### Electron

Nothing to configure in the renderer, whether you load a URL or a local file (`loadFile`).

### Load the map only when it is needed

In a new Vite app, the whole page — React, three.js and map3d — weighs about **516 kB** gzipped.
If the map is not on your first screen, split it:

```tsx
import { lazy, Suspense } from 'react'

const CityMap = lazy(() => import('./CityMap'))

export const Page = () => (
  <Suspense fallback={null}>
    <CityMap />
  </Suspense>
)
```

The MIL-STD symbol SDK (1.4 MB gzipped) is already apart: it is downloaded only by a map that
shows symbols.

## 4. Choose your basemap

**You have nothing to set to get started.** Without a server or a key, the map uses two free public
services, on `localhost` and on your domain alike:

| Layer | Service |
|---|---|
| 2D basemap | [OpenStreetMap](https://operations.osmfoundation.org/policies/tiles/) |
| 3D buildings | [OpenFreeMap](https://openfreemap.org) |

The map displays the credits these services require. Do not hide them.

⚠️ **These services come with no guarantee.** They can limit or stop access without notice. For a
business application or heavy traffic, use your own source:

| You want | Set |
|---|---|
| Google's 2D map | `googleMapsApiKey` and `providers.tiles.provider: 'external'` |
| your own tile server | `providers.internal.origin` |
| another XYZ provider | `providers.tiles.internalTileUrl`, with its full address |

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
// Your own server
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

As soon as you give `origin`, nothing is sent to the public services any more. Your server must send
an `Access-Control-Allow-Origin` header for your domain, because tiles become WebGL textures.
Details: [TILES.md](TILES.md).

## 5. Turn on photorealistic 3D

Two sources for the same Google Photorealistic 3D Tiles. Both need
`providers.tiles3d.provider: 'external'`:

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

- **Cesium ion**: pass `tileset3d`, as above.
- **Google directly**: pass `googleMapsApiKey` instead of `tileset3d`.

A browser key is visible to everyone. Restrict it to your domains in the provider's console.
Details: [TILES.md § 7](TILES.md#7-photorealistic-volume--its-source).

## 6. Make it yours

| Tree | Changes | Reference |
|---|---|---|
| `theme` | colours, sizes, animations | [THEME.md](THEME.md) |
| `labels` | every text, units, plural rule | [LABELS.md](LABELS.md) |
| `config` | providers, gestures, budgets | [CONFIG.md](CONFIG.md) |

**The interface speaks French by default.** Every text can be replaced, key by key:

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

[LABELS.md](LABELS.md) lists the complete set, ready to copy and translate.

**What to read next**

| You want to… | Guide |
|---|---|
| reload data when the map moves | [DATA.md](DATA.md) |
| style markers, open menus | [MARKERS.md](MARKERS.md) |
| let users draw, export GeoJSON | [DRAWING.md](DRAWING.md) |
| move the camera from your code | [CAMERA.md](CAMERA.md) |
| find any type or function | [API.md](API.md) |

## 7. Before production

- [ ] The basemap suits your traffic: the public services come with no guarantee (§ 4).
- [ ] API keys are restricted to your domains.
- [ ] The labels are in your users' language (§ 6).
- [ ] Your security policy (CSP) allows `worker-src blob:`, inline styles, and your tile hosts.
- [ ] Your licence fits: commercial use needs a [separate licence](../../README.md#license).

Something wrong? See [TROUBLESHOOTING.md](TROUBLESHOOTING.md).
