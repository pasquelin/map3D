# Symboles — guide complet

**Français** · [English](../en/SYMBOLS.md) · [↑ Index](README.md)

Les **icônes d'un catalogue** se posent sur le terrain par glisser-déposer depuis une
palette, puis sont déplaçables, sélectionnables, filtrables par tag et persistables —
mêmes garanties que les formes de dessin, appliquées à des points.

**Il n'y a pas de couche à monter.** Un symbole posé est une forme de la collection de
dessin (`kind: 'symbol'`) : `<DrawLayer>` porte l'ensemble, et le symbole hérite de
l'undo/redo, du GeoJSON et des events par forme sans que rien ne soit dupliqué.

---

## 1. Prêt à l'emploi

La symbologie **MIL-STD-2525D** est fournie et **active par défaut** :

```tsx
<Map center={PARIS} zoom={15} draw={{}} toolbar={{}} />
{/* bouton « Symboles » dans la barre, touche Y, catalogue MIL-STD */}
```

Pour désactiver l'outil : `draw={{ symbols: { enabled: false } }}`.

---

## 2. Le graphisme est injecté

La couche ne connaît que des **clés de catalogue**, jamais un format de symbologie.
Même patron que les fournisseurs de recherche et de routage : un catalogue peut
changer de graphisme sans invalider les données déjà enregistrées.

```ts
type SymbolCatalog = {
  id: string                                  // ex. 'mil-std-2525d' — tracé dans le GeoJSON
  entries: SymbolEntry[]
  variantColors?: Record<string, string>      // { friendly: '#00A8FF', … }
}

type SymbolEntry = {
  key: string            // identifiant STABLE — c'est lui qui est stocké
  label: string
  category: string       // groupe de rangement dans la palette (chaîne libre)
  description?: string
  keywords?: string[]    // termes supplémentaires pour la recherche de la palette
  multiPoint?: boolean   // graphique tactique (périmètre, axe, zone) — tracé point par point (§ 8)
  minPoints?: number     // multi-points : ≥ 3 = surface fermée, sinon ligne
  color?: string
  minZoom?: number       // seuil d'apparition du symbole POSÉ (cf. § 6)
  tags?: string[]        // défaut ['symbol', category]
}

type SymbolRenderer = {
  render: (key: string, opts?: { size?: number; variant?: string }) => RenderedSymbol | null
  ready?: Promise<void>
}
```

```tsx
const catalog: SymbolCatalog = {
  id: 'mon-catalogue',
  entries: [
    { key: 'poste',   label: 'Poste de commandement', category: 'installations' },
    { key: 'hopital', label: 'Hôpital', category: 'installations', minZoom: 9 },
  ],
}

const renderer: SymbolRenderer = {
  ready: chargerMonSdk(),
  render: (key, { size, variant } = {}) => ({ size: size ?? 40, svg: svgAncreAuCentre(key, variant) }),
}

<Map draw={{ symbols: { catalog, renderer } }} />
```

`render` est **synchrone** (appelé à chaque rendu React) : mémoïsez côté provider. Le
chargement d'un éventuel SDK passe par `ready`, après quoi la couche se re-rend ;
`render` peut renvoyer `null` d'ici là, la couche affiche un placeholder discret.

> ### ⚠️ Le SVG doit être ancré au **centre de son viewBox**
>
> C'est une exigence, pas un confort. Les symboles MIL-STD ont un point d'ancrage
> interne qui n'est pas le centre de l'image — un poste de commandement pend sous son
> mât. Rendre le SVG brut décalerait le symbole de plusieurs pixels par rapport au
> terrain. **Recentrer le viewBox sur l'ancre est la responsabilité du provider** ;
> la couche, elle, place le centre de l'image sur la coordonnée.

Corollaire de rendu : un symbole posé garde en revanche sa **tige** (`leaderLine` à sa
valeur par défaut) — c'est elle qui sépare l'icône, saisissable au long-press vers un
dock, du point au sol, qui pilote le repositionnement (cf.
[MARKERS.md § 11](MARKERS.md#11-markers-repositionnables)).

---

## 3. La symbologie MIL-STD-2525D fournie

```tsx
import { MILSYM_CATALOG, createMilSymRenderer } from '@pasquelin/map3d'

const renderer = useMemo(() => createMilSymRenderer({ affiliation: 'friendly' }), [])

<Map draw={{ symbols: { renderer } }} />   // `catalog` vaut MILSYM_CATALOG par défaut
```

`MILSYM_CATALOG` couvre **91 entrées** en 7 catégories — 80 icônes ponctuelles
(`installations`, `units`, `equipment`, `air`, `events`, `control`) et 11 graphiques
tactiques multi-points — avec libellés et descriptions **en français**.

La `variant` d'un symbole est son **affiliation** : `friendly`, `hostile`, `neutral`,
`unknown`. Couleurs de repérage dans `MILSYM_AFFILIATION_COLORS`.

`MILSYM_ENTRIES` est la liste brute de ces entrées (`MilSymEntry[]` — un `SymbolEntry`
porteur de son `sidc` —, icônes puis graphiques tactiques) : de quoi composer un catalogue
réduit sans perdre les couleurs d'affiliation.

```ts
import { MILSYM_CATALOG, MILSYM_ENTRIES, type SymbolCatalog } from '@pasquelin/map3d'

const units: SymbolCatalog = { ...MILSYM_CATALOG, entries: MILSYM_ENTRIES.filter((e) => e.category === 'units') }
```

**Poids et chargement.** Le SDK `@armyc2.c5isr.renderer/mil-sym-ts-web` pèse ~9 Mo. Il
n'est **pas embarqué dans `dist/`** : c'est une dépendance déclarée de `@pasquelin/map3d`,
installée avec le paquet, que la lib charge par **`import()`** au premier symbole affiché
— jamais dans le bundle initial de l'hôte, et jamais au simple montage de `<DrawLayer>` :
le chargement est déclenché par l'ouverture de la palette ou par la présence d'un symbole
posé. `render` reste synchrone et sert depuis un cache par SIDC + taille.

### ⚠️ Piège du SIDC

L'affiliation est le **4ᵉ** chiffre du SIDC 2525D, pas le 3ᵉ — celui-ci porte le
*contexte* (0 réalité, 1 exercice, 2 simulation).

L'écrire en 3ᵉ position produit un symbole de contexte non standard : graphisme
décoré, dimensions et **point d'ancrage différents** (≈ 5 px de décalage vertical
mesuré), l'affiliation restant celle du catalogue. `applyAffiliation` de map3d écrit
au bon endroit ; `applySidcAffiliation` côté operator ne le fait pas — c'est un point
à corriger à la migration.

```ts
applyAffiliation(sidc, 'hostile')   // → sidc.substring(0,3) + '6' + sidc.substring(4)
milSymSidc(key, affiliation)        // SIDC final d'une entrée du catalogue
```

---

## 4. La palette

Le bouton qui ouvre la palette est un **outil natif de la barre** (comme la loupe) :
`<Toolbar>` le rend elle-même, `components={{ symbol: false }}` le masque.

```tsx
<DrawLayer>
  <Toolbar />
</DrawLayer>
```

Le catalogue, l'affiliation et les libellés viennent du contexte de `<DrawLayer>` :
**la palette n'a aucune configuration à recevoir**.

Le panneau reprend le langage visuel de « Couches » — recherche, compteurs par
catégorie, panneau ancré du côté opposé à la barre, fermeture au clic extérieur ou
`Échap` — et ajoute une grille par catégorie.

Chaque vignette est rendue par le `SymbolRenderer` **dans l'affiliation courante** :
changer d'affiliation redessine toute la palette, et le symbole posé hérite de la
variante affichée.

Détails d'usage, et pourquoi :

- Chaque vignette affiche le **nom du symbole sous l'icône** (tronqué à deux lignes,
  nom complet au survol) : un pictogramme MIL-STD seul ne dit pas de quoi il s'agit.
- La prise est **immédiate** sur une vignette (`longPressMs: 0`) — une palette n'a pas
  de clic à préserver, contrairement à un marker dont le clic ouvre une fiche.
- Les entrées `multiPoint` (graphiques tactiques) se **choisissent au clic**, pas au
  glisser : un dépôt ne donne qu'un point. Le clic ferme la palette et lance la pose du
  graphique sur la carte, point par point — cf. [§ 8](#8-graphiques-tactiques-multi-points).
- Le panneau n'est monté qu'ouvert : fermé, il n'appelle pas le renderer.

Une vignette saisie est une charge du drag-and-drop générique (`engine.drag`, cf.
[DATA.md § 5](DATA.md#5-épingler-dock-des-favoris)) de type `SYMBOL_DRAG_TYPE`
(`'m3d-symbol'`), dont l'`id` est la clé de catalogue : c'est ce que la zone carte accepte
pour poser le symbole. Exporté pour qu'une zone de dépôt maison (`useDropZone`) reconnaisse
— ou refuse — un symbole venu de la palette : `accept: (p) => p.type === SYMBOL_DRAG_TYPE`.

Les textes (bouton, catégories, affiliations) ne passent pas par le catalogue : ils
sont dans `labels.symbols` — cf. [LABELS.md](LABELS.md).

---

## 5. Poser, déplacer, persister

Poser une icône neuve et déplacer une icône existante sont **le même geste** sur la
même zone (`useMapDropZone`) : seule la provenance de la charge diffère.

```ts
const { symbols } = useDrawing()

symbols.enabled              // false si l'outil est désactivé
symbols.catalog              // catalogue courant
symbols.render(key, opts?)   // vignette — null tant que le graphisme n'est pas chargé
symbols.ready                // false tant que le renderer se charge
symbols.affiliation          // variante appliquée aux poses
symbols.setAffiliation(v)
symbols.paletteOpen          // publié par le bouton, jamais relu par lui
symbols.setPaletteOpen(open)
symbols.place(key, at, variant?)   // pose un symbole → id, ou null
symbols.count                // symboles posés, icônes ET graphiques multi-points
symbols.graphic              // pose multi-points en cours, ou null (§ 8)
symbols.startGraphic(key)    // arme la pose d'une entrée `multiPoint` → booléen
symbols.finishGraphic()      // valide → id de la forme, ou null s'il manque des points
symbols.cancelGraphic()
symbols.setGraphicTitle(t)   // nom (commentaire) posé avec le graphique
```

Le reste est le CRUD des formes : `addShape`, `updateShape`, `removeShape`,
`undo`/`redo`, `toGeoJSON`… symboles compris.

Les events sont ceux de la couche de dessin — un symbole s'y reconnaît à
`kind === 'symbol'`, et son entrée de catalogue à `symbol.key` :

```tsx
<Map
  draw={{
    onShapeAdd: (s) => (s.kind === 'symbol' ? creerSymbole(s.symbol!.key, s.points[0]) : creerZone(s)),
    onShapeUpdate: (s) => sauver(s.meta?.uuid, s),
    onShapeDelete: (s) => supprimer(s.meta?.uuid),
  }}
/>
```

---

## 6. Ce dont un symbole hérite

Le rendu passe par `<MarkerLayer>` : un symbole ponctuel **est** un point à icône, donc
il hérite de la projection, du pool recyclé, du cull, de la sélection marquee/lasso et
du filtre « Couches » sans les réimplémenter.

| Trait | Comportement |
|---|---|
| **Tags** | `['symbol', <catégorie>]` par défaut, ou `entry.tags` — à côté de `['draw', <outil>]` et `['marker', <type>]`. Dans « Couches », on filtre « les hôpitaux », pas « les symboles » en bloc. |
| **Seuil de zoom** | Un symbole posé est du **décor** (`MarkerData.static`) : il disparaît sous un seuil. Cascade : `entry.minZoom` → `<DrawLayer symbols={{ minZoom }}>` → `config.markers.staticMinZoom`. ⚠️ `MILSYM_CATALOG` ne déclare **aucun** `entry.minZoom` : ses 91 entrées suivent le seuil de la couche. Un horizon par genre de symbole suppose votre propre catalogue. |
| **Icône de liste** | `MarkerData.icon` est renseigné d'office : pour un symbole, le graphisme **est** l'identité — une pastille de couleur ne dirait rien de ce qui est posé. |
| **Regroupement** | Les symboles participent au regroupement **de la carte**, avec les markers de l'application : une même pastille peut les mélanger. `draw.symbols.cluster = { enabled: false }` les en retire ; l'apparence des pastilles est sur `<Map cluster>`. |
| **Recherche** | via le nom de la forme, rubrique `draw` — cf. [SEARCH.md](SEARCH.md). |
| **Menu contextuel** | Un symbole posé ouvre **au clic** le **même menu qu'un marker** (`<Map markerMenu>`, cf. [MARKERS.md § 6](MARKERS.md#6-menu-contextuel)) — parité stricte, clic sur l'icône **ou** sur le point au sol. La lib y ajoute d'office **« Supprimer »** en tête (en rouge, `danger`) : elle seule possède la forme, donc peut l'effacer. |
| **Gomme** | L'outil **Gomme** (`E`) efface un symbole comme n'importe quelle forme, au clic sur son **icône ou son point au sol** — là où le hit-test géométrique du moteur, lui, l'ignore (un symbole est un marker DOM qui capte le clic). |
| **Historique / GeoJSON** | ceux des formes ; `symbol: { key, variant }` est préservé au round-trip. |

Rendu manuel : `<SymbolMarkers>` est exporté (monté par `<DrawLayer>`) pour une
présentation custom — l'état, lui, reste dans la collection de dessin.

---

## 7. Recettes

**Catalogue métier minimal, sans MIL-STD**

```tsx
<Map draw={{ symbols: { catalog: monCatalogue, renderer: monRenderer } }} />
```

Le SDK MIL-STD n'est alors jamais chargé : il ne part qu'avec `createMilSymRenderer`.

**Imposer l'affiliation au montage** — `createMilSymRenderer({ affiliation: 'friendly' })`,
puis `symbols.setAffiliation(v)` pour la suite.

**Poser depuis votre propre UI**

```ts
const { symbols } = useDrawing()
symbols.place('hopital', { lat, lng })
```

**Recevoir un dépôt ailleurs sur la carte** — `useMapDropZone({ accept, onDrop })`,
qui livre la lat/lng visée par raycast ellipsoïde (juste en vue inclinée comme en 2D).

---

## 8. Graphiques tactiques multi-points

Les entrées `multiPoint` du catalogue — ligne de phase, limite de progression, périmètre,
zone d'intervention, objectif… — ne se déposent pas : elles se **tracent point par point**.

1. Dans la palette, un **clic** sur l'entrée ferme le panneau et arme la pose (l'outil
   `symbol` prend les clics).
2. Chaque clic sur la carte ajoute un **point de contrôle** ; un segment élastique suit le
   curseur.
3. **Entrée**, un **double-clic** (ou un clic sur le dernier point), ou **Valider** dans
   la barre de pose terminent — dès que le `minPoints` du catalogue est atteint. Une
   surface se ferme aussi d'un clic sur son premier point (aimant, comme le polygone).
4. **Échap** ou **Annuler** abandonnent : rien n'est créé. Changer d'outil valide un
   graphique complet et abandonne un graphique incomplet. Rouvrir la palette garde les
   points posés ; y choisir une autre entrée abandonne la pose en cours.

Pendant la pose, une **barre** (montée par `<DrawLayer>`, rien à câbler) affiche l'entrée,
les points posés sur le minimum exigé, un champ **nom / commentaire** facultatif, et les
boutons Valider / Annuler. Ses textes sont dans `labels.symbols` (`graphicProgress`,
`graphicInstructions`, `graphicTitle`, `graphicFinish`, `graphicCancel`).

**Ce qui est créé** est une forme de dessin ordinaire porteuse de `symbol: { key, variant }` :

| Entrée | Forme |
|---|---|
| `minPoints < 3` (lignes) | `kind: 'line'`, ouverte, N points |
| `minPoints ≥ 3` (surfaces) | `kind: 'polygon'`, fermée, remplie |

Elle hérite donc de **tout** ce qu'ont les formes : poignées par sommet pour déplacer
chaque point de contrôle, déplacement/rotation de l'ensemble, `Suppr`, gomme,
undo/redo, `toGeoJSON` / `fromGeoJSON` (avec `symbol` préservé), events par forme.
Tags : `['symbol', <clé>]`, et `config.erase.targets.symbol` les gouverne comme les icônes.

Style : couleur de l'entrée (`SymbolEntry.color`), sinon de l'affiliation, sinon de
l'outil ; épaisseur et remplissage viennent de `config.interaction.symbols.graphic`
(`width: 3`, `fillOpacity: 0.1`). Une **étiquette** posée au centre de la surface (au
milieu de la ligne) donne le nom traduit du catalogue, puis le `title` de la forme (le
commentaire saisi à la pose), avec une pastille à la couleur du trait.

```tsx
const { symbols } = useDrawing()
// Depuis votre propre UI plutôt que la palette :
symbols.startGraphic('phaseLine')
```

```tsx
<Map
  draw={{
    onShapeAdd: (s) => {
      if (s.symbol && s.kind !== 'symbol') sauverGraphique(s.symbol.key, s.points, s.title)
    },
  }}
/>
```

> La géométrie est dessinée par map3d (ligne ou surface à la couleur du catalogue) : les
> **décorations** MIL-STD calculées par le SDK pour certains graphiques (modificateurs
> texte, tirets) ne sont pas tracées. Le SIDC et l'affiliation sont conservés
> (`symbol.key` + `symbol.variant`).

---

## Voir aussi

- [DRAWING.md](DRAWING.md) — la collection, les events, le CRUD, le GeoJSON
- [MARKERS.md](MARKERS.md) — `static`, tags, cull, sélection
- [LABELS.md](LABELS.md) — `labels.symbols`
