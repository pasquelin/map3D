# Dépannage

**Français** · [English](../en/TROUBLESHOOTING.md) · [↑ Index](README.md)

Trouvez votre symptôme, appliquez la solution. S'il manque,
[ouvrez une issue](https://github.com/pasquelin/map3D/issues).

## La carte ne s'affiche pas

| Symptôme | Cause | Solution |
|---|---|---|
| Page vide, sans erreur | Le parent de `<Map>` n'a pas de hauteur | Donnez-lui une hauteur : `height: 100vh`, ou une cellule flex ou grid dimensionnée |
| Markers sur un globe sombre et vide ; la console dit « blocked by CORS policy » | Votre serveur de tuiles n'accepte pas votre domaine | Ajoutez le domaine à son en-tête `Access-Control-Allow-Origin` |
| « Access blocked » écrit sur les tuiles | OpenStreetMap refuse le trafic : trop de requêtes, ou une règle `no-referrer` sur votre page | Retirez cette règle, ou [choisissez votre fond de carte](GETTING_STARTED.md#4-choisir-le-fond-de-carte) |
| Next.js : « Attempted to call markersLayer() from the server » | Le fichier est un Server Component | Commencez-le par `'use client'` ([Next.js](GETTING_STARTED.md#nextjs-app-router)) |
| Pas de bâtiments photoréalistes | `providers.tiles3d.provider` vaut encore `'internal'`, ou le jeton est vide | [Activer la 3D photoréaliste](GETTING_STARTED.md#5-activer-la-3d-photoréaliste) |

## Une erreur est levée

| Message | Sens | Solution |
|---|---|---|
| `Ce composant doit être utilisé à l’intérieur de <Map>` | Un hook ou un composant de carte est hors de `<Map>` | Placez-le dans les enfants de `<Map>` |
| `useDrawing nécessite le dessin…` | `useDrawing()` alors que le dessin est retiré | Enlevez `draw={false}` |
| `useLens nécessite la loupe…` | `useLens()` alors que la loupe est retirée | Enlevez `toolbar={{ lens: false }}` |
| `map3d: une capture est déjà en cours` | Deux captures en même temps | Attendez la première promesse |

## L'affichage est faux

| Symptôme | Cause | Solution |
|---|---|---|
| Les barres scintillent quand la carte bouge (souvent vu dans Electron) | Verre dépoli : le navigateur recalcule le flou à chaque image | Mettez la lib à jour, et laissez `theme.surfaces.blur` à `0` |
| L'interface est en français | C'est la langue par défaut | Passez `labels` ([LABELS.md](LABELS.md)) |
| « 0 marker » prend le mauvais pluriel dans une autre langue | La règle de pluriel par défaut est française | Passez `labels.plural` |
| Un marker saute au lieu de glisser | Son `id` change entre deux mises à jour | Gardez un `id` stable ([MARKERS.md](MARKERS.md)) |

## C'est lent

| Symptôme | Solution |
|---|---|
| Des milliers de points | Activez `cluster: { enabled: true }`, et chargez par zone avec `source` ([DATA.md](DATA.md)) |
| Machine modeste | Appliquez un préréglage de qualité ([PREFERENCES.md](PREFERENCES.md)) |
| Console : `extrusion des bâtiments sur le thread principal` | Autorisez `worker-src blob:` dans votre politique de sécurité ([TILES.md](TILES.md)) |
| Premier chargement lourd | [Ne charger la carte qu'au besoin](GETTING_STARTED.md#ne-charger-la-carte-quau-besoin) |

## La carte redémarre toute seule

`<Map>` reconstruit son moteur quand `googleMapsApiKey` ou la `key` de `tileset3d` change. Tout ce
que `<Map>` contient se remonte avec lui. Gardez ces valeurs stables ; les autres props se mettent à
jour sur place.
