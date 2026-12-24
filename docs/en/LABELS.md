# `MapLabels` — reference

[Français](../fr/LABELS.md) · **English** · [↑ Index](README.md)

Every string in the interface, and the formatting rules that depend on them (units,
plurals, templates). No visible string may live outside this tree.

```tsx
<MapProvider labels={{ controls: { zoomIn: 'Zoom in' } }}>
```

`{braces}` are variables substituted by `formatLabel`. To switch to imperial,
`imperialMeasure` replaces the whole `measure` block at once.

Exported helpers: `formatLabel(template, params)` (interpolation), `formatCount(one,
other, count, plural)` (countable — `plural` is typically `labels.plural`),
`mergeLabels`, `symbolText` (label of a catalogue entry), and the formatting factories
`makeDistanceFormatter`, `makeDurationFormatter`, `makeLinkLabelFormatter`,
`makeReadoutFormatter`, `makeStatFormatter` (+ `statLabel`, `isCameraField`).

Generated from `src/labels/defaultLabels.ts` and `src/labels/types.ts`.

> **The defaults are French strings** — that is the library's shipped locale, and the
> reason this tree exists. They are reproduced verbatim below (they are data, not
> prose); only the descriptions are translated. To run the map in English, override the
> keys as shown above.
>
> The source of truth is the French version, extracted from the code's JSDoc: check
> [fr/LABELS.md](../fr/LABELS.md) if a default looks out of date.

💰 = Google billing impact · 🌍 = locale/i18n impact

## `controls` — Navigation bar

| Key | Description | Default |
|---|---|---|
| `controls.pan` | Tooltips/aria of the `<MapControls>` buttons. | `'Déplacer la carte'` |
| `controls.rotate` | Tooltips/aria of the `<MapControls>` buttons. | `'Pivoter la vue (MAJ)'` |
| `controls.north` | Tooltips/aria of the `<MapControls>` buttons. | `'Nord / vue du dessus'` |
| `controls.zoomIn` | Tooltips/aria of the `<MapControls>` buttons. | `'Zoom avant'` |
| `controls.zoomOut` | Tooltips/aria of the `<MapControls>` buttons. | `'Zoom arrière'` |
| `controls.tilt` | Tooltips/aria of the `<MapControls>` buttons. | `'Incliner'` |
| `controls.globe` | Tooltips/aria of the `<MapControls>` buttons. | `'Retour au globe'` |
| `controls.graticule` | Coordinate grid — see the [GRATICULE.md](GRATICULE.md) guide. | `'Grille de coordonnées'` |
| `controls.fullscreen` | Tooltips/aria of the `<MapControls>` buttons. | `'Plein écran'` |
| `controls.target` | “Back to target” button — only appears with `MapControls target`. | `'Revenir à la cible'` |
| `controls.mode3d` | Basemap: 3D ↔ plan toggle (single button, always this label). | `'Vue 3D'` |
| `controls.traffic` | Google traffic overlay (plan mode only). | `'Trafic'` |
| `controls.pedestrian` | Button entering pedestrian mode — only appears in external photorealistic 3D. | `'Mode piéton'` |
| `controls.pedestrianExit` | Same button, mode armed or active: it exits. | `'Quitter le mode piéton'` |
| `controls.immersion` | Toggles exploration ↔ full immersion. | `'Immersion totale'` |
| `controls.pedestrianHint` | Reminder shown in full immersion, the mouse being hidden. | `'Échap pour quitter'` |

## `tags` — “Layers” panel

| Key | Description | Default |
|---|---|---|
| `tags.button` | “Layers” button + panel (tag filter). | `'Couches — filtrer par tag'` |
| `tags.searchPlaceholder` | “Layers” button + panel (tag filter). | `'Rechercher un tag…'` |
| `tags.empty` | No tag present on the map. | `'Aucun tag sur la carte'` |
| `tags.noMatch` | The search matches no tag. | `'Aucun tag ne correspond'` |
| `tags.showAll` | “Layers” button + panel (tag filter). | `'Tout afficher'` |

## `symbols` — Tactical symbols palette

| Key | Description | Default |
|---|---|---|
| `symbols.button` | The drawing bar's **Symbols** tool: a palette of icons placeable by drag-and-drop. Everything is translatable here — including the catalogue's categories and the affiliations — so that no text has to be passed as a prop. | `'Symboles'` |
| `symbols.searchPlaceholder` | The drawing bar's **Symbols** tool: a palette of icons placeable by drag-and-drop. Everything is translatable here — including the catalogue's categories and the affiliations — so that no text has to be passed as a prop. | `'Rechercher un symbole…'` |
| `symbols.dragHint` | Usage hint displayed at the top of the panel. | `'Glissez une icône sur la carte pour la poser'` |
| `symbols.noMatch` | The search matches no catalogue entry. | `'Aucun symbole ne correspond'` |
| `symbols.affiliation` | Title of the affiliation selection section. | `'Affiliation'` |
| `symbols.multiPointHint` | Tooltip of a multi-point graphic in the palette: it is placed with a click, not dragged. | `'Cliquez, puis tracez point par point sur la carte'` |
| `symbols.graphicInstructions` | Multi-point placement bar: the gestures (click, Enter, double-click, Escape). | `'Clic : ajouter un point · Entrée ou double-clic : valider · Échap : annuler'` |
| `symbols.graphicProgress` | Multi-point placement bar: progress — `{count}` points placed, `{min}` required. | `'{count} point(s) posé(s) — minimum {min}'` |
| `symbols.graphicTitle` | Multi-point placement bar: field for the shape's name (comment). | `'Nom ou commentaire (facultatif)'` |
| `symbols.graphicFinish` | Multi-point placement bar: validate button. | `'Valider'` |
| `symbols.graphicCancel` | Multi-point placement bar: abandon button. | `'Annuler'` |
| `symbols.delete` | “Delete” entry in the context menu of a symbol placed on the map. | `'Supprimer'` |
| `symbols.categories.installations` | Label per catalogue category (catalogue key → displayed text). | `'Installations'` |
| `symbols.categories.units` | Label per catalogue category (catalogue key → displayed text). | `'Unités'` |
| `symbols.categories.equipment` | Label per catalogue category (catalogue key → displayed text). | `'Équipements'` |
| `symbols.categories.air` | Label per catalogue category (catalogue key → displayed text). | `'Aérien'` |
| `symbols.categories.events` | Label per catalogue category (catalogue key → displayed text). | `'Événements'` |
| `symbols.categories.control` | Label per catalogue category (catalogue key → displayed text). | `'Points de contrôle'` |
| `symbols.categories.tactical-graphics` | Label per catalogue category (catalogue key → displayed text). | `'Graphiques tactiques'` |
| `symbols.affiliations.friendly` | Label per affiliation (`friendly`, `hostile`, `neutral`, `unknown`). | `'Ami'` |
| `symbols.affiliations.hostile` | Label per affiliation (`friendly`, `hostile`, `neutral`, `unknown`). | `'Hostile'` |
| `symbols.affiliations.neutral` | Label per affiliation (`friendly`, `hostile`, `neutral`, `unknown`). | `'Neutre'` |
| `symbols.affiliations.unknown` | Label per affiliation (`friendly`, `hostile`, `neutral`, `unknown`). | `'Inconnu'` |
| `symbols.catalog` | Translations of the MIL-STD-2525D catalogue by entry key (`{ label, description }`), see `symbolText`. A missing entry keeps the catalogue's French text. | `{}` |

## `templates` — Templates manager

Top-right panel: list, save, share. See [TEMPLATES.md](TEMPLATES.md).

| Key | Description | Default |
|---|---|---|
| `templates.title` | Tooltip/aria of the open button + panel title. | `'Templates'` |
| `templates.save` | Button that opens the save form. | `'Sauvegarder'` |
| `templates.saveHint` | Instruction of the save form. | `'Nommez ce template et choisissez ce qu’il contient'` |
| `templates.name` | Placeholder/aria of the name field. | `'Nom du template'` |
| `templates.empty` | No template saved. | `'Aucun template'` |
| `templates.delete` | aria-label of the delete cross — `{name}`. | `'Supprimer {name}'` |
| `templates.deleteConfirm` | Deletion confirmation message — `{name}`. | `'Supprimer « {name} » ? Cette action est définitive.'` |
| `templates.confirm` | Confirmation button (dialog + rename commit). | `'Confirmer'` |
| `templates.cancel` | Cancel button (dialog + rename cancel). | `'Annuler'` |
| `templates.rename` | aria-label of the inline rename — `{name}`. | `'Renommer {name}'` |
| `templates.update` | “Update the template with the current drawing” button — `{name}`. | `'Mettre à jour « {name} » avec le dessin courant'` |
| `templates.updateConfirm` | Overwrite confirmation message — `{name}`. | `'Mettre à jour « {name} » avec le dessin courant ? L’ancien contenu sera écrasé.'` |
| `templates.apply` | Button applying a template to the current drawing. | `'Charger ce template'` |
| `templates.applyMode` | Heading of the apply-mode choice when clicking a template. | `'Au clic sur un template :'` |
| `templates.merge` | Apply option: adds to the existing drawing. | `'Ajouter'` |
| `templates.replace` | Apply option: replaces the existing drawing. | `'Remplacer'` |
| `templates.remove` | Apply option: removes from the drawing the shapes coming from this template. | `'Retirer'` |
| `templates.export` | `.m3dt` export button. | `'Exporter en fichier .m3dt'` |
| `templates.import` | `.m3dt` import button. | `'Importer'` |
| `templates.shared` | Badge of a shared template (coming from the API). | `'Partagé'` |
| `templates.readOnly` | Badge/aria of a read-only template. | `'Lecture seule'` |
| `templates.defaultName` | Fallback name of a template saved without a name. | `'template'` |
| `templates.importedName` | Fallback name of a template imported without a name. | `'Import'` |
| `templates.category.shapes` | Label of a saveable category (checkbox + stats — count-invariant). | `'Formes'` |
| `templates.category.freehand` | Label of a saveable category (checkbox + stats — count-invariant). | `'Crayon'` |
| `templates.category.symbols` | Label of a saveable category (checkbox + stats — count-invariant). | `'Symboles'` |
| `templates.stats.pair` | Compact stats: “label count” pair. | `'{label} {count}'` |
| `templates.stats.bytes` | Compact stats: weight template (`{count}`). | `'{count} o'` |
| `templates.view` | “Also save the view” checkbox in the save form. | `'Vue'` |
| `templates.viewHint` | Hint for the “View” checkbox — what it actually carries. | `'Position, orientation, type de carte et couches affichées'` |
| `templates.hasView` | Badge/aria for a template that carries a view. | `'Ce template rouvre sa vue'` |
| `templates.error` | Banner shown when an operation fails (network, unreadable file). | `'L’opération a échoué'` |

## `search` — Unified search

| Key | Description | Default |
|---|---|---|
| `search.placeholder` | `<SearchBox>` (the component's `placeholder` prop still takes precedence). | `'Rechercher sur la carte…'` |
| `search.inputLabel` | aria-label of the field. | `'Recherche'` |
| `search.noResults` | Query with no result, across all groups. | `'Aucun résultat'` |
| `search.noResultsInGroup` | Query with no result within a restricted group — `{group}` receives its name. Distinct from `noResults` so the user sees that it is the SCOPE filtering, not the map being empty. | `'Aucun résultat dans « {group} »'` |
| `search.historyTitle` | Title of the history section (empty focused field). | `'Recherches récentes'` |
| `search.clearHistory` | `<SearchBox>` (the component's `placeholder` prop still takes precedence). | `'Effacer l’historique'` |
| `search.clearInput` | aria-label of the ✕ button clearing the field. | `'Effacer la recherche'` |
| `search.scopeAll` | Scope selector: button, “all groups” value, aria-label. | `'Tout'` |
| `search.scopeLabel` | `<SearchBox>` (the component's `placeholder` prop still takes precedence). | `'Restreindre la recherche'` |
| `search.groups.shape` | Name of the groups the LIBRARY produces itself. Those coming from a marker layer are named by its `typeLabel`, since only the application knows that a type `'agent'` is called “Agents”. | `'Zones'` |
| `search.groups.draw` | Name of the groups the LIBRARY produces itself. Those coming from a marker layer are named by its `typeLabel`, since only the application knows that a type `'agent'` is called “Agents”. | `'Dessins'` |
| `search.groups.symbol` | Name of the groups the LIBRARY produces itself. Those coming from a marker layer are named by its `typeLabel`, since only the application knows that a type `'agent'` is called “Agents”. | `'Symboles'` |
| `search.groups.place` | Name of the groups the LIBRARY produces itself. Those coming from a marker layer are named by its `typeLabel`, since only the application knows that a type `'agent'` is called “Agents”. | `'Lieux'` |

## `toolbar` — Drawing bar

| Key | Description | Default |
|---|---|---|
| `toolbar.navigate` | `<Toolbar>` buttons other than tools (navigation, history, clearing). | `'Naviguer'` |
| `toolbar.undo` | `<Toolbar>` buttons other than tools (navigation, history, clearing). | `'Annuler'` |
| `toolbar.redo` | `<Toolbar>` buttons other than tools (navigation, history, clearing). | `'Rétablir'` |
| `toolbar.clearAll` | `<Toolbar>` buttons other than tools (navigation, history, clearing). | `'Tout effacer'` |
| `toolbar.clearAllDescription` | Tooltip of the “Clear all” row — distinct from the label so the visible text is not repeated (same convention as the eraser modes). | `'Effacer tout ce que la gomme peut effacer'` |

## `tools` — Tool names

| Key | Description | Default |
|---|---|---|
| `tools.select` | Label of each drawing tool (toolbar, Settings panel, shortcut summary). | `'Sélectionner'` |
| `tools.line` | Label of each drawing tool (toolbar, Settings panel, shortcut summary). | `'Ligne'` |
| `tools.polygon` | Label of each drawing tool (toolbar, Settings panel, shortcut summary). | `'Polygone'` |
| `tools.rect` | Label of each drawing tool (toolbar, Settings panel, shortcut summary). | `'Rectangle'` |
| `tools.circle` | Label of each drawing tool (toolbar, Settings panel, shortcut summary). | `'Cercle'` |
| `tools.freehand` | Label of each drawing tool (toolbar, Settings panel, shortcut summary). | `'Crayon'` |
| `tools.arrow` | Label of each drawing tool (toolbar, Settings panel, shortcut summary). | `'Flèche'` |
| `tools.measure` | Label of each drawing tool (toolbar, Settings panel, shortcut summary). | `'Mesurer'` |
| `tools.erase` | Label of each drawing tool (toolbar, Settings panel, shortcut summary). | `'Effacer'` |
| `tools.symbol` | Label of each drawing tool (toolbar, Settings panel, shortcut summary). | `'Symboles'` |

## `selectModes` — Selection modes

| Key | Description | Default |
|---|---|---|
| `selectModes.rect.label` | Modes of the selection flyout (rectangle / polygon / lasso marquee): `label` = flyout row, `description` = tooltip (with the shortcut) — distinct from the label so as not to repeat text already visible. | `'Rectangle'` |
| `selectModes.rect.description` | Modes of the selection flyout (rectangle / polygon / lasso marquee): `label` = flyout row, `description` = tooltip (with the shortcut) — distinct from the label so as not to repeat text already visible. | `'Sélection par rectangle'` |
| `selectModes.poly.label` | Modes of the selection flyout (rectangle / polygon / lasso marquee): `label` = flyout row, `description` = tooltip (with the shortcut) — distinct from the label so as not to repeat text already visible. | `'Polygone'` |
| `selectModes.poly.description` | Modes of the selection flyout (rectangle / polygon / lasso marquee): `label` = flyout row, `description` = tooltip (with the shortcut) — distinct from the label so as not to repeat text already visible. | `'Sélection par polygone'` |
| `selectModes.lasso.label` | Modes of the selection flyout (rectangle / polygon / lasso marquee): `label` = flyout row, `description` = tooltip (with the shortcut) — distinct from the label so as not to repeat text already visible. | `'Lasso'` |
| `selectModes.lasso.description` | Modes of the selection flyout (rectangle / polygon / lasso marquee): `label` = flyout row, `description` = tooltip (with the shortcut) — distinct from the label so as not to repeat text already visible. | `'Sélection au lasso'` |

## `eraseModes` — Eraser modes

| Key | Description | Default |
|---|---|---|
| `eraseModes.point.label` | Modes of the eraser flyout (point / marquee): `label` = flyout row, `description` = tooltip (with the shortcut). | `'Gomme'` |
| `eraseModes.point.description` | Same — point-mode tooltip. | `'Effacer un élément au clic'` |
| `eraseModes.select.label` | Same — marquee-mode row. | `'Gomme sélection'` |
| `eraseModes.select.description` | Same — marquee-mode tooltip. | `'Effacer tout ce que la sélection touche'` |

## `buildingPick` — Building pick

“Building” row of the selection selector. Outside `selectModes`, which is keyed by `SelectMode`: picking a building is not a drawing selection mode, it is an engine tool that merely shares this menu.

| Key | Description | Default |
|---|---|---|
| `buildingPick.label` | Flyout row. | `'Bâtiment'` |
| `buildingPick.description` | Its tooltip. | `'Sélectionner un bâtiment (volume 3D interne)'` |

## `measureTools` — “Measure” submenu

Rows of the “Measure” submenu: `label` = flyout row, `description` = tooltip (with the shortcut) — same convention as `selectModes`. `measure` appears here on top of `tools.measure`: the former names the menu ROW, the latter the bar button. The two may legitimately differ in a translation.

| Key | Description | Default |
|---|---|---|
| `measureTools.measure.label` | Flyout row. | `'Mesurer'` |
| `measureTools.measure.description` | Its tooltip. | `'Mesurer une distance'` |

## `graticule` — Coordinate grid

Names of the remarkable lines and label formatting — see the [GRATICULE.md](GRATICULE.md) guide.

| Key | Description | Default |
|---|---|---|
| `graticule.remarkable.equator` | Names of remarkable lines, indexed by `config.graticule.remarkable[].labelKey`. A host adding a line adds its key; a missing key shows the coordinate instead of the name. | `'Équateur'` |
| `graticule.remarkable.tropicCancer` | — | `'Tropique du Cancer'` |
| `graticule.remarkable.tropicCapricorn` | — | `'Tropique du Capricorne'` |
| `graticule.remarkable.arcticCircle` | — | `'Cercle arctique'` |
| `graticule.remarkable.antarcticCircle` | — | `'Cercle antarctique'` |
| `graticule.remarkable.primeMeridian` | — | `'Méridien d'origine'` |
| `graticule.remarkable.antimeridian` | — | `'180ᵉ méridien'` |
| `graticule.format.deg` | Label template at degree precision — variables `{d}`, `{hemi}`. | `'{d}°{hemi}'` |
| `graticule.format.dm` | Minute precision — `{d}`, `{m}`, `{hemi}`. | `"{d}°{m}'{hemi}"` |
| `graticule.format.dms` | Second precision — `{d}`, `{m}`, `{s}`, `{hemi}`. | `'{d}°{m}\'{s}"{hemi}'` |
| `graticule.hemisphere.north` | Cardinal points — translatable (`W` → `O` if the host wants). | `'N'` |
| `graticule.hemisphere.south` | — | `'S'` |
| `graticule.hemisphere.east` | — | `'E'` |
| `graticule.hemisphere.west` | — | `'W'` |

## `style` — Style panel

| Key | Description | Default |
|---|---|---|
| `style.fill` | Style panel (swatches, palette, presets) — labels and aria. | `'Couleur de fond'` |
| `style.stroke` | Style panel (swatches, palette, presets) — labels and aria. | `'Couleur de bordure'` |
| `style.swap` | Style panel (swatches, palette, presets) — labels and aria. | `'Échanger fond et bordure'` |
| `style.color` | Palette chip — `{color}` = the CSS colour. | `'Couleur {color}'` |
| `style.customColor` | Style panel (swatches, palette, presets) — labels and aria. | `'Couleur personnalisée'` |
| `style.border` | Style panel (swatches, palette, presets) — labels and aria. | `'Bordure'` |
| `style.noBorder` | Style panel (swatches, palette, presets) — labels and aria. | `'Pas de bordure'` |
| `style.borderWidth` | Width preset — `{width}` = px. | `'Bordure {width} px'` |
| `style.strokeStyle` | Style panel (swatches, palette, presets) — labels and aria. | `'Trait'` |
| `style.solid` | Style panel (swatches, palette, presets) — labels and aria. | `'Trait plein'` |
| `style.dashed` | Style panel (swatches, palette, presets) — labels and aria. | `'Tirets'` |
| `style.dotted` | Style panel (swatches, palette, presets) — labels and aria. | `'Pointillés'` |
| `style.strokeOpacity` | Style panel (swatches, palette, presets) — labels and aria. | `'Op. trait'` |
| `style.fillOpacity` | Style panel (swatches, palette, presets) — labels and aria. | `'Fond'` |
| `style.opacityPreset` | Opacity preset — `{percent}` = 0–100. | `'Fond {percent} %'` |
| `style.corners` | Style panel (swatches, palette, presets) — labels and aria. | `'Angles'` |
| `style.cornerRadius` | Corner radius preset — `{radius}` = % of the short side. | `'Angles arrondis {radius} %'` |
| `style.selectionCount` | Panel title when 1 shape is selected — `{count}`. | `'{count} forme'` |
| `style.selectionCountPlural` | Panel title when several shapes are selected — `{count}`. | `'{count} formes'` |
| `style.expand` | Colour block in the draw bar, which opens this panel. | `'Modifier le style'` |

## `selection` — Selection panel

| Key | Description | Default |
|---|---|---|
| `selection.title` | Panel title. | `'Sélection'` |
| `selection.shapesGroup` | Name of the shapes category in a row. | `'Formes'` |
| `selection.group` | Template of a row's label — `{group}`, `{type}` (separate counter). | `'{group} · {type}'` |
| `selection.deselectGroup` | aria-label of a row's cross — `{label}` = the row's label. | `'Désélectionner {label}'` |
| `selection.clearAll` | Selection panel (list of selected elements, by group). | `'Tout désélectionner'` |
| `selection.movePanel` | aria-label of the panel's move grip. | `'Déplacer le panneau'` |
| `selection.expandGroup` | aria-label of the chevron expanding a shape group — `{label}` = the group's label. | `'Déplier / replier {label}'` |
| `selection.shapeItem` | Label of an expanded shape with no name of its own — `{type}` (translated kind), `{n}` (rank). | `'{type} {n}'` |
| `selection.delete` | "Delete" menu item of a shape row (short label, no parameter). | `'Supprimer'` |
| `selection.pathsGroup` | Name of the paths category in a row. | `'Tracés'` |
| `selection.pathItem` | Label of an expanded path — `{n}` (rank in the group). | `'Tracé {n}'` |

## `clusters` — Marker grouping

| Key | Description | Default |
|---|---|---|
| `clusters.label` | aria-label of a chip — `{count}` = number of aggregated markers. It is the only text a screen reader gets from the chip: the pie is an image, and the per-type breakdown lives in the tooltip. | `'Groupe de {count} marqueurs'` |
| `clusters.labelSingular` | Same, singular — `{count}` = 1. | `'Groupe de {count} marqueur'` |

## `markerList` — Marker lists

| Key | Description | Default |
|---|---|---|
| `markerList.target` | “Target” action (menu + click on the row). | `'Cibler'` |
| `markerList.actions` | aria-label of a row's actions menu button — `{label}`. | `'Actions pour {label}'` |
| `markerList.remove` | aria-label of a row's cross — `{label}`. | `'Retirer {label}'` |

## `lens` — Lens tool

| Key | Description | Default |
|---|---|---|
| `lens.tool` | Label/aria of the lens tool in the toolbar. | `'Loupe'` |
| `lens.title` | Panel title — `{count}` = number of markers. | `'{count} marqueurs'` |
| `lens.titleSingular` | Singular title — `{count}` = 1. | `'{count} marqueur'` |
| `lens.empty` | Empty panel (area with no marker). | `'Aucun marqueur dans la zone'` |
| `lens.remove` | aria-label of the button removing the lens area. | `'Retirer la loupe'` |
| `lens.movePanel` | aria-label of the panel's move grip. | `'Déplacer le panneau'` |
| `lens.snapBack` | aria-label/tooltip of the button snapping the panel back to the area (after moving it). | `'Rattacher le panneau à la zone'` |
| `lens.hidden` | Tooltip/aria of a row's crossed-out eye: the marker is listed in the lens but REMOVED from the map by the zoom gate (`static` below its `minZoom` threshold). | `'Masqué au zoom actuel'` |

## `settings` — Settings panel

| Key | Description | Default |
|---|---|---|
| `settings.title` | “Tool settings” panel. | `'Réglages des outils'` |
| `settings.resetAll` | “Tool settings” panel. | `'Tout réinitialiser'` |
| `settings.resetTool` | “Tool settings” panel. | `'Réinitialiser cet outil'` |
| `settings.shortcutsTitle` | “Tool settings” panel. | `'Raccourcis clavier'` |
| `settings.preferences.title` | End-user “Preferences” panel (3D quality, keyboard, speed) — distinct from the per-tool settings and the shortcut summary. See the [PREFERENCES.md](PREFERENCES.md) guide. | `'Préférences'` |
| `settings.preferences.reset` | Footer button: clears all preferences (back to the app's settings). | `'Réinitialiser les préférences'` |
| `settings.preferences.quality.title` | 3D quality selector, as presets. | `'Qualité 3D'` |
| `settings.preferences.quality.auto` | Level inferred from the machine. | `'Auto'` |
| `settings.preferences.quality.high` | 3D quality preset. | `'Élevé'` |
| `settings.preferences.quality.medium` | 3D quality preset. | `'Moyen'` |
| `settings.preferences.quality.low` | 3D quality preset. | `'Léger'` |
| `settings.preferences.controls.title` | Heading of the controls group (movement, view, keyboard). | `'Contrôles'` |
| `settings.preferences.controls.move` | Heading of the continuous-movement keys group. | `'Déplacement'` |
| `settings.preferences.controls.view` | Heading of the view commands group. | `'Vue'` |
| `settings.preferences.controls.speed` | Label of the movement speed. | `'Vitesse'` |
| `settings.preferences.controls.slow` | Speed preset. | `'Lent'` |
| `settings.preferences.controls.normal` | Speed preset. | `'Normal'` |
| `settings.preferences.controls.fast` | Speed preset. | `'Rapide'` |
| `settings.preferences.controls.damping` | Camera-gesture inertia toggle. | `'Glissement de la carte'` |
| `settings.preferences.controls.rebind` | aria/title of the key-capture button — `{action}`. | `'Changer la touche : {action}'` |
| `settings.preferences.controls.conflict` | Message when the entered key is already used by another panel action — `{action}`. | `'Touche déjà utilisée ({action})'` |
| `settings.preferences.controls.conflictOther` | Same, when the key is used by a command outside the panel (its name is not translated here). | `'Touche déjà utilisée par une autre commande'` |
| `settings.preferences.controls.resetKeys` | Button resetting keys to the chosen layout. | `'Réinitialiser les touches'` |
| `settings.preferences.actions.forward` | Name of each reassignable action (movement + view). | `'Avancer'` |
| `settings.preferences.actions.backward` | Name of each reassignable action (movement + view). | `'Reculer'` |
| `settings.preferences.actions.left` | Name of each reassignable action (movement + view). | `'Gauche'` |
| `settings.preferences.actions.right` | Name of each reassignable action (movement + view). | `'Droite'` |
| `settings.preferences.actions.boost` | Name of each reassignable action (movement + view). | `'Accélérer (piéton)'` |
| `settings.preferences.actions.north` | Name of each reassignable action (movement + view). | `'Nord'` |
| `settings.preferences.actions.tilt` | Name of each reassignable action (movement + view). | `'Inclinaison'` |
| `settings.preferences.actions.globe` | Name of each reassignable action (movement + view). | `'Globe'` |
| `settings.preferences.actions.zoomIn` | Name of each reassignable action (movement + view). | `'Zoom avant'` |
| `settings.preferences.actions.zoomOut` | Name of each reassignable action (movement + view). | `'Zoom arrière'` |
| `settings.preferences.actions.fullscreen` | Name of each reassignable action (movement + view). | `'Plein écran'` |
| `settings.capture.title` | "Take a photo" sub-panel: map image capture (⚙ menu). | `'Prendre une photo'` |
| `settings.capture.format` | Label of the image format choice. | `'Format'` |
| `settings.capture.quality` | Label of the quality setting (jpeg/webp). | `'Qualité'` |
| `settings.capture.scale` | Label of the scale setting (sharpness). | `'Netteté'` |
| `settings.capture.transparent` | Label of the "transparent background" switch (falls back to opaque today). | `'Fond transparent'` |
| `settings.capture.download` | Button: download the image. | `'Télécharger'` |
| `settings.capture.mail` | Button: send the image by email (via the host callback). | `'Envoyer par mail'` |
| `settings.capture.share` | Button: share the image (Web Share API). | `'Partager'` |
| `settings.capture.filename` | Base name of the downloaded file (without extension: it follows the format). | `'carte'` |

## `actions` — Gesture cheat sheet

| Key | Description | Default |
|---|---|---|
| `actions.panMap` | Shortcut-summary actions (navigation, view, drawing, editing). | `'Déplacer la carte'` |
| `actions.navigate` | CONTINUOUS keyboard camera movement (ZQSD/WASD + arrows). | `'Se déplacer (caméra)'` |
| `actions.boost` | Movement acceleration modifier (Shift). | `'Accélérer'` |
| `actions.zoom` | Zoom in / out (a single row, like `undoRedo`). | `'Zoom avant / arrière'` |
| `actions.basemap` | Toggle photorealistic 3D basemap ↔ 2D plan. | `'Vue 3D / plan'` |
| `actions.layers` | Opens the “Layers” panel (tag filter). | `'Couches'` |
| `actions.rotateCamera` | Shortcut-summary actions (navigation, view, drawing, editing). | `'Tourner la caméra'` |
| `actions.rotateShape` | Drawing editing actions (shortcut summary). | `'Tourner la forme'` |
| `actions.undoRedo` | Drawing editing actions (shortcut summary). | `'Annuler / Rétablir'` |
| `actions.selectAll` | Drawing editing actions (shortcut summary). | `'Tout sélectionner'` |
| `actions.duplicate` | Drawing editing actions (shortcut summary). | `'Dupliquer'` |
| `actions.delete` | Drawing editing actions (shortcut summary). | `'Supprimer'` |
| `actions.moveSelection` | Drawing editing actions (shortcut summary). | `'Déplacer la sélection'` |
| `actions.closePolygon` | Drawing editing actions (shortcut summary). | `'Fermer le polygone'` |
| `actions.cancel` | Drawing editing actions (shortcut summary). | `'Annuler / quitter'` |
| `actions.addToSelection` | Shift+click / Shift+marquee: add to the selection. | `'Ajouter à la sélection'` |
| `actions.markersOnly` | Alt/⌘+marquee: select markers only. | `'Marqueurs seuls (tracé)'` |

## `glyphs` — Interface glyphs

| Key | Description | Default |
|---|---|---|
| `glyphs.submenu` | Branch mark of a submenu. | `'›'` |
| `glyphs.check` | Tick of a menu's active option. | `'✓'` |
| `glyphs.none` | “No border” preset. | `'∅'` |
| `glyphs.separator` | Inline separator of cluster tooltips. | `'·'` |

## `modKey` — Modifier prefix per platform

| Key | Description | Default |
|---|---|---|
| `modKey.mac` | Modifier prefix shown in shortcuts, per platform. | `'⌘'` |
| `modKey.other` | Modifier prefix shown in shortcuts, per platform. | `'Ctrl+'` |

## `keys` — Displayed key names

| Key | Description | Default |
|---|---|---|
| `keys.escape` | Displayed key names (tooltips, shortcut summary). | `'Échap'` |
| `keys.space` | Displayed key names (tooltips, shortcut summary). | `'Espace'` |
| `keys.spaceShift` | Displayed key names (tooltips, shortcut summary). | `'Espace+Maj'` |
| `keys.shiftDrag` | Displayed key names (tooltips, shortcut summary). | `'Maj + glisser'` |
| `keys.enter` | Displayed key names (tooltips, shortcut summary). | `'Entrée'` |
| `keys.arrows` | Displayed key names (tooltips, shortcut summary). | `'Flèches'` |
| `keys.backspace` | Displayed key names (tooltips, shortcut summary). | `'⌫'` |
| `keys.shiftClick` | Displayed key names (tooltips, shortcut summary). | `'Maj + clic'` |
| `keys.altOrCmd` | Displayed key names (tooltips, shortcut summary). | `'Alt / ⌘'` |
| `keys.shift` | Shift glyph on its own, to compose a displayed shortcut (⇧Z). | `'⇧'` |
| `keys.shiftKey` | Name of the Shift key, on its own (movement acceleration). | `'Maj'` |

## `format` — Composition templates

| Key | Description | Default |
|---|---|---|
| `format.shortcut` | Label + shortcut of a tooltip/aria — `{label}`, `{key}`. | `'{label} ({key})'` |

## `measure` — 🌍 Distances — unit system

| Key | Description | Default |
|---|---|---|
| `measure.major` | Template of the MAJOR unit (km, miles) — `{value}`. | `'{value} km'` |
| `measure.minor` | Template of the MINOR unit (m, feet) — `{value}`. | `'{value} m'` |
| `measure.majorThreshold` | Switching threshold to the major unit, **in metres**. | `1000` |
| `measure.majorFactor` | Metre → major unit divisor: `1000` in metric, `1609.344` in imperial. | `1000` |
| `measure.minorFactor` | Metre → minor unit divisor: `1` in metric, `0.3048` in imperial. | `1` |
| `measure.majorDecimals` | Decimals of the major unit. | `2` |
| `measure.minorDecimals` | Decimals of the minor unit — it used to be rounded to an integer with no recourse. | `0` |
| `measure.numberLocale` | Number formatting locale (`Intl.NumberFormat`). `'auto'` follows the browser. ⚠️ Without it, formatting went through `toFixed`, so the decimal separator was ALWAYS a dot: the library displayed “2.40 km” where its own French labels promise “2,4 km”. `toFixed` also does not strip… | `'auto'` |

## `duration` — Durations

| Key | Description | Default |
|---|---|---|
| `duration.minorThreshold` | Below this number of seconds, the duration is displayed in seconds. | `60` |
| `duration.majorThreshold` | Below this number of minutes, it is displayed in minutes; beyond, in hours. | `60` |
| `duration.seconds` | Travel duration — `{value}`, or `{h}`/`{m}` beyond an hour. | `'{value} s'` |
| `duration.minutes` | Travel duration — `{value}`, or `{h}`/`{m}` beyond an hour. | `'{value} min'` |
| `duration.hours` | Whole hours (zero minutes) — `{h}`. | `'{h} h'` |
| `duration.hoursMinutes` | Hours and minutes — `{h}`, `{m}`. | `'{h} h {m}'` |

## `stats` — 📊 Diagnostics panel

Labels for the panel opened by the “Infos” row of the “Settings” menu. **Camera** metrics are not listed here: they are named by [`readout`](#readout---view-readout-block) below, and the panel reuses them as-is — restating them would create two labels for one metric, which a host could translate differently.

> **Note.** Defaults are the real French strings of the library — they are data, not text to translate in this reference.

| Key | Role | Default |
| --- | --- | --- |
| `stats.title` | Panel title, and its row in the menu. | `'Infos'` |
| `stats.sections.camera` | Camera section heading. | `'Caméra'` |
| `stats.sections.content` | Content section heading. | `'Contenu affiché'` |
| `stats.sections.render` | Render section heading. | `'Rendu'` |
| `stats.sections.tiles` | Tiles section heading. | `'Tuiles et mémoire'` |
| `stats.markersVisible` | Markers actually painted. | `'markers affichés'` |
| `stats.markersTotal` | Markers handled, in view or not. | `'markers au total'` |
| `stats.clusters` | Cluster badges on screen. | `'pastilles de regroupement'` |
| `stats.shapes` | Draped shapes in view. | `'formes'` |
| `stats.paths` | Paths in view. | `'tracés'` |
| `stats.links` | Relation links in view. | `'liens'` |
| `stats.drawings` | Objects of the drawing layer. | `'dessins'` |
| `stats.fps` | Achieved frame rate, sliding window. | `'images par seconde'` |
| `stats.paintedRatio` | Share of loop frames actually painted. | `'frames peintes'` |
| `stats.drawCalls` | Draw calls of the frame. | `'appels de rendu'` |
| `stats.triangles` | Triangles rendered. | `'triangles'` |
| `stats.textures` | Textures in GPU memory. | `'textures'` |
| `stats.geometries` | Geometries in GPU memory. | `'géométries'` |
| `stats.resolutionScale` | Applied resolution scale. | `'échelle de résolution'` |
| `stats.tilesCached` | Cached tiles, all providers. | `'tuiles en cache'` |
| `stats.tilesInflight` | Tiles loading or awaiting mount. | `'tuiles en chargement'` |
| `stats.tileBytes` | Memory held by tiles. | `'mémoire des tuiles'` |
| `stats.workers` | Live extrusion workers. | `'workers d’extrusion'` |
| `stats.percentFormat` | Percentage template — `{value}`. The only way to glue the unit to the number. | `'{value} %'` |
| `stats.byteUnits` | Byte suffixes, smallest first. A shorter list shows thousands of the last unit, never an invented one. | `['o', 'Ko', 'Mo', 'Go']` |

⚠️ These labels are **not abbreviated**, unlike `readout`: the panel is read calmly, one row per metric, where the block is read at a glance while navigating.

## `readout` — 🌍 View readout block

Altitude has NO unit system of its own: it goes through `measure`, like every distance in
the library.

| Key | Description | Default |
|---|---|---|
| `readout.title` | Accessible name of the region (screen readers) — the block has no visible title. | `'Position de la caméra'` |
| `readout.altitude` | Label of the altitude row. | `'alt'` |
| `readout.latitude` | Label of the latitude row. | `'lat'` |
| `readout.longitude` | Label of the longitude row. | `'lng'` |
| `readout.heading` | Label of the heading — the direction the camera LOOKS at. | `'cap'` |
| `readout.tilt` | Label of the tilt — `0°` at nadir (straight down), `90°` at the horizon. | `'incl'` |
| `readout.zoom` | Label of the zoom row. | `'zoom'` |
| `readout.degreeFormat` | Template for ANGLES (heading and tilt) — `{value}`. The only fields carrying a unit: the degree sign sits flush against the number, which no `Intl.NumberFormat` produces. | `'{value}°'` |
| `readout.degreeDecimals` | Angle decimals. `0` is enough for navigation; raise it for a fine reading. Shared by both on purpose: they sit side by side, and two different precisions would suggest one is better known than the other. | `0` |
| `readout.coordDecimals` | Coordinate decimals. **Fixed** (minimum = maximum): a decimal that appears and disappears changes the number's width, and the block jitters on every frame of a move. 5 ≈ 1 m on the ground. | `5` |
| `readout.zoomDecimals` | Zoom decimals — same fixed-width rule. | `1` |
| `readout.numberLocale` | Locale used to format coordinates and zoom (`'auto'` follows the browser). Deliberately distinct from `measure.numberLocale`: a WGS84 coordinate gets copied elsewhere, where the decimal point is the convention — hence the point even under a French interface, while altitude still reads “1,2 km”. | `'en-US'` |

## `relations` — Relation engine

| Key | Description | Default |
|---|---|---|
| `relations.menuRoot` | Title of the section added to a marker's context menu. | `'Distance autour'` |
| `relations.pending` | Label of a link while the real time has not come back. | `'…'` |
| `relations.unavailable` | Label of a link whose real time could not be obtained. | `'Temps indisponible'` |
| `relations.linkLabel` | Nominal label of a link — `{distance}`, `{duration}` already formatted. | `'{distance} · {duration}'` |
| `relations.fastestGroup` | Title of the speed presets block. | `'Les plus rapides'` |
| `relations.fastest` | Speed preset — `{count}`. | `'Les {count} plus rapides'` |
| `relations.radiusGroup` | Title of the radius presets block. | `'Dans un rayon'` |
| `relations.radius` | Radius preset — `{radius}` already formatted. | `'Dans {radius}'` |
| `relations.targetCount` | Hint of a preset: number of targets kept — `{count}`. | `'{count}'` |
| `relations.tooWide` | Hint of a preset whose selection exceeds the computation cap — `{count}`. | `'{count} !'` |
| `relations.noTargets` | Hint of a preset with no target at all. | `'aucun'` |
| `relations.clusterAggregate` | Aggregated label of a cluster too crowded for the fan — `{count}`. | `'{count} éléments'` |
| `relations.statusRelation` | Status bar: active relation — `{source}`, `{targets}`. | `'{source} → {targets}'` |
| `relations.clear` | Status bar: clear the relation (button label, visible and aria-label). | `'Supprimer'` |
| `relations.removeRoute` | aria-label of the cross on a route label (closes the trace). | `'Fermer l’itinéraire'` |
| `relations.modes.DRIVE` | Names of the travel modes (clickable segment of the status bar). | `'En voiture'` |
| `relations.modes.WALK` | Names of the travel modes (clickable segment of the status bar). | `'À pied'` |
| `relations.modes.BICYCLE` | Names of the travel modes (clickable segment of the status bar). | `'À vélo'` |
| `relations.modes.TWO_WHEELER` | Names of the travel modes (clickable segment of the status bar). | `'En deux-roues'` |
| `relations.modes.TRANSIT` | Names of the travel modes (clickable segment of the status bar). | `'En transports'` |

## `pinned` — Favourites dock

| Key | Description | Default |
|---|---|---|
| `pinned.add` | Prompt of the add tab. | `'Ajouter un marqueur'` |
| `pinned.remove` | Tooltip shown while dragging a chip out of the dock. | `'Supprimer'` |
| `pinned.collapse` | aria-label of the button that collapses the dock. | `'Réduire'` |
| `pinned.expand` | aria-label of the button/chip that expands the dock. | `'Développer'` |
| `pinned.title` | Name of the dock, displayed ON the grip when collapsed: it is then the only visible element, and a chevron alone does not say what it reopens. | `'Favoris'` |

## `plural` — 🌍 Grammatical form selection

| Key | Description | Default |
|---|---|---|
| `plural` | A `(count: number) => 'one' \| 'other'` function. ⚠️ The default is the **French** rule (`n > 1`): it is **wrong for English**, where `0` is plural, and insufficient for Polish or Russian (three forms). **Override it in an English setup.** Return one of the two forms the library can render, or plug in `Intl.PluralRules`. | `(count) => (count > 1 ? 'other' : 'one')` |

## `errors` — Error messages (developer-facing)

| Key | Description | Default |
|---|---|---|
| `errors.outsideMap` | A library hook called outside a `<Map>` — the context is then missing. | `'Ce composant doit être utilisé à l’intérieur de <Map>'` |
| `errors.drawingRequired` | `useDrawing()` called while the drawing layer is removed. | `'useDrawing nécessite le dessin : il est retiré par <Map draw={false}>'` |
| `errors.lensRequired` | `useLens()` called while the lens is removed. | `'useLens nécessite la loupe : elle est retirée par <Map toolbar={{ lens: false }}>'` |

---

## `catalog` — Remote entity catalog

Bar button, type menu, list and settings — see the [CATALOG.md](CATALOG.md) guide. **Type names** are not here: they come from `CatalogSource.label`, provided by the host, which alone knows what it calls them.

Defaults below are the library's real French strings — they are data, not prose to translate.

| Key | Description | Default |
|---|---|---|
| `catalog.button` | Bar button. | `'Catalogue'` |
| `catalog.searchPlaceholder` | Search field. | `'Taper votre recherche…'` |
| `catalog.empty` | The source holds no item. | `'Aucun élément'` |
| `catalog.noMatch` | The search returns nothing. | `'Aucun résultat'` |
| `catalog.loading` | Page loading. | `'Chargement…'` |
| `catalog.error` | Listing failure. | `'Chargement impossible'` |
| `catalog.retry` | Error banner button. | `'Réessayer'` |
| `catalog.itemError` | Geometry loading failure, as a row tooltip. | `'Impossible d’afficher cet élément'` |
| `catalog.add` | Checkbox, "not on the map yet" state — `{label}`. | `'Afficher {label} sur la carte'` |
| `catalog.remove` | Checkbox, "displayed" state — `{label}`. | `'Retirer {label} de la carte'` |
| `catalog.focus` | Name of a row with NO checkbox (`checkable: false`), which frames instead of placing — `{label}`. | `'Centrer sur {label}'` |
| `catalog.expand` / `catalog.collapse` | Aggregate chevron. | `'Déplier'` / `'Replier'` |
| `catalog.groupCount` | Count of an aggregate with some of its items on the map — `{shown}`, `{total}`. Silent when nothing is shown. | `'{shown}/{total}'` |
| `catalog.groupCountLabel` | Accessible name for that count — `{shown}`, `{total}`. | `'{shown} élément(s) sur {total} affiché(s)'` |
| `catalog.sourceShown` | Accessible name for the count on a type-menu row — `{count}`. | `'{count} élément(s) de cette source sur la carte'` |
| `catalog.numberLocale` | Locale used to format a source's total (`'auto'` follows the browser). `36 699` or `36,699` is an INTERFACE decision, not a browser one — see `measure.numberLocale`. | `'auto'` |
| `catalog.settings.title` | Gear panel entry. | `'Catalogue'` |
| `catalog.settings.persist` | Persistence switch. | `'Conserver les éléments affichés entre les sessions'` |
| `catalog.settings.fitOnAdd` | Framing switch. | `'Cadrer à l’ajout'` |
| `catalog.settings.clear` | Purge button. | `'Tout retirer'` |

## `plugins` — Plugin hub

“Plugins” entry of the gear menu: registered plugins, toggling, expandable config and bulk disable — see the [PLUGINS.md](PLUGINS.md) guide. The entry is hidden when no plugin is registered.

Defaults below are the library's real French strings — they are data, not prose to translate.

| Key | Description | Default |
|---|---|---|
| `plugins.button` | Hub button tooltip/aria. | `'Plugins'` |
| `plugins.title` | Panel title. | `'Plugins'` |
| `plugins.empty` | No plugin registered. | `'Aucun plugin disponible'` |
| `plugins.toggle` | Plugin enable toggle aria-label — `{name}`. | `'Activer {name}'` |
| `plugins.reset` | Reset a plugin to its defaults. | `'Réinitialiser'` |
| `plugins.clear` | Footer button: disables all active plugins (counterpart of the catalog's “Tout retirer”). | `'Tout désactiver'` |

---

## Full default label set

The French set the library ships, as `defaultLabels` defines it — there is no English set in the source. Use it as a ready-to-copy skeleton for a translation: replace the values, keep the templates' `{variables}`, and pass the object to `<MapProvider labels={labels}>`. The merge is deep: every key left out keeps its default (`plural` included — override it in an English setup).

This block is **generated** by `pnpm labels:doc` (`scripts/make-labels-doc.mjs`) from `src/labels/defaultLabels.ts`; `pnpm labels:doc:check` fails when it is stale. Functions (`plural`) appear with their source.

<!-- labels:full:start -->
```ts
import type { MapLabels } from '@pasquelin/map3d'

export const labels: MapLabels = {
  controls: {
    pan: 'Déplacer la carte',
    rotate: 'Pivoter la vue (MAJ)',
    north: 'Nord / vue du dessus',
    zoomIn: 'Zoom avant',
    zoomOut: 'Zoom arrière',
    tilt: 'Incliner',
    graticule: 'Grille de coordonnées',
    globe: 'Retour au globe',
    fullscreen: 'Plein écran',
    target: 'Revenir à la cible',
    mode3d: 'Vue 3D',
    traffic: 'Trafic',
    pedestrian: 'Mode piéton',
    pedestrianExit: 'Quitter le mode piéton',
    immersion: 'Immersion totale',
    pedestrianHint: 'Échap pour quitter',
  },
  tags: {
    button: 'Couches — filtrer par tag',
    searchPlaceholder: 'Rechercher un tag…',
    empty: 'Aucun tag sur la carte',
    noMatch: 'Aucun tag ne correspond',
    showAll: 'Tout afficher',
  },
  catalog: {
    button: 'Catalogue',
    searchPlaceholder: 'Taper votre recherche…',
    empty: 'Aucun élément',
    noMatch: 'Aucun résultat',
    loading: 'Chargement…',
    error: 'Chargement impossible',
    retry: 'Réessayer',
    itemError: 'Impossible d’afficher cet élément',
    add: 'Afficher {label} sur la carte',
    remove: 'Retirer {label} de la carte',
    focus: 'Centrer sur {label}',
    expand: 'Déplier',
    collapse: 'Replier',
    groupCount: '{shown}/{total}',
    groupCountLabel: '{shown} élément(s) sur {total} affiché(s)',
    sourceShown: '{count} élément(s) de cette source sur la carte',
    numberLocale: 'auto',
    settings: {
      title: 'Catalogue',
      persist: 'Conserver les éléments affichés entre les sessions',
      fitOnAdd: 'Cadrer à l’ajout',
      clear: 'Tout retirer',
    },
  },
  symbols: {
    button: 'Symboles',
    searchPlaceholder: 'Rechercher un symbole…',
    dragHint: 'Glissez une icône sur la carte pour la poser',
    noMatch: 'Aucun symbole ne correspond',
    affiliation: 'Affiliation',
    multiPointHint: 'Cliquez, puis tracez point par point sur la carte',
    graphicInstructions: 'Clic : ajouter un point · Entrée ou double-clic : valider · Échap : annuler',
    graphicProgress: '{count} point(s) posé(s) — minimum {min}',
    graphicTitle: 'Nom ou commentaire (facultatif)',
    graphicFinish: 'Valider',
    graphicCancel: 'Annuler',
    delete: 'Supprimer',
    categories: {
      installations: 'Installations',
      units: 'Unités',
      equipment: 'Équipements',
      air: 'Aérien',
      events: 'Événements',
      control: 'Points de contrôle',
      'tactical-graphics': 'Graphiques tactiques',
    },
    affiliations: {
      friendly: 'Ami',
      hostile: 'Hostile',
      neutral: 'Neutre',
      unknown: 'Inconnu',
    },
    catalog: {},
  },
  plugins: {
    button: 'Plugins',
    title: 'Plugins',
    empty: 'Aucun plugin disponible',
    toggle: 'Activer {name}',
    reset: 'Réinitialiser',
    clear: 'Tout désactiver',
  },
  templates: {
    title: 'Templates',
    save: 'Sauvegarder',
    saveHint: 'Nommez ce template et choisissez ce qu’il contient',
    name: 'Nom du template',
    empty: 'Aucun template',
    delete: 'Supprimer {name}',
    deleteConfirm: 'Supprimer « {name} » ? Cette action est définitive.',
    confirm: 'Confirmer',
    cancel: 'Annuler',
    rename: 'Renommer {name}',
    update: 'Mettre à jour « {name} » avec le dessin courant',
    updateConfirm: 'Mettre à jour « {name} » avec le dessin courant ? L’ancien contenu sera écrasé.',
    apply: 'Charger ce template',
    applyMode: 'Au clic sur un template :',
    merge: 'Ajouter',
    replace: 'Remplacer',
    remove: 'Retirer',
    export: 'Exporter en fichier .m3dt',
    import: 'Importer',
    shared: 'Partagé',
    readOnly: 'Lecture seule',
    defaultName: 'template',
    importedName: 'Import',
    category: {
      shapes: 'Formes',
      freehand: 'Crayon',
      symbols: 'Symboles',
    },
    stats: {
      pair: '{label} {count}',
      bytes: '{count} o',
    },
    view: 'Vue',
    viewHint: 'Position, orientation, type de carte et couches affichées',
    hasView: 'Ce template rouvre sa vue',
    error: 'L’opération a échoué',
  },
  search: {
    placeholder: 'Rechercher sur la carte…',
    inputLabel: 'Recherche',
    noResults: 'Aucun résultat',
    noResultsInGroup: 'Aucun résultat dans « {group} »',
    historyTitle: 'Recherches récentes',
    clearHistory: 'Effacer l’historique',
    clearInput: 'Effacer la recherche',
    scopeAll: 'Tout',
    scopeLabel: 'Restreindre la recherche',
    groups: {
      shape: 'Zones',
      draw: 'Dessins',
      symbol: 'Symboles',
      place: 'Lieux',
    },
  },
  toolbar: {
    navigate: 'Naviguer',
    undo: 'Annuler',
    redo: 'Rétablir',
    clearAll: 'Tout effacer',
    clearAllDescription: 'Effacer tout ce que la gomme peut effacer',
  },
  tools: {
    select: 'Sélectionner',
    line: 'Ligne',
    polygon: 'Polygone',
    rect: 'Rectangle',
    circle: 'Cercle',
    freehand: 'Crayon',
    arrow: 'Flèche',
    measure: 'Mesurer',
    erase: 'Effacer',
    symbol: 'Symboles',
  },
  selectModes: {
    rect: {
      label: 'Rectangle',
      description: 'Sélection par rectangle',
    },
    poly: {
      label: 'Polygone',
      description: 'Sélection par polygone',
    },
    lasso: {
      label: 'Lasso',
      description: 'Sélection au lasso',
    },
  },
  eraseModes: {
    point: {
      label: 'Gomme',
      description: 'Effacer un élément au clic',
    },
    select: {
      label: 'Gomme sélection',
      description: 'Effacer tout ce que la sélection touche',
    },
  },
  buildingPick: {
    label: 'Bâtiment',
    description: 'Sélectionner un bâtiment (volume 3D interne)',
  },
  measureTools: {
    measure: {
      label: 'Mesurer',
      description: 'Mesurer une distance',
    },
  },
  graticule: {
    remarkable: {
      equator: 'Équateur',
      tropicCancer: 'Tropique du Cancer',
      tropicCapricorn: 'Tropique du Capricorne',
      arcticCircle: 'Cercle arctique',
      antarcticCircle: 'Cercle antarctique',
      primeMeridian: "Méridien d'origine",
      antimeridian: '180ᵉ méridien',
    },
    format: {
      deg: '{d}°{hemi}',
      dm: "{d}°{m}'{hemi}",
      dms: '{d}°{m}\'{s}"{hemi}',
    },
    hemisphere: {
      north: 'N',
      south: 'S',
      east: 'E',
      west: 'W',
    },
  },
  style: {
    fill: 'Couleur de fond',
    stroke: 'Couleur de bordure',
    swap: 'Échanger fond et bordure',
    color: 'Couleur {color}',
    customColor: 'Couleur personnalisée',
    border: 'Bordure',
    noBorder: 'Pas de bordure',
    borderWidth: 'Bordure {width} px',
    strokeStyle: 'Trait',
    solid: 'Trait plein',
    dashed: 'Tirets',
    dotted: 'Pointillés',
    strokeOpacity: 'Op. trait',
    fillOpacity: 'Fond',
    opacityPreset: 'Fond {percent} %',
    corners: 'Angles',
    cornerRadius: 'Angles arrondis {radius} %',
    selectionCount: '{count} forme',
    selectionCountPlural: '{count} formes',
    expand: 'Modifier le style',
  },
  selection: {
    title: 'Sélection',
    shapesGroup: 'Formes',
    group: '{group} · {type}',
    deselectGroup: 'Désélectionner {label}',
    clearAll: 'Tout désélectionner',
    movePanel: 'Déplacer le panneau',
    expandGroup: 'Déplier / replier {label}',
    shapeItem: '{type} {n}',
    delete: 'Supprimer',
    pathsGroup: 'Tracés',
    pathItem: 'Tracé {n}',
  },
  clusters: {
    label: 'Groupe de {count} marqueurs',
    labelSingular: 'Groupe de {count} marqueur',
  },
  markerList: {
    target: 'Cibler',
    actions: 'Actions pour {label}',
    remove: 'Retirer {label}',
  },
  lens: {
    tool: 'Loupe',
    title: '{count} marqueurs',
    titleSingular: '{count} marqueur',
    empty: 'Aucun marqueur dans la zone',
    remove: 'Retirer la loupe',
    movePanel: 'Déplacer le panneau',
    snapBack: 'Rattacher le panneau à la zone',
    hidden: 'Masqué au zoom actuel',
  },
  settings: {
    title: 'Réglages des outils',
    resetAll: 'Tout réinitialiser',
    resetTool: 'Réinitialiser cet outil',
    shortcutsTitle: 'Raccourcis clavier',
    preferences: {
      title: 'Préférences',
      reset: 'Réinitialiser les préférences',
      quality: {
        title: 'Qualité 3D',
        auto: 'Auto',
        high: 'Élevé',
        medium: 'Moyen',
        low: 'Léger',
      },
      controls: {
        title: 'Contrôles',
        move: 'Déplacement',
        view: 'Vue',
        speed: 'Vitesse',
        slow: 'Lent',
        normal: 'Normal',
        fast: 'Rapide',
        damping: 'Glissement de la carte',
        rebind: 'Changer la touche : {action}',
        conflict: 'Touche déjà utilisée ({action})',
        conflictOther: 'Touche déjà utilisée par une autre commande',
        resetKeys: 'Réinitialiser les touches',
      },
      actions: {
        forward: 'Avancer',
        backward: 'Reculer',
        left: 'Gauche',
        right: 'Droite',
        boost: 'Accélérer (piéton)',
        north: 'Nord',
        tilt: 'Inclinaison',
        globe: 'Globe',
        zoomIn: 'Zoom avant',
        zoomOut: 'Zoom arrière',
        fullscreen: 'Plein écran',
      },
    },
    capture: {
      title: 'Prendre une photo',
      format: 'Format',
      quality: 'Qualité',
      scale: 'Netteté',
      transparent: 'Fond transparent',
      download: 'Télécharger',
      mail: 'Envoyer par mail',
      share: 'Partager',
      filename: 'carte',
    },
  },
  actions: {
    panMap: 'Déplacer la carte',
    navigate: 'Se déplacer (caméra)',
    boost: 'Accélérer',
    zoom: 'Zoom avant / arrière',
    basemap: 'Vue 3D / plan',
    layers: 'Couches',
    rotateCamera: 'Tourner la caméra',
    rotateShape: 'Tourner la forme',
    undoRedo: 'Annuler / Rétablir',
    selectAll: 'Tout sélectionner',
    duplicate: 'Dupliquer',
    delete: 'Supprimer',
    moveSelection: 'Déplacer la sélection',
    closePolygon: 'Fermer le polygone',
    cancel: 'Annuler / quitter',
    addToSelection: 'Ajouter à la sélection',
    markersOnly: 'Marqueurs seuls (tracé)',
  },
  glyphs: {
    submenu: '›',
    check: '✓',
    none: '∅',
    separator: '·',
  },
  modKey: {
    mac: '⌘',
    other: 'Ctrl+',
  },
  keys: {
    escape: 'Échap',
    space: 'Espace',
    spaceShift: 'Espace+Maj',
    shiftDrag: 'Maj + glisser',
    enter: 'Entrée',
    arrows: 'Flèches',
    backspace: '⌫',
    shiftClick: 'Maj + clic',
    altOrCmd: 'Alt / ⌘',
    shift: '⇧',
    shiftKey: 'Maj',
  },
  format: {
    shortcut: '{label} ({key})',
  },
  measure: {
    major: '{value} km',
    minor: '{value} m',
    majorThreshold: 1000,
    majorFactor: 1000,
    minorFactor: 1,
    majorDecimals: 2,
    minorDecimals: 0,
    numberLocale: 'auto',
  },
  duration: {
    minorThreshold: 60,
    majorThreshold: 60,
    seconds: '{value} s',
    minutes: '{value} min',
    hours: '{h} h',
    hoursMinutes: '{h} h {m}',
  },
  stats: {
    title: 'Infos',
    sections: {
      camera: 'Caméra',
      content: 'Contenu affiché',
      render: 'Rendu',
      tiles: 'Tuiles et mémoire',
    },
    markersVisible: 'markers affichés',
    markersTotal: 'markers au total',
    clusters: 'pastilles de regroupement',
    shapes: 'formes',
    paths: 'tracés',
    links: 'liens',
    drawings: 'dessins',
    fps: 'images par seconde',
    paintedRatio: 'frames peintes',
    drawCalls: 'appels de rendu',
    triangles: 'triangles',
    textures: 'textures',
    geometries: 'géométries',
    resolutionScale: 'échelle de résolution',
    tilesCached: 'tuiles en cache',
    tilesInflight: 'tuiles en chargement',
    tileBytes: 'mémoire des tuiles',
    workers: 'workers d’extrusion',
    percentFormat: '{value} %',
    byteUnits: ['o', 'Ko', 'Mo', 'Go'],
  },
  readout: {
    title: 'Position de la caméra',
    altitude: 'alt',
    latitude: 'lat',
    longitude: 'lng',
    heading: 'cap',
    tilt: 'incl',
    zoom: 'zoom',
    degreeFormat: '{value}°',
    degreeDecimals: 0,
    coordDecimals: 5,
    zoomDecimals: 1,
    numberLocale: 'en-US',
  },
  relations: {
    menuRoot: 'Distance autour',
    pending: '…',
    unavailable: 'Temps indisponible',
    linkLabel: '{distance} · {duration}',
    fastestGroup: 'Les plus rapides',
    fastest: 'Les {count} plus rapides',
    radiusGroup: 'Dans un rayon',
    radius: 'Dans {radius}',
    targetCount: '{count}',
    tooWide: '{count} !',
    noTargets: 'aucun',
    clusterAggregate: '{count} éléments',
    statusRelation: '{source} → {targets}',
    clear: 'Supprimer',
    removeRoute: 'Fermer l’itinéraire',
    modes: {
      DRIVE: 'En voiture',
      WALK: 'À pied',
      BICYCLE: 'À vélo',
      TWO_WHEELER: 'En deux-roues',
      TRANSIT: 'En transports',
    },
  },
  pinned: {
    add: 'Ajouter un marqueur',
    remove: 'Supprimer',
    collapse: 'Réduire',
    expand: 'Développer',
    title: 'Favoris',
  },
  plural: (count) => (count > 1 ? 'other' : 'one'),
  errors: {
    outsideMap: 'Ce composant doit être utilisé à l’intérieur de <Map>',
    drawingRequired: 'useDrawing nécessite le dessin : il est retiré par <Map draw={false}>',
    lensRequired: 'useLens nécessite la loupe : elle est retirée par <Map toolbar={{ lens: false }}>',
  },
}
```
<!-- labels:full:end -->
