# Troubleshooting

[Français](../fr/TROUBLESHOOTING.md) · **English** · [↑ Index](README.md)

Find your symptom, apply the fix. If yours is missing,
[open an issue](https://github.com/pasquelin/map3D/issues).

## The map does not show

| Symptom | Cause | Fix |
|---|---|---|
| Blank page, no error | The parent of `<Map>` has no height | Give it one: `height: 100vh`, or a sized flex or grid cell |
| Markers over a dark, empty globe; the console says “blocked by CORS policy” | Your tile server does not accept your domain | Add the domain to its `Access-Control-Allow-Origin` header |
| “Access blocked” written on the tiles | OpenStreetMap refuses the traffic: too many requests, or a `no-referrer` policy on your page | Remove that policy, or [choose your own basemap](GETTING_STARTED.md#4-choose-your-basemap) |
| Next.js: “Attempted to call markersLayer() from the server” | The file is a Server Component | Start it with `'use client'` ([Next.js](GETTING_STARTED.md#nextjs-app-router)) |
| No photorealistic buildings | `providers.tiles3d.provider` is still `'internal'`, or the token is empty | [Turn on photorealistic 3D](GETTING_STARTED.md#5-turn-on-photorealistic-3d) |

## An error is thrown

The messages are in French by default, like the rest of the interface.

| Message | Meaning | Fix |
|---|---|---|
| `Ce composant doit être utilisé à l’intérieur de <Map>` | A map hook or component is outside `<Map>` | Move it into the children of `<Map>` |
| `useDrawing nécessite le dessin…` | `useDrawing()` with drawing turned off | Remove `draw={false}` |
| `useLens nécessite la loupe…` | `useLens()` with the lens turned off | Remove `toolbar={{ lens: false }}` |
| `map3d: une capture est déjà en cours` | Two captures at the same time | Wait for the first promise |

## The display is wrong

| Symptom | Cause | Fix |
|---|---|---|
| The bars flicker while the map moves (often seen in Electron) | Frosted glass: the browser recomputes the blur on every frame | Update the library, and leave `theme.surfaces.blur` at `0` |
| The interface is in French | This is the default language | Pass `labels` ([LABELS.md](LABELS.md)) |
| “0 markers” takes the wrong plural | The default plural rule is French | Pass `labels.plural` |
| A marker jumps instead of gliding | Its `id` changes between two updates | Keep a stable `id` ([MARKERS.md](MARKERS.md)) |

## It is slow

| Symptom | Fix |
|---|---|
| Thousands of points | Turn on `cluster: { enabled: true }`, and load by area with `source` ([DATA.md](DATA.md)) |
| Modest machine | Apply a quality preset ([PREFERENCES.md](PREFERENCES.md)) |
| Console: `extrusion des bâtiments sur le thread principal` | Allow `worker-src blob:` in your security policy ([TILES.md](TILES.md)) |
| Heavy first load | [Load the map only when it is needed](GETTING_STARTED.md#load-the-map-only-when-it-is-needed) |

## The map restarts by itself

`<Map>` rebuilds its engine when `googleMapsApiKey` or the `key` of `tileset3d` changes. Everything
inside `<Map>` remounts with it. Keep these values stable; all other props update in place.
