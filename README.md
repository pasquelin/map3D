<div align="center">

<img src="docs/assets/logo.png" alt="map3d — React 3D mapping library" width="180" />

### map3d — real-time 3D mapping for React: photorealistic globe, DOM markers, a Figma-style drawing editor, and live data.

*map3d — cartographie 3D temps réel pour React : globe photoréaliste, markers DOM, éditeur de dessin, données temps réel.*

[![npm version](https://img.shields.io/npm/v/%40pasquelin%2Fmap3d?logo=npm&logoColor=white&label=npm&color=cb3837)](https://www.npmjs.com/package/@pasquelin/map3d)
[![npm downloads](https://img.shields.io/npm/dm/%40pasquelin%2Fmap3d?label=downloads&color=cb3837)](https://www.npmjs.com/package/@pasquelin/map3d)
[![CI](https://github.com/pasquelin/map3D/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/pasquelin/map3D/actions/workflows/ci.yml)
[![React 19](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)](https://react.dev)
[![Three.js ≥0.160](https://img.shields.io/badge/Three.js-%E2%89%A50.160-000000?logo=three.js&logoColor=white)](https://threejs.org)
[![TypeScript strict](https://img.shields.io/badge/TypeScript-strict-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![ESM + CJS](https://img.shields.io/badge/build-ESM%20%2B%20CJS%20%2B%20types-cb3837?logo=npm&logoColor=white)](#build)
[![License: PolyForm Noncommercial](https://img.shields.io/badge/license-PolyForm%20Noncommercial-1e6fbf)](LICENSE)

**[Live demo ↗](https://pasquelin.github.io/map3D/examples/react/)** · **[Get started](docs/en/GETTING_STARTED.md)** · **[Documentation 🇫🇷](docs/fr/README.md)** · **[Documentation 🇬🇧](docs/en/README.md)** · **[Plugins ↗](https://github.com/pasquelin/plugingsMap3D)**

<br/>

<img src="docs/assets/photorealistic-3d.webp" alt="map3d — photorealistic 3D city with the drawing editor" width="900" />

</div>

---

## Why map3d

Most map libraries give you tiles and leave you the interface to build. **map3d gives you the finished map application**: globe, clusters, drawing editor, search, layers and shortcuts, in one React component you can theme and translate.

```bash
npm i @pasquelin/map3d three react react-dom
```

**A good fit for** operations dashboards, fleet and field-team tracking, incident and security maps, urban planning, tactical maps, and any React app that needs a map people *work* on.

**Look elsewhere if** you need React 18 or another framework, a map without WebGL, or a commercial product without a [licence agreement](#license).

## Features

| | |
|---|---|
| 🌐 **Globe to street** | Photorealistic 3D cities (Google 3D Tiles, directly or through Cesium ion), 2D map, extruded 3D buildings, realistic sky |
| 🧩 **Your tiles or Google's** | Works out of the box on OpenStreetMap; switch to your XYZ server or Google Maps by configuration |
| 📍 **Markers and clusters** | Real DOM nodes: CSS, `:hover`, accessibility. A moving agent glides to its new position |
| ✏️ **Drawing editor** | Shapes, marquee and lasso selection, resize and rotate, measure, undo/redo, GeoJSON in and out, saved templates |
| 🛰️ **Live data** | Reload by visible area, with cancellation built in, plus real-time updates |
| 🔎 **Search and catalogue** | One search box for your data and for places; browsable remote catalogues |
| 🧭 **Analysis tools** | Lens, tag filters, road distances and travel times, coordinate grid |
| 🚶 **Pedestrian mode** | Walk at street level, with gravity and collisions |
| 🎖️ **Military symbols** | MIL-STD-2525D palette, downloaded only when used |
| 🎨 **Your brand, your language** | Typed light/dark theme; every text and unit can be replaced (French by default) |
| 🔌 **Extensible** | Plugins, custom layers, and an engine that also runs without React |

## Gallery

<table width="100%">
  <tr>
    <td width="50%"><img src="docs/assets/globe.webp" alt="Photorealistic globe with clustered markers" width="100%"/><br/><sub><b>Globe → flat map</b> · ellipsoid fallback, smart clustering</sub></td>
    <td width="50%"><img src="docs/assets/drawing-selection.webp" alt="Drawing editor with marquee selection and marker list" width="100%"/><br/><sub><b>Drawing & selection</b> · marquee/lasso, live marker list</sub></td>
  </tr>
  <tr>
    <td width="50%"><img src="docs/assets/catalog-symbols.webp" alt="MIL-STD-2525D symbol palette open over the map" width="100%"/><br/><sub><b>Symbol palette</b> · MIL-STD-2525D, loaded on demand</sub></td>
    <td width="50%"><img src="docs/assets/clusters.webp" alt="Clustered incidents over Paris with routed paths" width="100%"/><br/><sub><b>Markers & clusters</b> · pooled DOM nodes, split by category</sub></td>
  </tr>
  <tr>
    <td width="50%"><img src="docs/assets/pedestrian.webp" alt="First-person view from street level" width="100%"/><br/><sub><b>Pedestrian mode</b> · eye height, gravity, collisions</sub></td>
    <td width="50%"><img src="docs/assets/photorealistic-3d.webp" alt="Photorealistic 3D city with zones and clusters" width="100%"/><br/><sub><b>Photorealistic 3D</b> · Google 3D Tiles, direct or via Cesium ion</sub></td>
  </tr>
</table>

## Quick start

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

That is a complete map: toolbar, navigation, clustering and shortcuts are mounted inside `<Map>`. You only bring your data.

- **Next.js**: start the file with `'use client'`. Vite and Electron need no configuration.
- **No key, no server needed.** By default the map uses OpenStreetMap and OpenFreeMap, with their credits displayed. They come with no guarantee: for heavy traffic, [plug in your own tiles or Google's](docs/en/GETTING_STARTED.md#4-choose-your-basemap).

**Add photorealistic 3D** with a Cesium ion token (or pass `googleMapsApiKey` instead of `tileset3d`):

```tsx
import { cesiumIon } from '@pasquelin/map3d/cesium-ion'

<Map
  center={{ lat: 48.8584, lng: 2.3159 }}
  zoom={16}
  mapMode="3d"
  tileset3d={cesiumIon({ token: import.meta.env.VITE_CESIUM_ION_TOKEN })}
  config={{ providers: { tiles3d: { provider: 'external' } } }}
/>
```

**[Full getting-started guide →](docs/en/GETTING_STARTED.md)** · **[Troubleshooting →](docs/en/TROUBLESHOOTING.md)**

## Built for production

- **React stays out of the frame loop.** An imperative Three.js engine owns the camera, tiles and layers. The map draws only when something changes.
- **Memory measured, not assumed.** In Electron, we ran 20-cycle series after warm-up: mounting and unmounting, changing the 3D source, switching modes, heavy use. Engines, WebGL contexts, textures and buffers did not grow.
- **Strict TypeScript.** `any` is banned from the source, and [every export](docs/en/API.md) has its declaration in the docs.
- **Checked on every pull request.** Types, lint, formatting, licences and more than 1,000 unit tests.
- **Traceable releases.** Published from GitHub Actions with npm provenance, with a detailed [changelog](CHANGELOG.md).
- **Ready for AI assistants.** [`llms.txt`](llms.txt) and `llms-full.txt` ship in the package.

## Documentation

| | 🇫🇷 Français | 🇬🇧 English |
|---|---|---|
| **Guide + index** | [docs/fr/](docs/fr/README.md) | [docs/en/](docs/en/README.md) |
| **Getting started** | [GETTING_STARTED.md](docs/fr/GETTING_STARTED.md) | [GETTING_STARTED.md](docs/en/GETTING_STARTED.md) |
| **Troubleshooting** | [TROUBLESHOOTING.md](docs/fr/TROUBLESHOOTING.md) | [TROUBLESHOOTING.md](docs/en/TROUBLESHOOTING.md) |
| **API reference** | [API.md](docs/fr/API.md) | [API.md](docs/en/API.md) |
| Markers | [MARKERS.md](docs/fr/MARKERS.md) | [MARKERS.md](docs/en/MARKERS.md) |
| Zones & shapes | [ZONES.md](docs/fr/ZONES.md) | [ZONES.md](docs/en/ZONES.md) |
| Drawing | [DRAWING.md](docs/fr/DRAWING.md) | [DRAWING.md](docs/en/DRAWING.md) |
| Symbols (MIL-STD) | [SYMBOLS.md](docs/fr/SYMBOLS.md) | [SYMBOLS.md](docs/en/SYMBOLS.md) |
| Relations | [RELATIONS.md](docs/fr/RELATIONS.md) | [RELATIONS.md](docs/en/RELATIONS.md) |
| Lens | [LENS.md](docs/fr/LENS.md) | [LENS.md](docs/en/LENS.md) |
| Search | [SEARCH.md](docs/fr/SEARCH.md) | [SEARCH.md](docs/en/SEARCH.md) |
| Catalog | [CATALOG.md](docs/fr/CATALOG.md) | [CATALOG.md](docs/en/CATALOG.md) |
| Camera | [CAMERA.md](docs/fr/CAMERA.md) | [CAMERA.md](docs/en/CAMERA.md) |
| Tiles | [TILES.md](docs/fr/TILES.md) | [TILES.md](docs/en/TILES.md) |
| Buildings | [BUILDINGS.md](docs/fr/BUILDINGS.md) | [BUILDINGS.md](docs/en/BUILDINGS.md) |
| Pedestrian mode | [PEDESTRIAN.md](docs/fr/PEDESTRIAN.md) | [PEDESTRIAN.md](docs/en/PEDESTRIAN.md) |
| Coordinate grid | [GRATICULE.md](docs/fr/GRATICULE.md) | [GRATICULE.md](docs/en/GRATICULE.md) |
| Templates | [TEMPLATES.md](docs/fr/TEMPLATES.md) | [TEMPLATES.md](docs/en/TEMPLATES.md) |
| Preferences | [PREFERENCES.md](docs/fr/PREFERENCES.md) | [PREFERENCES.md](docs/en/PREFERENCES.md) |
| Plugins | [PLUGINS.md](docs/fr/PLUGINS.md) | [PLUGINS.md](docs/en/PLUGINS.md) |
| Data | [DATA.md](docs/fr/DATA.md) | [DATA.md](docs/en/DATA.md) |
| Hooks | [HOOKS.md](docs/fr/HOOKS.md) | [HOOKS.md](docs/en/HOOKS.md) |
| Engine (no React) | [ENGINE.md](docs/fr/ENGINE.md) | [ENGINE.md](docs/en/ENGINE.md) |
| `MapConfig` | [CONFIG.md](docs/fr/CONFIG.md) | [CONFIG.md](docs/en/CONFIG.md) |
| `MapTheme` | [THEME.md](docs/fr/THEME.md) | [THEME.md](docs/en/THEME.md) |
| `MapLabels` | [LABELS.md](docs/fr/LABELS.md) | [LABELS.md](docs/en/LABELS.md) |
| Props | [PROPS.md](docs/fr/PROPS.md) | [PROPS.md](docs/en/PROPS.md) |

Language folders are named after their **ISO 639-1** code and hold identical file names — see [docs/README.md](docs/README.md) to add one.

## Plugins

Optional plugins live in a separate repository: **[github.com/pasquelin/plugingsMap3D ↗](https://github.com/pasquelin/plugingsMap3D)**

- **GeoPF** — French IGN Géoplateforme basemaps & data
- **Windy** — animated wind/weather overlay
- **Plan-3D** — indoor / floor-plan overlays

Write your own with the [plugin API](docs/en/PLUGINS.md) — start from `plugin-template`.

## Example app

The React example runs in the browser at **[pasquelin.github.io/map3D](https://pasquelin.github.io/map3D/)** — published from `main` on every push, without a Cesium ion token (photorealistic 3D tiles are off there).

To run it locally, with your own token:

```bash
pnpm install
cp examples/react/.env.example examples/react/.env   # set VITE_CESIUM_ION_TOKEN (optional)
pnpm dev:example
```

Reproduces an operator dashboard: 3D map, severity-clustered alerts refetched on move, animated agents with camera follow, zones, drawing, light/dark toggle, an alternative neon theme, and the fallback globe.

The official plugins (GeoPF, Windy, Plan-3D) are **optional**: the example picks them up when [plugingsMap3D](https://github.com/pasquelin/plugingsMap3D) is cloned **next to** this repository (`../plugingsMap3D`, with its own `pnpm install`), and runs identically without it. Details in [`examples/react/README.md`](examples/react/README.md).

## Build

```bash
pnpm build        # ESM + CJS + types → dist/
pnpm typecheck    # tsc --noEmit (strict)
pnpm test         # vitest
```

## Contributing

Issues and pull requests are welcome, in English or French. Features branch off **`develop`**;
`main` is the release branch. One command has to be green before you push: `pnpm validate`.

- [Contributing guide](.github/CONTRIBUTING.md) — setup, branching, house rules, what "finished" means
- [Code of conduct](.github/CODE_OF_CONDUCT.md)
- [Security policy](.github/SECURITY.md) — never open a public issue for a vulnerability
- [Changelog](CHANGELOG.md) · [Releases](https://github.com/pasquelin/map3D/releases)

## License

[**PolyForm Noncommercial 1.0.0**](LICENSE) — free for any **noncommercial** use (personal, research, nonprofit, education, government).

**Commercial use requires a separate license from Alban Pasquelin**, the copyright holder — get in touch on **[LinkedIn](https://www.linkedin.com/in/alban-pasquelin/)**.
