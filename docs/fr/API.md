# Référence de l’API

**Français** · [English](../en/API.md) · [↑ Index](README.md)

Tout ce que le paquet exporte, avec sa déclaration TypeScript exacte. Cette page est **générée** depuis le
code (`pnpm api:doc`) : elle ne peut pas décrire une API qui n’existe plus.

Pour apprendre, commence par les [guides](README.md). Pour les valeurs par défaut, voir
[CONFIG.md](CONFIG.md), [THEME.md](THEME.md), [LABELS.md](LABELS.md) et [PROPS.md](PROPS.md).

## Point d’entrée `@pasquelin/map3d` — 535 exports

### Composants (38)

| Nom | Guide | Source |
|---|---|---|
| `CameraReadout` | [CAMERA.md](CAMERA.md) | [src/react/components/CameraReadout.tsx](https://github.com/pasquelin/map3D/blob/main/src/react/components/CameraReadout.tsx) |
| `CatalogControl` | [PROPS.md](PROPS.md) | [src/react/components/CatalogControl.tsx](https://github.com/pasquelin/map3D/blob/main/src/react/components/CatalogControl.tsx) |
| `ClusterSurface` | [ENGINE.md](ENGINE.md) | [src/react/components/ClusterSurface.tsx](https://github.com/pasquelin/map3D/blob/main/src/react/components/ClusterSurface.tsx) |
| `Confirm` | [PROPS.md](PROPS.md) | [src/react/components/Confirm.tsx](https://github.com/pasquelin/map3D/blob/main/src/react/components/Confirm.tsx) |
| `ContextMenu` | [PROPS.md](PROPS.md) | [src/react/components/ContextMenu.tsx](https://github.com/pasquelin/map3D/blob/main/src/react/components/ContextMenu.tsx) |
| `DefaultCluster` | [MARKERS.md](MARKERS.md) | [src/react/components/DefaultCluster.tsx](https://github.com/pasquelin/map3D/blob/main/src/react/components/DefaultCluster.tsx) |
| `DefaultMarker` | [MARKERS.md](MARKERS.md) | [src/react/components/DefaultMarker.tsx](https://github.com/pasquelin/map3D/blob/main/src/react/components/DefaultMarker.tsx) |
| `DrawLayer` | [DRAWING.md](DRAWING.md) | [src/react/components/DrawLayer.tsx](https://github.com/pasquelin/map3D/blob/main/src/react/components/DrawLayer.tsx) |
| `DrawSettingsButton` | [PROPS.md](PROPS.md) | [src/react/components/DrawSettingsPanel.tsx](https://github.com/pasquelin/map3D/blob/main/src/react/components/DrawSettingsPanel.tsx) |
| `DrawStylePanel` | [PROPS.md](PROPS.md) | [src/react/components/DrawStylePanel.tsx](https://github.com/pasquelin/map3D/blob/main/src/react/components/DrawStylePanel.tsx) |
| `GraticuleLayer` | [GRATICULE.md](GRATICULE.md) | [src/react/components/GraticuleLayer.tsx](https://github.com/pasquelin/map3D/blob/main/src/react/components/GraticuleLayer.tsx) |
| `LensLayer` | [LENS.md](LENS.md) | [src/react/components/LensLayer.tsx](https://github.com/pasquelin/map3D/blob/main/src/react/components/LensLayer.tsx) |
| `LensPanel` | [LENS.md](LENS.md) | [src/react/components/LensPanel.tsx](https://github.com/pasquelin/map3D/blob/main/src/react/components/LensPanel.tsx) |
| `LensToolButton` | [PROPS.md](PROPS.md) | [src/react/components/LensToolButton.tsx](https://github.com/pasquelin/map3D/blob/main/src/react/components/LensToolButton.tsx) |
| `Map` | [PROPS.md](PROPS.md) | [src/react/Map.tsx](https://github.com/pasquelin/map3D/blob/main/src/react/Map.tsx) |
| `MapControls` | [PROPS.md](PROPS.md) | [src/react/components/MapControls.tsx](https://github.com/pasquelin/map3D/blob/main/src/react/components/MapControls.tsx) |
| `MapProvider` | [PROPS.md](PROPS.md) | [src/react/MapProvider.tsx](https://github.com/pasquelin/map3D/blob/main/src/react/MapProvider.tsx) |
| `MarkerLayer` | [MARKERS.md](MARKERS.md) | [src/react/components/MarkerLayer.tsx](https://github.com/pasquelin/map3D/blob/main/src/react/components/MarkerLayer.tsx) |
| `MarkerList` | [PROPS.md](PROPS.md) | [src/react/components/MarkerList.tsx](https://github.com/pasquelin/map3D/blob/main/src/react/components/MarkerList.tsx) |
| `MeasureToolButton` | [PROPS.md](PROPS.md) | [src/react/components/MeasureToolButton.tsx](https://github.com/pasquelin/map3D/blob/main/src/react/components/MeasureToolButton.tsx) |
| `PathLayer` | [DRAWING.md](DRAWING.md) | [src/react/components/PathLayer.tsx](https://github.com/pasquelin/map3D/blob/main/src/react/components/PathLayer.tsx) |
| `PinnedDock` | [PROPS.md](PROPS.md) | [src/react/components/PinnedDock.tsx](https://github.com/pasquelin/map3D/blob/main/src/react/components/PinnedDock.tsx) |
| `PreferencesPanel` | [PREFERENCES.md](PREFERENCES.md) | [src/react/components/PreferencesPanel.tsx](https://github.com/pasquelin/map3D/blob/main/src/react/components/PreferencesPanel.tsx) |
| `RelationLayer` | [RELATIONS.md](RELATIONS.md) | [src/react/components/RelationLayer.tsx](https://github.com/pasquelin/map3D/blob/main/src/react/components/RelationLayer.tsx) |
| `RelationStatusBar` | [RELATIONS.md](RELATIONS.md) | [src/react/components/RelationStatusBar.tsx](https://github.com/pasquelin/map3D/blob/main/src/react/components/RelationStatusBar.tsx) |
| `RemoveButton` | [ENGINE.md](ENGINE.md) | [src/react/components/RemoveButton.tsx](https://github.com/pasquelin/map3D/blob/main/src/react/components/RemoveButton.tsx) |
| `SearchBox` | [LABELS.md](LABELS.md) | [src/react/components/SearchBox.tsx](https://github.com/pasquelin/map3D/blob/main/src/react/components/SearchBox.tsx) |
| `SelectionBadges` | [DRAWING.md](DRAWING.md) | [src/react/components/SelectionBadges.tsx](https://github.com/pasquelin/map3D/blob/main/src/react/components/SelectionBadges.tsx) |
| `ShapeLayer` | [ZONES.md](ZONES.md) | [src/react/components/ShapeLayer.tsx](https://github.com/pasquelin/map3D/blob/main/src/react/components/ShapeLayer.tsx) |
| `StatsPanel` | [CAMERA.md](CAMERA.md) | [src/react/components/StatsPanel.tsx](https://github.com/pasquelin/map3D/blob/main/src/react/components/StatsPanel.tsx) |
| `Swatch` | [MARKERS.md](MARKERS.md) | [src/react/components/Swatch.tsx](https://github.com/pasquelin/map3D/blob/main/src/react/components/Swatch.tsx) |
| `SymbolMarkers` | [PROPS.md](PROPS.md) | [src/react/components/SymbolMarkers.tsx](https://github.com/pasquelin/map3D/blob/main/src/react/components/SymbolMarkers.tsx) |
| `SymbolPaletteButton` | [PROPS.md](PROPS.md) | [src/react/components/SymbolPaletteButton.tsx](https://github.com/pasquelin/map3D/blob/main/src/react/components/SymbolPaletteButton.tsx) |
| `TagFilterControl` | [PROPS.md](PROPS.md) | [src/react/components/TagFilterControl.tsx](https://github.com/pasquelin/map3D/blob/main/src/react/components/TagFilterControl.tsx) |
| `TemplatesPanel` | [PROPS.md](PROPS.md) | [src/react/components/TemplatesPanel.tsx](https://github.com/pasquelin/map3D/blob/main/src/react/components/TemplatesPanel.tsx) |
| `TemplateThumb` | [PROPS.md](PROPS.md) | [src/react/components/TemplateThumb.tsx](https://github.com/pasquelin/map3D/blob/main/src/react/components/TemplateThumb.tsx) |
| `Toolbar` | [PROPS.md](PROPS.md) | [src/react/components/Toolbar.tsx](https://github.com/pasquelin/map3D/blob/main/src/react/components/Toolbar.tsx) |
| `ToolButton` | [DRAWING.md](DRAWING.md) | [src/react/components/ToolButton.tsx](https://github.com/pasquelin/map3D/blob/main/src/react/components/ToolButton.tsx) |

<details>
<summary>Déclarations</summary>

```ts
function CameraReadout({ corner, fields, refreshMs, className, }: CameraReadoutProps): import("react").JSX.Element;

function CatalogControl({ position, tipId, shortcut, grouped }: CatalogControlProps): import("react").JSX.Element | null;

function ClusterSurface({ enabled, size, ...chrome }: ClusterSurfaceProps): import("react").JSX.Element;

function Confirm({ message, confirmLabel, cancelLabel, danger, onConfirm, onCancel }: ConfirmProps): import("react").ReactPortal;

function ContextMenu({ items, header, onClose, className, style, panelRef, autoFocus }: ContextMenuProps): import("react").JSX.Element;

function DefaultCluster({ cluster, theme, typeIcon, typeLabel, satelliteTip, onSegmentHover, }: DefaultClusterProps): import("react").JSX.Element;

function DefaultMarker({ marker, theme, label }: DefaultMarkerProps): import("react").JSX.Element;

function DrawLayer(props: DrawLayerProps): import("react").JSX.Element;

function DrawSettingsButton({ position, tip, }: {
  position: 'left' | 'right';
  tip: (label: string, shortcut?: string | false) => Record<string, string>;
}): import("react").JSX.Element;

function DrawStylePanel({ position, tip }: DrawStylePanelProps): import("react").JSX.Element;

function GraticuleLayer(): null;

function LensLayer<T = unknown>(props: LensLayerProps<T>): import("react").JSX.Element;

function LensPanel<T = unknown>(props: LensPanelProps<T>): import("react").JSX.Element;

function LensToolButton(): import("react").JSX.Element | null;

function Map<T = unknown, TPin = unknown>(props: MapProps<T, TPin>): import("react").JSX.Element;

function MapControls({ position, components, buttons, shortcuts, tagLabel, templates, target, }: MapControlsProps): import("react").JSX.Element;

function MapProvider({ theme, colorScheme, labels, config, children, }: MapProviderProps): import("react").JSX.Element;

function MarkerLayer<T>(props: MarkerLayerProps<T>): import("react").JSX.Element;

const MarkerList: typeof MarkerListInner;

function MeasureToolButton({ position, tools }: {
  position: 'left' | 'right';
  tools?: MeasureTool[];
}): import("react").JSX.Element;

function PathLayer({ paths, animateHead }: PathLayerProps): null;

function PinnedDock<T = unknown>(props: PinnedDockProps<T>): import("react").JSX.Element | null;

function PreferencesPanel(): import("react").JSX.Element | null;

function RelationLayer({ rules, provider, width: widthProp, defaultColor: defaultColorProp, linkDash: linkDashProp, routeColor: routeColorProp, hoverDarken: hoverDarkenProp, hubRadius: hubRadiusProp, casingWidth: casingWidthProp, casingColor, minOpacity: minOpacityProp, staleMeters: staleMetersProp, refreshIntervalMs: refreshIntervalMsProp, menuPresets, fanMaxLegs, fastestOversample: fastestOversampleProp, children, }: RelationLayerProps): import("react").JSX.Element;

function RelationStatusBar({ nameOf, modes }: RelationStatusBarProps): import("react").JSX.Element;

function RemoveButton({ label, withText, className, onRemove }: RemoveButtonProps): import("react").JSX.Element;

function SearchBox({ onSelect, search, placeholder, flyAltitude: flyAltitudeProp, historyStorageKey: historyStorageKeyProp, historySize: historySizeProp, limitPerGroup: limitPerGroupProp, scope, groupOrder, minQuery: minQueryProp, debounceMs: debounceMsProp, }: SearchBoxProps): import("react").JSX.Element;

function SelectionBadges(props: SelectionBadgesProps): import("react").JSX.Element | null;

function ShapeLayer({ shapes }: ShapeLayerProps): null;

function StatsPanel({ sections, refreshMs }: StatsPanelProps): import("react").JSX.Element;

function Swatch({ avatar, icon, color }: SwatchProps): import("react").JSX.Element;

function SymbolMarkers({ shapes, catalog, renderer, size: sizeProp, ready, cluster, minZoom, onMove, menu, eraseMode, onErase, }: SymbolMarkersProps): import("react").JSX.Element;

function SymbolPaletteButton({ position }: {
  position?: 'left' | 'right';
}): import("react").JSX.Element | null;

function TagFilterControl({ position, tipId, shortcut, tagLabel, grouped }: TagFilterControlProps): import("react").JSX.Element;

function TemplatesPanel({ position, tipId, shortcut, grouped, ...opts }: TemplatesPanelProps): import("react").JSX.Element;

const TemplateThumb: import("react").NamedExoticComponent<TemplateThumbProps>;

function Toolbar({ position, minZoom: minZoomProp, tools, selectModes, eraseModes, measureTools, components, extraTools, }: DrawToolbarProps): import("react").JSX.Element;

function ToolButton({ icon, label, tip, shortcut, active, className, iconSize, children, ...rest }: ToolButtonProps): import("react").JSX.Element;
```

</details>

### Hooks (37)

| Nom | Guide | Source |
|---|---|---|
| `useBuildingEnrichment` | [PLUGINS.md](PLUGINS.md) | [src/react/hooks/useBuildingEnrichment.ts](https://github.com/pasquelin/map3D/blob/main/src/react/hooks/useBuildingEnrichment.ts) |
| `useCamera` | [CAMERA.md](CAMERA.md) | [src/react/hooks/useCamera.ts](https://github.com/pasquelin/map3D/blob/main/src/react/hooks/useCamera.ts) |
| `useCameraCommands` | [HOOKS.md](HOOKS.md) | [src/react/hooks/useCamera.ts](https://github.com/pasquelin/map3D/blob/main/src/react/hooks/useCamera.ts) |
| `useCapture` | [HOOKS.md](HOOKS.md) | [src/react/hooks/useCapture.ts](https://github.com/pasquelin/map3D/blob/main/src/react/hooks/useCapture.ts) |
| `useCatalog` | [CATALOG.md](CATALOG.md) | [src/react/hooks/useCatalog.ts](https://github.com/pasquelin/map3D/blob/main/src/react/hooks/useCatalog.ts) |
| `useCatalogClear` | [HOOKS.md](HOOKS.md) | [src/react/hooks/useCatalog.ts](https://github.com/pasquelin/map3D/blob/main/src/react/hooks/useCatalog.ts) |
| `useCatalogSettings` | [HOOKS.md](HOOKS.md) | [src/react/hooks/useCatalog.ts](https://github.com/pasquelin/map3D/blob/main/src/react/hooks/useCatalog.ts) |
| `useCatalogSource` | [HOOKS.md](HOOKS.md) | [src/react/hooks/useCatalogSources.ts](https://github.com/pasquelin/map3D/blob/main/src/react/hooks/useCatalogSources.ts) |
| `useCatalogSourceCount` | [HOOKS.md](HOOKS.md) | [src/react/hooks/useCatalog.ts](https://github.com/pasquelin/map3D/blob/main/src/react/hooks/useCatalog.ts) |
| `useCatalogSources` | [HOOKS.md](HOOKS.md) | [src/react/hooks/useCatalogSources.ts](https://github.com/pasquelin/map3D/blob/main/src/react/hooks/useCatalogSources.ts) |
| `useCatalogToggle` | [HOOKS.md](HOOKS.md) | [src/react/hooks/useCatalog.ts](https://github.com/pasquelin/map3D/blob/main/src/react/hooks/useCatalog.ts) |
| `useCloseWhenHidden` | [HOOKS.md](HOOKS.md) | [src/react/components/useDismiss.ts](https://github.com/pasquelin/map3D/blob/main/src/react/components/useDismiss.ts) |
| `useConfig` | [DRAWING.md](DRAWING.md) | [src/react/context.ts](https://github.com/pasquelin/map3D/blob/main/src/react/context.ts) |
| `useDraggable` | [ENGINE.md](ENGINE.md) | [src/react/hooks/useDraggable.ts](https://github.com/pasquelin/map3D/blob/main/src/react/hooks/useDraggable.ts) |
| `useDraggablePanel` | [HOOKS.md](HOOKS.md) | [src/react/hooks/useDraggablePanel.ts](https://github.com/pasquelin/map3D/blob/main/src/react/hooks/useDraggablePanel.ts) |
| `useDrawing` | [DRAWING.md](DRAWING.md) | [src/react/hooks/useDrawing.ts](https://github.com/pasquelin/map3D/blob/main/src/react/hooks/useDrawing.ts) |
| `useDrawSettings` | [DRAWING.md](DRAWING.md) | [src/react/hooks/useDrawSettings.ts](https://github.com/pasquelin/map3D/blob/main/src/react/hooks/useDrawSettings.ts) |
| `useDropZone` | [ENGINE.md](ENGINE.md) | [src/react/hooks/useDropZone.ts](https://github.com/pasquelin/map3D/blob/main/src/react/hooks/useDropZone.ts) |
| `useGraticule` | [GRATICULE.md](GRATICULE.md) | [src/react/hooks/useGraticule.ts](https://github.com/pasquelin/map3D/blob/main/src/react/hooks/useGraticule.ts) |
| `useLabels` | [HOOKS.md](HOOKS.md) | [src/react/context.ts](https://github.com/pasquelin/map3D/blob/main/src/react/context.ts) |
| `useLens` | [LABELS.md](LABELS.md) | [src/react/hooks/useLens.ts](https://github.com/pasquelin/map3D/blob/main/src/react/hooks/useLens.ts) |
| `useLiveData` | [HOOKS.md](HOOKS.md) | [src/react/hooks/useLiveData.ts](https://github.com/pasquelin/map3D/blob/main/src/react/hooks/useLiveData.ts) |
| `useMap` | [ENGINE.md](ENGINE.md) | [src/react/context.ts](https://github.com/pasquelin/map3D/blob/main/src/react/context.ts) |
| `useMapDropZone` | [DATA.md](DATA.md) | [src/react/hooks/useMapDropZone.ts](https://github.com/pasquelin/map3D/blob/main/src/react/hooks/useMapDropZone.ts) |
| `useMapEvents` | [CAMERA.md](CAMERA.md) | [src/react/hooks/useMapEvents.ts](https://github.com/pasquelin/map3D/blob/main/src/react/hooks/useMapEvents.ts) |
| `usePedestrian` | [PEDESTRIAN.md](PEDESTRIAN.md) | [src/react/hooks/usePedestrian.ts](https://github.com/pasquelin/map3D/blob/main/src/react/hooks/usePedestrian.ts) |
| `usePlugins` | [PLUGINS.md](PLUGINS.md) | [src/react/hooks/usePlugins.ts](https://github.com/pasquelin/map3D/blob/main/src/react/hooks/usePlugins.ts) |
| `usePreferences` | [HOOKS.md](HOOKS.md) | [src/react/preferences/context.ts](https://github.com/pasquelin/map3D/blob/main/src/react/preferences/context.ts) |
| `useRelations` | [HOOKS.md](HOOKS.md) | [src/react/hooks/useRelations.ts](https://github.com/pasquelin/map3D/blob/main/src/react/hooks/useRelations.ts) |
| `useRepositionable` | [HOOKS.md](HOOKS.md) | [src/react/hooks/useRepositionable.ts](https://github.com/pasquelin/map3D/blob/main/src/react/hooks/useRepositionable.ts) |
| `useTags` | [HOOKS.md](HOOKS.md) | [src/react/hooks/useTags.ts](https://github.com/pasquelin/map3D/blob/main/src/react/hooks/useTags.ts) |
| `useTagSelection` | [HOOKS.md](HOOKS.md) | [src/react/hooks/useTags.ts](https://github.com/pasquelin/map3D/blob/main/src/react/hooks/useTags.ts) |
| `useTemplates` | [TEMPLATES.md](TEMPLATES.md) | [src/react/hooks/useTemplates.ts](https://github.com/pasquelin/map3D/blob/main/src/react/hooks/useTemplates.ts) |
| `useTheme` | [MARKERS.md](MARKERS.md) | [src/react/context.ts](https://github.com/pasquelin/map3D/blob/main/src/react/context.ts) |
| `useToolbar` | [HOOKS.md](HOOKS.md) | [src/react/context.ts](https://github.com/pasquelin/map3D/blob/main/src/react/context.ts) |
| `useViewport` | [DATA.md](DATA.md) | [src/react/hooks/useViewport.ts](https://github.com/pasquelin/map3D/blob/main/src/react/hooks/useViewport.ts) |
| `useZoomGate` | [CONFIG.md](CONFIG.md) | [src/react/hooks/useZoomGate.ts](https://github.com/pasquelin/map3D/blob/main/src/react/hooks/useZoomGate.ts) |

<details>
<summary>Déclarations</summary>

```ts
function useBuildingEnrichment(): BuildingEnrichment;

function useCamera(): UseCameraResult;

function useCameraCommands(): CameraCommands;

function useCapture(): (opts?: CaptureOptions) => Promise<Blob>;

function useCatalog(side?: 'left' | 'right'): CatalogApi;

function useCatalogClear(): () => void;

function useCatalogSettings(): CatalogSettingsApi;

function useCatalogSource(id: string | null): CatalogSource | undefined;

function useCatalogSourceCount(id: string): number;

function useCatalogSources(): readonly CatalogSource[];

function useCatalogToggle(id: string): {
  on: boolean;
  loading: boolean;
  toggle: () => void;
};

function useCloseWhenHidden(hidden: boolean | undefined, close: (open: false) => void): void;

function useConfig(): MapConfig;

function useDraggable<T = unknown>(opts: UseDraggableOptions<T>): {
  onPointerDown: (e: ReactPointerEvent) => void;
  className: string;
};

function useDraggablePanel<E extends HTMLElement = HTMLDivElement>(defaultPos?: {
  x: number;
  y: number;
} | null): DraggablePanel<E>;

function useDrawing(): DrawingApi;

function useDrawSettings(): DrawSettings;

function useDropZone(opts: UseDropZoneOptions): {
  dropProps: {
    'data-m3d-drop': string;
  };
  isOver: boolean;
};

function useGraticule(): GraticuleApi;

function useLabels(): MapLabels;

function useLens(): LensApi;

function useLiveData<T>(source: DataSource<T> | undefined, opts?: UseLiveDataOptions): {
  data: T[];
  loading: boolean;
};

function useMap(): MapEngine;

function useMapDropZone<T = unknown>(opts: UseMapDropZoneOptions<T>): {
  isOver: boolean;
};

function useMapEvents(handlers: MapEventHandlers): void;

function usePedestrian(): PedestrianApi;

function usePlugins(): {
  plugins: readonly PluginView[];
  byId: (id: string) => PluginView | undefined;
};

function usePreferences(): {
  prefs: Preferences;
  hasStored: boolean;
  store: PreferencesStore | null;
};

function useRelations(): RelationApi;

function useRepositionable(opts: UseRepositionableOptions): {
  onPointerDown: (e: ReactPointerEvent) => void;
  className: string;
};

function useTags(): TagFilter;

function useTagSelection(): TagFilter;

function useTemplates(opts?: UseTemplatesOptions): TemplatesView;

function useTheme(): MapTheme;

const useToolbar: () => ToolbarApi;

function useViewport(cb: (viewport: Viewport) => void, opts?: UseViewportOptions): void;

function useZoomGate(thresholds: readonly number[]): (minZoom: number) => boolean;
```

</details>

### Classes (26)

| Nom | Guide | Source |
|---|---|---|
| `AnchorHeightCache` | [ENGINE.md](ENGINE.md) | [src/core/AnchorHeightCache.ts](https://github.com/pasquelin/map3D/blob/main/src/core/AnchorHeightCache.ts) |
| `Camera` | [ENGINE.md](ENGINE.md) | [src/core/Camera.ts](https://github.com/pasquelin/map3D/blob/main/src/core/Camera.ts) |
| `CatalogRegistry` | [CATALOG.md](CATALOG.md) | [src/catalog/registry.ts](https://github.com/pasquelin/map3D/blob/main/src/catalog/registry.ts) |
| `ClusterEngine` | [ENGINE.md](ENGINE.md) | [src/layers/ClusterLayer.ts](https://github.com/pasquelin/map3D/blob/main/src/layers/ClusterLayer.ts) |
| `CounterRegistry` | [ENGINE.md](ENGINE.md) | [src/core/CounterRegistry.ts](https://github.com/pasquelin/map3D/blob/main/src/core/CounterRegistry.ts) |
| `DragRegistry` | [ENGINE.md](ENGINE.md) | [src/core/DragRegistry.ts](https://github.com/pasquelin/map3D/blob/main/src/core/DragRegistry.ts) |
| `DrawSettings` | [HOOKS.md](HOOKS.md) | [src/layers/draw/DrawSettings.ts](https://github.com/pasquelin/map3D/blob/main/src/layers/draw/DrawSettings.ts) |
| `EnuFrame` | [ENGINE.md](ENGINE.md) | [src/core/enu.ts](https://github.com/pasquelin/map3D/blob/main/src/core/enu.ts) |
| `ErasableRegistry` | [ENGINE.md](ENGINE.md) | [src/core/Erasables.ts](https://github.com/pasquelin/map3D/blob/main/src/core/Erasables.ts) |
| `GoogleTileSource` | [TILES.md](TILES.md) | [src/core/googleTiles.ts](https://github.com/pasquelin/map3D/blob/main/src/core/googleTiles.ts) |
| `HttpError` | [ENGINE.md](ENGINE.md) | [src/core/fetchPolicy.ts](https://github.com/pasquelin/map3D/blob/main/src/core/fetchPolicy.ts) |
| `InternalTileSource` | [TILES.md](TILES.md) | [src/core/internalTiles.ts](https://github.com/pasquelin/map3D/blob/main/src/core/internalTiles.ts) |
| `LinkLayer` | [PROPS.md](PROPS.md) | [src/layers/LinkLayer.ts](https://github.com/pasquelin/map3D/blob/main/src/layers/LinkLayer.ts) |
| `MapEngine` | [ENGINE.md](ENGINE.md) | [src/core/MapEngine.ts](https://github.com/pasquelin/map3D/blob/main/src/core/MapEngine.ts) |
| `MarkerRegistry` | [ENGINE.md](ENGINE.md) | [src/core/MarkerQuery.ts](https://github.com/pasquelin/map3D/blob/main/src/core/MarkerQuery.ts) |
| `PersistedVersionedStore` | [ENGINE.md](ENGINE.md) | [src/core/PersistedVersionedStore.ts](https://github.com/pasquelin/map3D/blob/main/src/core/PersistedVersionedStore.ts) |
| `PluginEnrichment` | [ENGINE.md](ENGINE.md) | [src/core/PluginEnrichment.ts](https://github.com/pasquelin/map3D/blob/main/src/core/PluginEnrichment.ts) |
| `PluginRegistry` | [PLUGINS.md](PLUGINS.md) | [src/core/PluginRegistry.ts](https://github.com/pasquelin/map3D/blob/main/src/core/PluginRegistry.ts) |
| `Projection` | [ENGINE.md](ENGINE.md) | [src/core/Projection.ts](https://github.com/pasquelin/map3D/blob/main/src/core/Projection.ts) |
| `RelationEngine` | [ENGINE.md](ENGINE.md) | [src/relations/core/engine.ts](https://github.com/pasquelin/map3D/blob/main/src/relations/core/engine.ts) |
| `RouteCache` | [RELATIONS.md](RELATIONS.md) | [src/relations/core/cache.ts](https://github.com/pasquelin/map3D/blob/main/src/relations/core/cache.ts) |
| `SearchRegistry` | [ENGINE.md](ENGINE.md) | [src/search/registry.ts](https://github.com/pasquelin/map3D/blob/main/src/search/registry.ts) |
| `SelectableRegistry` | [ENGINE.md](ENGINE.md) | [src/core/Selectables.ts](https://github.com/pasquelin/map3D/blob/main/src/core/Selectables.ts) |
| `TagFilter` | [ENGINE.md](ENGINE.md) | [src/core/TagFilter.ts](https://github.com/pasquelin/map3D/blob/main/src/core/TagFilter.ts) |
| `TemplateRegistry` | [TEMPLATES.md](TEMPLATES.md) | [src/core/templates/TemplateRegistry.ts](https://github.com/pasquelin/map3D/blob/main/src/core/templates/TemplateRegistry.ts) |
| `ViewportController` | [CATALOG.md](CATALOG.md) | [src/data/ViewportController.ts](https://github.com/pasquelin/map3D/blob/main/src/data/ViewportController.ts) |

<details>
<summary>Déclarations</summary>

```ts
class AnchorHeightCache {
  constructor(projection: Projection, retryFrames?: number);
  beginPass(): void;
  endPass(): void;
  height(id: string | number, position: LatLng): number;
  isFallback(id: string | number): boolean;
  forget(id: string | number): void;
  clear(): void;
  get size(): number;
}

class Camera {
  flyDuration: number;
  flyEasing: (t: number) => number;
  panDuration: number;
  zoomDuration: number;
  maxAltitude: number;
  maxTilt: number;
  constructor(camera: THREE.PerspectiveCamera, projection: Projection);
  setConfig(config: MapConfig): void;
  isControlling(): boolean;
  isFlying(tag?: string): boolean;
  getState(): CameraState;
  getPose(): CameraState;
  clampAltitude(p: LatLng, altitude: number): number;
  jumpTo(p: LatLng, altitude: number): void;
  jumpToPose(pose: CameraState): void;
  flyToPose(pose: CameraState, opts?: FlyOptions): void;
  transitionBetween(fromPos: THREE.Vector3, fromQuat: THREE.Quaternion, toPos: THREE.Vector3, toQuat: THREE.Quaternion, durationSecs: number, tag?: string): void;
  flyTo(dest: Partial<LatLng> & {
    altitude?: number;
  }, opts?: FlyOptions): void;
  retargetFlyAltitude(altitude: number, tag?: string): void;
  cancelFly(): void;
  fitBounds(bounds: Bounds, opts?: FitBoundsOptions): void;
  setCenter(p: LatLng): void;
  panTo(p: LatLng, opts?: FlyOptions): void;
  setZoom(zoom: number, opts?: {
    duration?: number;
  }): void;
  getZoom(): number;
  follow(getPos: () => LatLng | null): () => void;
  update(dt: number): boolean;
}

class CatalogRegistry extends ChangeNotifier {
  register(source: CatalogSource): () => void;
  sources(): readonly CatalogSource[];
  byId(id: string): CatalogSource | undefined;
  snapshot(): object;
}

class ClusterEngine {
  constructor(options: ClusterOptions);
  load(markers: Iterable<MarkerData>, idOf?: (m: MarkerData) => string | number): void;
  expansionZoom(clusterId: number): number;
  levelAt(zoom: number): number;
  leafMarkerIds(clusterId: number): (string | number)[];
  getClusters(bounds: Bounds, zoom: number): ClusterEntry[];
}

class CounterRegistry extends ProviderRegistry<StatCounter> {
  collect(out: ViewStats, bounds: Bounds): ViewStats;
}

class DragRegistry {
  get active(): DragState | null;
  registerZone(id: string, zone: DropZone): () => void;
  acceptsAny(payload: DragPayload): boolean;
  onZonesChange(cb: () => void): () => void;
  onChange(cb: () => void): () => void;
  onEnd(cb: (end: DragEnd) => void): () => void;
  begin(payload: DragPayload, ghost: unknown, x: number, y: number, ghostClassName?: string): void;
  move(x: number, y: number, zoneId: string | null): void;
  end(): void;
  cancel(): void;
}

class DrawSettings {
  version: number;
  constructor(base: ToolSettings, storage: Storage | null, storageKey?: string);
  setBase(base: ToolSettings): void;
  get(tool: DrawTool): ToolSettings;
  set(tool: DrawTool, patch: Partial<ToolSettings>): void;
  reset(tool?: DrawTool): void;
  isCustomized(tool: DrawTool): boolean;
  onChange(cb: () => void): () => void;
}

class EnuFrame {
  readonly origin: THREE.Vector3;
  readonly east: THREE.Vector3;
  readonly north: THREE.Vector3;
  readonly up: THREE.Vector3;
  constructor(projection: Projection, anchor: LatLng, height?: number);
  local(p: LatLng): Pt;
  toLatLng(p: Pt): LatLng;
  basis(out?: THREE.Matrix4): THREE.Matrix4;
  group(): THREE.Group;
}

class ErasableRegistry extends ProviderRegistry<ErasableProvider> {
  all(): ErasableItem[];
  hasAny(targets: Readonly<Record<HostLayerKind, boolean>>): boolean;
}

class GoogleTileSource {
  readonly supportsTraffic = true;
  constructor(apiKey: string, cfg?: TilesConfig);
  setConfig(cfg: TilesConfig): void;
  ensureSession(traffic: boolean): Promise<void>;
  tileUrl(z: number, x: number, y: number): string;
}

class HttpError extends Error {
  readonly status: number;
  constructor(status: number, message: string);
}

class InternalTileSource {
  readonly supportsTraffic = false;
  constructor(cfg?: TilesConfig, origin?: string);
  setConfig(cfg: TilesConfig, origin?: string): void;
  ensureSession(): Promise<void>;
  tileUrl(z: number, x: number, y: number): string;
}

class LinkLayer extends DrapedLayer<LinkVisual, LinkDrape> {
  constructor(scene: THREE.Object3D, projection: Projection, overlay: HTMLElement, defaults: LinkLayerDefaults, onSlotMount?: ((id: string, el: HTMLElement) => void) | undefined, onSlotUnmount?: ((id: string) => void) | undefined, slotHost?: HTMLElement | undefined);
  setLinks(next: readonly LinkVisual[]): void;
  hitTest(screenX: number, screenY: number, tolPx: number): string | null;
  hitTestHub(screenX: number, screenY: number): string | null;
  setDefaults(d: Partial<LinkLayerDefaults>): void;
  project(ctx: FrameContext): void;
}

class MapEngine {
  readonly scene: THREE.Scene;
  readonly threeCamera: THREE.PerspectiveCamera;
  readonly camera: Camera;
  readonly projection: Projection;
  readonly tags: TagFilter;
  readonly plugins: PluginRegistry;
  readonly templates: TemplateRegistry;
  readonly enrichment: PluginEnrichment;
  readonly selectables: SelectableRegistry;
  readonly erasables: ErasableRegistry;
  readonly markers: MarkerRegistry;
  readonly clusters: ClusterRegistry;
  readonly counters: CounterRegistry;
  readonly search: SearchRegistry;
  readonly catalog: CatalogRegistry;
  readonly catalogState: CatalogStore;
  readonly drag: DragRegistry;
  readonly renderer: THREE.WebGLRenderer;
  readonly labelRenderer: CSS2DRenderer;
  readonly tiles: TilesRenderer;
  readonly controls: GlobeControls;
  readonly overlayAnchor: THREE.Group<THREE.Object3DEventMap>;
  readonly annotations: THREE.Group<THREE.Object3DEventMap>;
  inputInterceptor: PointerInterceptor | null;
  readonly googleMapsApiKey?: string;
  config: MapConfig;
  topDownDuration: number;
  globeDuration: number;
  constructor(opts: MapEngineOptions);
  start(): void;
  stop(): void;
  setSize(width: number, height: number): void;
  addLayer(layer: Layer): void;
  removeLayer(layer: Layer): void;
  on<E extends keyof MapEvents>(event: E, cb: Listener<E>): () => void;
  setDrawing(active: boolean): void;
  setConfig(config: MapConfig): void;
  setInteractive(mode: InteractiveMode): void;
  get interactive(): InteractiveMode;
  setDrawingSuspended(suspended: boolean): void;
  flyToTopDown(): void;
  flyToGlobe(): void;
  toggleFullscreen(): void;
  tiltBy(step: number): void;
  getBasemap(): BasemapState;
  get supportsBasemap2d(): boolean;
  setMapMode(mode: MapMode): void;
  getPedestrian(): PedestrianState;
  getPedestrianPose(): PedestrianPose | null;
  enterPedestrianPlacement(): void;
  canPlacePedestrian(clientX: number, clientY: number): boolean;
  enterPedestrian(p: LatLng, look?: LookAngles): boolean;
  exitPedestrian(): void;
  setPedestrianImmersion(level: ImmersionLevel): void;
  addPedestrianLook(dxPx: number, dyPx: number): void;
  get introActive(): boolean;
  get ready(): boolean;
  readonly cancelIntro: () => void;
  setTrafficVisible(visible: boolean): void;
  get terrainHeight(): number;
  getView(): MapView;
  setKeyNavEnabled(enabled: boolean, owner?: string): void;
  readonly invalidate: () => void;
  stats(): MapStats;
  viewStats(out?: ViewStats): ViewStats;
  capture(opts?: CaptureOptions): Promise<Blob>;
  setDragMode(mode: DragMode): void;
  getDragMode(): DragMode;
  get buildingPicker(): {
    setHighlight(ref: BuildingRef | null, kind: BuildingHighlight): void;
  };
  setBuildingPickMode(on: boolean): void;
  getBuildingPickMode(): boolean;
  setGraticuleVisible(on: boolean): void;
  getGraticuleVisible(): boolean;
  setGraticuleMounted(mounted: boolean): void;
  pickLatLngAtClient(clientX: number, clientY: number, fallbackToEllipsoid?: boolean): LatLng | null;
  dispose(): void;
}

class MarkerRegistry extends ProviderRegistry<MarkerProvider> {
  markersInBounds(bounds: Bounds): MarkerData[];
  get snapshot(): MarkerSnapshot;
  markerById(id: string | number): MarkerData | null;
  visualNodeOf(id: string | number): VisualNode | null;
  hiddenByZoom(id: string | number): boolean;
}

abstract class PersistedVersionedStore {
  version: number;
  constructor(storageKey: string | null, persistDebounceMs: number);
  on: (listener: () => void) => (() => void);
  dispose(): void;
}

class PluginEnrichment {
  version: number;
  constructor(engine: MapEngine, plugins: PluginRegistry, policy: FetchPolicy);
  get(pluginId: string): EnrichmentState;
  merged(): EnrichmentState;
  on: (listener: () => void) => (() => void);
  dispose(): void;
}

class PluginRegistry extends PersistedVersionedStore {
  constructor(storageKey?: string | null, persistDebounceMs?: number);
  register(plugin: AnyPlugin, initial?: Partial<PluginState>): void;
  unregister(id: string): void;
  list(): readonly PluginEntry[];
  get(id: string): PluginEntry | undefined;
  isEnabled(id: string): boolean;
  setEnabled(id: string, on: boolean): void;
  getConfig<C>(id: string): C;
  setConfig(id: string, patch: Record<string, unknown>): void;
  resetConfig(id: string): void;
  requestRefresh(id: string): void;
  refreshTick(id: string): number;
}

class Projection {
  setConfig(config: MapConfig): void;
  surfaceFallbackHeight: number;
  heightEpoch: number;
  setFlatHeight(h: number | null): void;
  setGroundPlane(h: number | null): void;
  resolveAnchorHeight(p: LatLng): number | null;
  setContext(ellipsoid: Ellipsoid, group: THREE.Object3D): void;
  setRaycastRoot(root: THREE.Object3D | null): void;
  isReady(): boolean;
  setViewportSize(width: number, height: number): void;
  get viewportSize(): {
    width: number;
    height: number;
  };
  groupEpoch(): number;
  latLngToWorld(p: LatLng, out?: THREE.Vector3, height?: number): THREE.Vector3;
  worldNormal(p: LatLng, out?: THREE.Vector3): THREE.Vector3;
  worldToLatLng(v: THREE.Vector3): LatLng;
  sampleSurfaceHeight(p: LatLng, maxDropMeters?: number): number | null;
  pickHeight(clientX: number, clientY: number, camera: THREE.Camera): number | null;
  pickLatLngHeight(clientX: number, clientY: number, camera: THREE.Camera): {
    latLng: LatLng;
    height: number | null;
  } | null;
  heightAtWorld(world: THREE.Vector3): number | null;
  castRay(origin: THREE.Vector3, direction: THREE.Vector3, farMeters: number, out: THREE.Vector3): number | null;
  sampleGroundHeight(p: LatLng, radiusMeters?: number): number | null;
  sampleGroundHeightCached(p: LatLng): number | null;
  metersPerPixel(p: LatLng, camera: THREE.Camera, viewportHeight: number, height?: number): number;
  worldToScreen(v: THREE.Vector3, camera: THREE.Camera, out?: ScreenPoint): ScreenPoint;
  isBehindCamera(worldPos: THREE.Vector3, camPos: THREE.Vector3): boolean;
  setViewDirection(camera: THREE.Camera): void;
  isAboveHorizon(worldPos: THREE.Vector3, cameraPos: THREE.Vector3): boolean;
  groundDistance(a: LatLng, b: LatLng): number;
  getENUAxes(p: LatLng, origin: THREE.Vector3, east: THREE.Vector3, north: THREE.Vector3, up: THREE.Vector3, height?: number): void;
  enuBasis(origin: THREE.Vector3, east: THREE.Vector3, north: THREE.Vector3, up: THREE.Vector3, out?: THREE.Matrix4): THREE.Matrix4;
  enuBasisFor(anchor: LatLng, out: THREE.Matrix4, height?: number): THREE.Matrix4;
  pickLatLng(clientX: number, clientY: number, camera: THREE.Camera): LatLng | null;
  pickEllipsoidLatLng(clientX: number, clientY: number, camera: THREE.Camera): LatLng | null;
}

class RelationEngine {
  fastestOversample?: number;
  constructor(provider: RoutingProvider, cache?: RouteCache);
  get version(): number;
  get snapshots(): RelationSnapshot[];
  snapshotFor(sourceId: string): RelationSnapshot | null;
  sourceOf(linkId: string): string | null;
  subscribe: (cb: () => void) => (() => void);
  open(source: MapPoint, rule: RelationRule, candidates: readonly MapPoint[]): Promise<void>;
  syncPositions(resolve: (id: string) => MapPoint | null, staleMeters?: number): SyncResult;
  setMode(sourceId: string, mode: TravelMode, candidates: readonly MapPoint[]): void;
  trace(id: string, force?: boolean): Promise<void>;
  untrace(linkIdOrSourceId?: string): void;
  clear(sourceId?: string): void;
}

class RouteCache {
  constructor(cfg?: RoutingCacheConfig, now?: () => number);
  key(fromId: string, to: MapPoint, mode: TravelMode): string;
  get<T>(key: string): T | null;
  set<T>(key: string, value: T): void;
  clear(): void;
}

class SearchRegistry extends ProviderRegistry<SearchProvider> {
  report(source: string, groups: SearchGroup[]): void;
  unreport(source: string): void;
  groups(): SearchGroup[];
  query(needle: string, opts: SearchQueryOptions): SearchQueryResult;
}

class SelectableRegistry extends ProviderRegistry<SelectableProvider> {
  consumer: SelectableConsumer | null;
  items(policy?: SelectablePolicy): SelectableScreenItem[];
  hitTest(x: number, y: number, tolPx: number, policy?: SelectablePolicy): string | number | null;
  apply(ids: ReadonlySet<string | number>): void;
  info(id: string | number): SelectableInfo | null;
  boundsOf(id: string | number): Bounds | null;
  selectedContours(): SelectableGeometry[];
  hasSelectedContours(): boolean;
  has(id: string | number): boolean;
}

class TagFilter {
  selectionVersion: number;
  registryVersion: number;
  constructor(storageKey?: string | null);
  get selected(): ReadonlySet<string>;
  get isActive(): boolean;
  isVisible(tags?: readonly string[]): boolean;
  toggle(tag: string): void;
  setSelection(tags: Iterable<string>): void;
  add(tags: Iterable<string>): void;
  clear(): void;
  all(): TagEntry[];
  report(source: string, counts: ReadonlyMap<string, number>): void;
  unreport(source: string): void;
  onSelection: (cb: () => void) => (() => void);
  onRegistry: (cb: () => void) => (() => void);
}

class TemplateRegistry extends PersistedVersionedStore {
  onSave?: (template: Template) => void;
  onRemove?: (id: string) => void;
  onApply?: (id: string, mode: ApplyMode) => void;
  drawPort: TemplateDrawPort | null;
  constructor(storageKey?: string | null, persistDebounceMs?: number);
  list(): readonly Template[];
  get(id: string): Template | undefined;
  save(template: Template, opts?: TemplateMutateOptions): void;
  rename(id: string, name: string, opts?: TemplateMutateOptions): void;
  remove(id: string, opts?: TemplateMutateOptions): void;
  setAll(templates: readonly Template[], opts?: TemplateMutateOptions): void;
  notifyApply(id: string, mode: ApplyMode): void;
}

class ViewportController<T> {
  constructor(options: ViewportControllerOptions, onData: (data: T[]) => void, onLoadingChange?: ((loading: boolean) => void) | undefined);
  setSource(source: DataSource<T> | null): void;
  push(viewport: Viewport): void;
  dispose(): void;
}
```

</details>

### Fonctions (93)

| Nom | Guide | Source |
|---|---|---|
| `altitudeForBounds` | [CAMERA.md](CAMERA.md) | [src/core/bounds.ts](https://github.com/pasquelin/map3D/blob/main/src/core/bounds.ts) |
| `altitudeForZoom` | [CAMERA.md](CAMERA.md) | [src/core/math.ts](https://github.com/pasquelin/map3D/blob/main/src/core/math.ts) |
| `applyAffiliation` | [SYMBOLS.md](SYMBOLS.md) | [src/symbols/providers/milSymCatalog.ts](https://github.com/pasquelin/map3D/blob/main/src/symbols/providers/milSymCatalog.ts) |
| `applyView` | [TEMPLATES.md](TEMPLATES.md) | [src/core/templates/view.ts](https://github.com/pasquelin/map3D/blob/main/src/core/templates/view.ts) |
| `bearingDeg` | [RELATIONS.md](RELATIONS.md) | [src/relations/core/geo.ts](https://github.com/pasquelin/map3D/blob/main/src/relations/core/geo.ts) |
| `boundsAround` | [RELATIONS.md](RELATIONS.md) | [src/relations/core/geo.ts](https://github.com/pasquelin/map3D/blob/main/src/relations/core/geo.ts) |
| `boundsContains` | [ENGINE.md](ENGINE.md) | [src/core/MarkerQuery.ts](https://github.com/pasquelin/map3D/blob/main/src/core/MarkerQuery.ts) |
| `boundsOfCircle` | [CAMERA.md](CAMERA.md) | [src/core/bounds.ts](https://github.com/pasquelin/map3D/blob/main/src/core/bounds.ts) |
| `boundsOfLatLngs` | [CAMERA.md](CAMERA.md) | [src/core/bounds.ts](https://github.com/pasquelin/map3D/blob/main/src/core/bounds.ts) |
| `boundsOfMarkers` | [CAMERA.md](CAMERA.md) | [src/data/types.ts](https://github.com/pasquelin/map3D/blob/main/src/data/types.ts) |
| `boundsOfShape` | [ZONES.md](ZONES.md) | [src/layers/ShapeLayer.ts](https://github.com/pasquelin/map3D/blob/main/src/layers/ShapeLayer.ts) |
| `boundsOfShapes` | [ZONES.md](ZONES.md) | [src/layers/ShapeLayer.ts](https://github.com/pasquelin/map3D/blob/main/src/layers/ShapeLayer.ts) |
| `buildRelationMenu` | [RELATIONS.md](RELATIONS.md) | [src/relations/relationMenu.ts](https://github.com/pasquelin/map3D/blob/main/src/relations/relationMenu.ts) |
| `canEnterMode` | [TILES.md](TILES.md) | [src/core/basemap.ts](https://github.com/pasquelin/map3D/blob/main/src/core/basemap.ts) |
| `captureView` | [PEDESTRIAN.md](PEDESTRIAN.md) | [src/core/templates/view.ts](https://github.com/pasquelin/map3D/blob/main/src/core/templates/view.ts) |
| `catalogKey` | [CATALOG.md](CATALOG.md) | [src/catalog/selection.ts](https://github.com/pasquelin/map3D/blob/main/src/catalog/selection.ts) |
| `categoryOf` | [TEMPLATES.md](TEMPLATES.md) | [src/core/templates/collect.ts](https://github.com/pasquelin/map3D/blob/main/src/core/templates/collect.ts) |
| `centerOfBounds` | [CAMERA.md](CAMERA.md) | [src/core/bounds.ts](https://github.com/pasquelin/map3D/blob/main/src/core/bounds.ts) |
| `circleRing` | [ZONES.md](ZONES.md) | [src/core/geodesy.ts](https://github.com/pasquelin/map3D/blob/main/src/core/geodesy.ts) |
| `configToVars` | [ENGINE.md](ENGINE.md) | [src/style/configToVars.ts](https://github.com/pasquelin/map3D/blob/main/src/style/configToVars.ts) |
| `countTags` | [DATA.md](DATA.md) | [src/core/TagFilter.ts](https://github.com/pasquelin/map3D/blob/main/src/core/TagFilter.ts) |
| `createGooglePlacesSearch` | [SEARCH.md](SEARCH.md) | [src/search/googlePlaces.ts](https://github.com/pasquelin/map3D/blob/main/src/search/googlePlaces.ts) |
| `createGoogleRoutesProvider` | [RELATIONS.md](RELATIONS.md) | [src/relations/providers/GoogleRoutesProvider.ts](https://github.com/pasquelin/map3D/blob/main/src/relations/providers/GoogleRoutesProvider.ts) |
| `createHttpTemplateProvider` | [TEMPLATES.md](TEMPLATES.md) | [src/core/templates/TemplateProvider.ts](https://github.com/pasquelin/map3D/blob/main/src/core/templates/TemplateProvider.ts) |
| `createMilSymRenderer` | [SYMBOLS.md](SYMBOLS.md) | [src/symbols/providers/milSymRenderer.ts](https://github.com/pasquelin/map3D/blob/main/src/symbols/providers/milSymRenderer.ts) |
| `createTileSource` | [TILES.md](TILES.md) | [src/core/tileSource.ts](https://github.com/pasquelin/map3D/blob/main/src/core/tileSource.ts) |
| `createTitleCache` | [SEARCH.md](SEARCH.md) | [src/search/match.ts](https://github.com/pasquelin/map3D/blob/main/src/search/match.ts) |
| `decodePolyline` | [RELATIONS.md](RELATIONS.md) | [src/relations/core/polyline.ts](https://github.com/pasquelin/map3D/blob/main/src/relations/core/polyline.ts) |
| `definePlugin` | [PLUGINS.md](PLUGINS.md) | [src/plugins/definePlugin.ts](https://github.com/pasquelin/map3D/blob/main/src/plugins/definePlugin.ts) |
| `deriveBasemapCapabilities` | [TILES.md](TILES.md) | [src/core/basemap.ts](https://github.com/pasquelin/map3D/blob/main/src/core/basemap.ts) |
| `detectDeviceCaps` | [PREFERENCES.md](PREFERENCES.md) | [src/config/qualityPresets.ts](https://github.com/pasquelin/map3D/blob/main/src/config/qualityPresets.ts) |
| `detectQuality` | [PREFERENCES.md](PREFERENCES.md) | [src/config/qualityPresets.ts](https://github.com/pasquelin/map3D/blob/main/src/config/qualityPresets.ts) |
| `diffById` | [DATA.md](DATA.md) | [src/data/diff.ts](https://github.com/pasquelin/map3D/blob/main/src/data/diff.ts) |
| `familyTag` | [RELATIONS.md](RELATIONS.md) | [src/relations/core/selection.ts](https://github.com/pasquelin/map3D/blob/main/src/relations/core/selection.ts) |
| `fanLegs` | [RELATIONS.md](RELATIONS.md) | [src/relations/core/geo.ts](https://github.com/pasquelin/map3D/blob/main/src/relations/core/geo.ts) |
| `fetchJsonWithPolicy` | [ENGINE.md](ENGINE.md) | [src/core/fetchPolicy.ts](https://github.com/pasquelin/map3D/blob/main/src/core/fetchPolicy.ts) |
| `fetchWithPolicy` | [ENGINE.md](ENGINE.md) | [src/core/fetchPolicy.ts](https://github.com/pasquelin/map3D/blob/main/src/core/fetchPolicy.ts) |
| `filterByCategories` | [TEMPLATES.md](TEMPLATES.md) | [src/core/templates/collect.ts](https://github.com/pasquelin/map3D/blob/main/src/core/templates/collect.ts) |
| `formatCount` | [LABELS.md](LABELS.md) | [src/labels/mergeLabels.ts](https://github.com/pasquelin/map3D/blob/main/src/labels/mergeLabels.ts) |
| `formatLabel` | [LABELS.md](LABELS.md) | [src/labels/mergeLabels.ts](https://github.com/pasquelin/map3D/blob/main/src/labels/mergeLabels.ts) |
| `greatCirclePoints` | [RELATIONS.md](RELATIONS.md) | [src/relations/core/geo.ts](https://github.com/pasquelin/map3D/blob/main/src/relations/core/geo.ts) |
| `haversineMeters` | [RELATIONS.md](RELATIONS.md) | [src/relations/core/geo.ts](https://github.com/pasquelin/map3D/blob/main/src/relations/core/geo.ts) |
| `injectStyles` | [ENGINE.md](ENGINE.md) | [src/style/injectStyles.ts](https://github.com/pasquelin/map3D/blob/main/src/style/injectStyles.ts) |
| `isBrowseSource` | [CATALOG.md](CATALOG.md) | [src/catalog/types.ts](https://github.com/pasquelin/map3D/blob/main/src/catalog/types.ts) |
| `isCameraField` | [LABELS.md](LABELS.md) | [src/labels/stats.ts](https://github.com/pasquelin/map3D/blob/main/src/labels/stats.ts) |
| `isToggleSource` | [CATALOG.md](CATALOG.md) | [src/catalog/types.ts](https://github.com/pasquelin/map3D/blob/main/src/catalog/types.ts) |
| `kindAllowed` | [DRAWING.md](DRAWING.md) | [src/core/Selectables.ts](https://github.com/pasquelin/map3D/blob/main/src/core/Selectables.ts) |
| `lngSpanDeg` | [CAMERA.md](CAMERA.md) | [src/core/bounds.ts](https://github.com/pasquelin/map3D/blob/main/src/core/bounds.ts) |
| `makeDistanceFormatter` | [LABELS.md](LABELS.md) | [src/labels/measure.ts](https://github.com/pasquelin/map3D/blob/main/src/labels/measure.ts) |
| `makeDurationFormatter` | [LABELS.md](LABELS.md) | [src/labels/measure.ts](https://github.com/pasquelin/map3D/blob/main/src/labels/measure.ts) |
| `makeLinkLabelFormatter` | [LABELS.md](LABELS.md) | [src/labels/measure.ts](https://github.com/pasquelin/map3D/blob/main/src/labels/measure.ts) |
| `makeReadoutFormatter` | [CAMERA.md](CAMERA.md) | [src/labels/readout.ts](https://github.com/pasquelin/map3D/blob/main/src/labels/readout.ts) |
| `makeStatFormatter` | [LABELS.md](LABELS.md) | [src/labels/stats.ts](https://github.com/pasquelin/map3D/blob/main/src/labels/stats.ts) |
| `markerColorOf` | [MARKERS.md](MARKERS.md) | [src/theme/colors.ts](https://github.com/pasquelin/map3D/blob/main/src/theme/colors.ts) |
| `markerGroupId` | [SEARCH.md](SEARCH.md) | [src/search/registry.ts](https://github.com/pasquelin/map3D/blob/main/src/search/registry.ts) |
| `markersLayer` | [MARKERS.md](MARKERS.md) | [src/react/mapConfig.ts](https://github.com/pasquelin/map3D/blob/main/src/react/mapConfig.ts) |
| `matchesSelector` | [RELATIONS.md](RELATIONS.md) | [src/relations/core/selection.ts](https://github.com/pasquelin/map3D/blob/main/src/relations/core/selection.ts) |
| `maxRadiusOf` | [DRAWING.md](DRAWING.md) | [src/react/components/drawPresets.ts](https://github.com/pasquelin/map3D/blob/main/src/react/components/drawPresets.ts) |
| `mergeCollections` | [TEMPLATES.md](TEMPLATES.md) | [src/core/templates/collect.ts](https://github.com/pasquelin/map3D/blob/main/src/core/templates/collect.ts) |
| `mergeConfig` | [CONFIG.md](CONFIG.md) | [src/config/mergeConfig.ts](https://github.com/pasquelin/map3D/blob/main/src/config/mergeConfig.ts) |
| `mergeLabels` | [LABELS.md](LABELS.md) | [src/labels/mergeLabels.ts](https://github.com/pasquelin/map3D/blob/main/src/labels/mergeLabels.ts) |
| `mergeTheme` | [THEME.md](THEME.md) | [src/theme/mergeTheme.ts](https://github.com/pasquelin/map3D/blob/main/src/theme/mergeTheme.ts) |
| `milSymSidc` | [SYMBOLS.md](SYMBOLS.md) | [src/symbols/providers/milSymCatalog.ts](https://github.com/pasquelin/map3D/blob/main/src/symbols/providers/milSymCatalog.ts) |
| `normalizeSearch` | [SEARCH.md](SEARCH.md) | [src/search/match.ts](https://github.com/pasquelin/map3D/blob/main/src/search/match.ts) |
| `parseCatalogKey` | [CATALOG.md](CATALOG.md) | [src/catalog/selection.ts](https://github.com/pasquelin/map3D/blob/main/src/catalog/selection.ts) |
| `pathsLayer` | [PROPS.md](PROPS.md) | [src/react/mapConfig.ts](https://github.com/pasquelin/map3D/blob/main/src/react/mapConfig.ts) |
| `pointInRing` | [ZONES.md](ZONES.md) | [src/core/geodesy.ts](https://github.com/pasquelin/map3D/blob/main/src/core/geodesy.ts) |
| `polygonAreaM2` | [ZONES.md](ZONES.md) | [src/core/geodesy.ts](https://github.com/pasquelin/map3D/blob/main/src/core/geodesy.ts) |
| `predicateSegments` | [ZONES.md](ZONES.md) | [src/core/geodesy.ts](https://github.com/pasquelin/map3D/blob/main/src/core/geodesy.ts) |
| `preferencesToPartialConfig` | [PREFERENCES.md](PREFERENCES.md) | [src/config/preferences.ts](https://github.com/pasquelin/map3D/blob/main/src/config/preferences.ts) |
| `proximityRank` | [SEARCH.md](SEARCH.md) | [src/search/match.ts](https://github.com/pasquelin/map3D/blob/main/src/search/match.ts) |
| `qualityPreset` | [PREFERENCES.md](PREFERENCES.md) | [src/config/qualityPresets.ts](https://github.com/pasquelin/map3D/blob/main/src/config/qualityPresets.ts) |
| `rankHits` | [SEARCH.md](SEARCH.md) | [src/search/match.ts](https://github.com/pasquelin/map3D/blob/main/src/search/match.ts) |
| `resolveLocale` | [ENGINE.md](ENGINE.md) | [src/config/mergeConfig.ts](https://github.com/pasquelin/map3D/blob/main/src/config/mergeConfig.ts) |
| `resolveRegion` | [ENGINE.md](ENGINE.md) | [src/config/mergeConfig.ts](https://github.com/pasquelin/map3D/blob/main/src/config/mergeConfig.ts) |
| `ringInsideRing` | [ZONES.md](ZONES.md) | [src/core/geodesy.ts](https://github.com/pasquelin/map3D/blob/main/src/core/geodesy.ts) |
| `ringOfShape` | [ZONES.md](ZONES.md) | [src/layers/ShapeLayer.ts](https://github.com/pasquelin/map3D/blob/main/src/layers/ShapeLayer.ts) |
| `ringsOverlap` | [ZONES.md](ZONES.md) | [src/core/geodesy.ts](https://github.com/pasquelin/map3D/blob/main/src/core/geodesy.ts) |
| `scoreMatch` | [SEARCH.md](SEARCH.md) | [src/search/match.ts](https://github.com/pasquelin/map3D/blob/main/src/search/match.ts) |
| `selectTargets` | [RELATIONS.md](RELATIONS.md) | [src/relations/core/selection.ts](https://github.com/pasquelin/map3D/blob/main/src/relations/core/selection.ts) |
| `setGeometryWarner` | [ENGINE.md](ENGINE.md) | [src/core/geometry.ts](https://github.com/pasquelin/map3D/blob/main/src/core/geometry.ts) |
| `shapesLayer` | [ZONES.md](ZONES.md) | [src/react/mapConfig.ts](https://github.com/pasquelin/map3D/blob/main/src/react/mapConfig.ts) |
| `statLabel` | [LABELS.md](LABELS.md) | [src/labels/stats.ts](https://github.com/pasquelin/map3D/blob/main/src/labels/stats.ts) |
| `statLevel` | [CAMERA.md](CAMERA.md) | [src/core/viewStats.ts](https://github.com/pasquelin/map3D/blob/main/src/core/viewStats.ts) |
| `statsOf` | [TEMPLATES.md](TEMPLATES.md) | [src/core/templates/collect.ts](https://github.com/pasquelin/map3D/blob/main/src/core/templates/collect.ts) |
| `svgToDataUri` | [ENGINE.md](ENGINE.md) | [src/react/components/MarkerLayer.tsx](https://github.com/pasquelin/map3D/blob/main/src/react/components/MarkerLayer.tsx) |
| `symbolText` | [LABELS.md](LABELS.md) | [src/labels/mergeLabels.ts](https://github.com/pasquelin/map3D/blob/main/src/labels/mergeLabels.ts) |
| `tagColor` | [DATA.md](DATA.md) | [src/core/TagFilter.ts](https://github.com/pasquelin/map3D/blob/main/src/core/TagFilter.ts) |
| `tagColorOf` | [DATA.md](DATA.md) | [src/theme/colors.ts](https://github.com/pasquelin/map3D/blob/main/src/theme/colors.ts) |
| `themeToVars` | [ENGINE.md](ENGINE.md) | [src/style/themeToVars.ts](https://github.com/pasquelin/map3D/blob/main/src/style/themeToVars.ts) |
| `tilesFilterCss` | [ENGINE.md](ENGINE.md) | [src/style/themeToVars.ts](https://github.com/pasquelin/map3D/blob/main/src/style/themeToVars.ts) |
| `unionBounds` | [CAMERA.md](CAMERA.md) | [src/core/bounds.ts](https://github.com/pasquelin/map3D/blob/main/src/core/bounds.ts) |
| `zoomForAltitude` | [CAMERA.md](CAMERA.md) | [src/core/math.ts](https://github.com/pasquelin/map3D/blob/main/src/core/math.ts) |

<details>
<summary>Déclarations</summary>

```ts
function altitudeForBounds(b: Bounds, opts?: AltitudeForBoundsOptions): number;

const altitudeForZoom: (zoom: number) => number;

function applyAffiliation(sidc: string, affiliation: MilSymAffiliation): string;

function applyView(engine: MapEngine, view: TemplateView, opts?: ApplyViewOptions): void;

function bearingDeg(from: LatLng, to: LatLng): number;

const boundsAround: typeof boundsOfCircle;

function boundsContains(b: Bounds, p: LatLng): boolean;

function boundsOfCircle(center: LatLng, radiusMeters: number): Bounds;

function boundsOfLatLngs(points: Iterable<LatLng>): Bounds | null;

function boundsOfMarkers(markers: Iterable<{
  position: LatLng;
}>): Bounds | null;

function boundsOfShape(s: ShapeData): Bounds | null;

function boundsOfShapes(shapes: Iterable<ShapeData>): Bounds | null;

function buildRelationMenu(ctx: RelationMenuContext): MenuItem[];

function canEnterMode(state: BasemapState, mode: MapMode): boolean;

function captureView(engine: MapEngine): TemplateView;

const catalogKey: (sourceId: string, itemId: CatalogId) => CatalogKey;

function categoryOf(kind: DrawTool): TemplateCategory | null;

function centerOfBounds(b: Bounds): LatLng;

function circleRing(center: LatLng, radiusMeters: number, segments?: number): LatLng[];

function configToVars(config: MapConfig): Record<string, string>;

function countTags<T>(items: Iterable<T>, getTags: (item: T) => readonly string[] | undefined): Map<string, number>;

function createGooglePlacesSearch(opts: GooglePlacesOptions): (query: string, signal?: AbortSignal) => Promise<SearchResult[]>;

function createGoogleRoutesProvider(opts: GoogleRoutesOptions): RoutingProvider;

function createHttpTemplateProvider(initial?: Partial<TemplatesConfig>): TemplateProvider;

function createMilSymRenderer(opts?: MilSymRendererOptions): SymbolRenderer;

function createTileSource(cfg: TilesConfig, origin: string, apiKey?: string): TileSource | null;

function createTitleCache<T extends object>(titleOf: (item: T) => string | undefined): (item: T) => string;

function decodePolyline(encoded: string): LatLng[];

function definePlugin<const S extends readonly PluginField[]>(def: Plugin<PluginConfigOf<S>> & {
  config?: S;
}): Plugin<PluginConfigOf<S>>;

function deriveBasemapCapabilities(mode: MapMode, support: BasemapSupport, traffic: boolean): BasemapState;

function detectDeviceCaps(): DeviceCaps;

function detectQuality(caps?: DeviceCaps): QualityLevel;

function diffById<T>(previous: Map<string | number, unknown>, next: readonly T[], getId: (item: T) => string | number): DiffResult<T>;

function familyTag(sel: TagSelector): string | null;

function fanLegs(trunkBearingDeg: number, count: number, spreadDeg: number): number[];

function fetchJsonWithPolicy<T = unknown>(url: string, init: RequestInit, policy: FetchPolicy, signal?: AbortSignal, label?: string): Promise<T>;

function fetchWithPolicy(url: string, init: RequestInit, policy: FetchPolicy, signal?: AbortSignal, label?: string): Promise<Response>;

function filterByCategories(fc: GeoJSONFeatureCollection, cats: readonly TemplateCategory[]): GeoJSONFeatureCollection;

function formatCount(one: string, other: string, count: number, plural: (n: number) => 'one' | 'other'): string;

function formatLabel(template: string, params: Record<string, string | number>): string;

function greatCirclePoints(a: LatLng, b: LatLng, stepMeters: number, maxSteps?: number): LatLng[];

function haversineMeters(a: LatLng, b: LatLng): number;

function injectStyles(doc?: Document): void;

const isBrowseSource: (s: CatalogSource) => s is CatalogBrowseSource;

function isCameraField(field: StatField): field is ReadoutField;

const isToggleSource: (s: CatalogSource) => s is CatalogToggleSource;

function kindAllowed(kind: SelectableKind, policy?: SelectablePolicy): boolean;

function lngSpanDeg(b: Bounds): number;

function makeDistanceFormatter(measure: MapLabels['measure']): (meters: number) => string;

function makeDurationFormatter(duration: MapLabels['duration']): (seconds: number) => string;

function makeLinkLabelFormatter(labels: MapLabels): (distanceMeters: number | null, durationSeconds: number | null, failed: boolean) => string;

function makeReadoutFormatter(labels: MapLabels): ReadoutFormatter;

function makeStatFormatter(labels: MapLabels): StatFormatter;

function markerColorOf(theme: MapTheme, type: string): MarkerColor;

const markerGroupId: (type: string) => string;

const markersLayer: <T>(props: Omit<MarkersSpec<T>, "kind">) => LayerSpec;

function matchesSelector(tags: readonly string[], sel: TagSelector): boolean;

const maxRadiusOf: (presets: DrawPresets) => number;

function mergeCollections(base: GeoJSONFeatureCollection, add: GeoJSONFeatureCollection): GeoJSONFeatureCollection;

function mergeConfig(base: MapConfig, override?: PartialConfig): MapConfig;

function mergeLabels(base: MapLabels, override?: PartialLabels): MapLabels;

function mergeTheme(base: MapTheme, override?: PartialTheme, opts?: MergeOptions): MapTheme;

function milSymSidc(key: string, affiliation?: MilSymAffiliation): string | null;

function normalizeSearch(text: string): string;

const parseCatalogKey: (key: CatalogKey) => {
  sourceId: string;
  itemId: string;
} | null;

const pathsLayer: (props: WithId & PathLayerProps) => LayerSpec;

function pointInRing(p: LatLng, ring: readonly LatLng[]): boolean;

function polygonAreaM2(ring: readonly LatLng[]): number;

function predicateSegments(renderSegments: number): number;

function preferencesToPartialConfig(prefs: Preferences, caps?: DeviceCaps): PartialConfig;

function proximityRank(a: LatLng, b: LatLng): number;

function qualityPreset(level: QualityLevel, caps?: DeviceCaps): PartialConfig;

function rankHits<T>(hits: Hit<T>[], limit: number): T[];

function resolveLocale(value: AutoLocale): string | undefined;

function resolveRegion(value: AutoLocale): string | undefined;

function ringInsideRing(inner: readonly LatLng[], outer: readonly LatLng[]): boolean;

function ringOfShape(s: ShapeData, circleSegments?: number): LatLng[];

function ringsOverlap(a: readonly LatLng[], b: readonly LatLng[]): boolean;

function scoreMatch(normalizedTitle: string, needle: string): number;

function selectTargets(source: MapPoint, rule: RelationRule, candidates: readonly MapPoint[], oversample?: number): MapPoint[];

function setGeometryWarner(fn: ((message: string) => void) | null): void;

const shapesLayer: (props: WithId & ShapeLayerProps) => LayerSpec;

function statLabel(labels: MapLabels, field: StatField): string;

function statLevel(value: number, threshold: StatThreshold | undefined): StatLevel;

function statsOf(fc: GeoJSONFeatureCollection): TemplateStats;

const svgToDataUri: (svg: string) => string;

function symbolText(labels: MapLabels, entry: {
  key: string;
  label: string;
  description?: string;
}): {
  label: string;
  description?: string;
};

function tagColor(tag: string, palette?: readonly string[]): string;

function tagColorOf(theme: MapTheme, tag: string): string;

function themeToVars(theme: MapTheme): Record<string, string>;

function tilesFilterCss(theme: MapTheme): string;

function unionBounds(list: Iterable<Bounds | null | undefined>): Bounds | null;

const zoomForAltitude: (alt: number) => number;
```

</details>

### Constantes (25)

| Nom | Guide | Source |
|---|---|---|
| `CAMERA_FOV` | [ENGINE.md](ENGINE.md) | [src/core/math.ts](https://github.com/pasquelin/map3D/blob/main/src/core/math.ts) |
| `DEFAULT_DRAW_PRESETS` | [DRAWING.md](DRAWING.md) | [src/react/components/drawPresets.ts](https://github.com/pasquelin/map3D/blob/main/src/react/components/drawPresets.ts) |
| `DEFAULT_STROKE_OPACITY` | [ENGINE.md](ENGINE.md) | [src/core/geometryMaterials.ts](https://github.com/pasquelin/map3D/blob/main/src/core/geometryMaterials.ts) |
| `defaultConfig` | [PREFERENCES.md](PREFERENCES.md) | [src/config/defaultConfig.ts](https://github.com/pasquelin/map3D/blob/main/src/config/defaultConfig.ts) |
| `defaultLabels` | [LABELS.md](LABELS.md) | [src/labels/defaultLabels.ts](https://github.com/pasquelin/map3D/blob/main/src/labels/defaultLabels.ts) |
| `defaultPluginFetchPolicy` | [PLUGINS.md](PLUGINS.md) | [src/plugins/fetchPolicy.ts](https://github.com/pasquelin/map3D/blob/main/src/plugins/fetchPolicy.ts) |
| `defaultPreferences` | [PREFERENCES.md](PREFERENCES.md) | [src/config/preferences.ts](https://github.com/pasquelin/map3D/blob/main/src/config/preferences.ts) |
| `defaultTheme` | [THEME.md](THEME.md) | [src/theme/defaultTheme.ts](https://github.com/pasquelin/map3D/blob/main/src/theme/defaultTheme.ts) |
| `DRAW_GROUP` | [SEARCH.md](SEARCH.md) | [src/search/registry.ts](https://github.com/pasquelin/map3D/blob/main/src/search/registry.ts) |
| `imperialMeasure` | [LABELS.md](LABELS.md) | [src/labels/defaultLabels.ts](https://github.com/pasquelin/map3D/blob/main/src/labels/defaultLabels.ts) |
| `MapMath` | [ENGINE.md](ENGINE.md) | [src/core/math.ts](https://github.com/pasquelin/map3D/blob/main/src/core/math.ts) |
| `MEASURE_STROKE_OPACITY` | [ENGINE.md](ENGINE.md) | [src/core/geometryMaterials.ts](https://github.com/pasquelin/map3D/blob/main/src/core/geometryMaterials.ts) |
| `MILSYM_AFFILIATION_COLORS` | [SYMBOLS.md](SYMBOLS.md) | [src/symbols/providers/milSymCatalog.ts](https://github.com/pasquelin/map3D/blob/main/src/symbols/providers/milSymCatalog.ts) |
| `MILSYM_CATALOG` | [SYMBOLS.md](SYMBOLS.md) | [src/symbols/providers/milSymCatalog.ts](https://github.com/pasquelin/map3D/blob/main/src/symbols/providers/milSymCatalog.ts) |
| `MILSYM_ENTRIES` | [SYMBOLS.md](SYMBOLS.md) | [src/symbols/providers/milSymCatalog.ts](https://github.com/pasquelin/map3D/blob/main/src/symbols/providers/milSymCatalog.ts) |
| `NO_MATCH` | [SEARCH.md](SEARCH.md) | [src/search/match.ts](https://github.com/pasquelin/map3D/blob/main/src/search/match.ts) |
| `PLACE_GROUP` | [SEARCH.md](SEARCH.md) | [src/search/registry.ts](https://github.com/pasquelin/map3D/blob/main/src/search/registry.ts) |
| `PREDICATE_CIRCLE_SEGMENTS` | [ZONES.md](ZONES.md) | [src/core/geodesy.ts](https://github.com/pasquelin/map3D/blob/main/src/core/geodesy.ts) |
| `REMOVE_ICON_PATH` | [ENGINE.md](ENGINE.md) | [src/core/removeButton.ts](https://github.com/pasquelin/map3D/blob/main/src/core/removeButton.ts) |
| `SELECTABLE_KINDS` | [DRAWING.md](DRAWING.md) | [src/core/Selectables.ts](https://github.com/pasquelin/map3D/blob/main/src/core/Selectables.ts) |
| `SHAPE_GROUP` | [SEARCH.md](SEARCH.md) | [src/search/registry.ts](https://github.com/pasquelin/map3D/blob/main/src/search/registry.ts) |
| `SYMBOL_DRAG_TYPE` | [SYMBOLS.md](SYMBOLS.md) | [src/react/components/SymbolPaletteButton.tsx](https://github.com/pasquelin/map3D/blob/main/src/react/components/SymbolPaletteButton.tsx) |
| `TILE_SIZE` | [ENGINE.md](ENGINE.md) | [src/core/math.ts](https://github.com/pasquelin/map3D/blob/main/src/core/math.ts) |
| `VERSION` | [ENGINE.md](ENGINE.md) | [src/index.ts](https://github.com/pasquelin/map3D/blob/main/src/index.ts) |
| `WHEEL_SURFACE_ATTR` | [ENGINE.md](ENGINE.md) | [src/core/MapEngine.ts](https://github.com/pasquelin/map3D/blob/main/src/core/MapEngine.ts) |

<details>
<summary>Déclarations</summary>

```ts
const CAMERA_FOV = 60;

const DEFAULT_DRAW_PRESETS: DrawPresets;

const DEFAULT_STROKE_OPACITY = 0.95;

const defaultConfig: MapConfig;

const defaultLabels: MapLabels;

const defaultPluginFetchPolicy: FetchPolicy;

const defaultPreferences: Preferences;

const defaultTheme: MapTheme;

const DRAW_GROUP = "draw";

const imperialMeasure: MapLabels['measure'];

namespace MapMath { CAMERA_FOV, DEG2RAD, EARTH_CIRCUMFERENCE, EARTH_RADIUS_EQUATOR, EARTH_RADIUS_MEAN, M_PER_DEG, RAD2DEG, TAU, TILE_SIZE, VolumeVisibility, altitudeForZoom, approach, clamp, easeInOutCubic, metersPerPixelAt, metersPerPixelAtZoom, normalizeLng, shortestLngDelta, smoothstep, unwrapLng, volumeVisibility, zoomForAltitude }

const MEASURE_STROKE_OPACITY = 0.85;

const MILSYM_AFFILIATION_COLORS: Record<MilSymAffiliation, string>;

const MILSYM_CATALOG: SymbolCatalog;

const MILSYM_ENTRIES: MilSymEntry[];

const NO_MATCH = 0;

const PLACE_GROUP = "place";

const PREDICATE_CIRCLE_SEGMENTS = 64;

const REMOVE_ICON_PATH = "M19,6.41L17.59,5L12,10.59L6.41,5L5,6.41L10.59,12L5,17.59L6.41,19L12,13.41L17.59,19L19,17.59L13.41,12L19,6.41Z";

const SELECTABLE_KINDS: readonly SelectableKind[];

const SHAPE_GROUP = "shape";

const SYMBOL_DRAG_TYPE = "m3d-symbol";

const TILE_SIZE = 256;

const VERSION: string;

const WHEEL_SURFACE_ATTR = "data-m3d-wheel-surface";
```

</details>

### Types (316)

| Nom | Guide | Source |
|---|---|---|
| `AltitudeForBoundsOptions` | — | [src/core/bounds.ts](https://github.com/pasquelin/map3D/blob/main/src/core/bounds.ts) |
| `AnyPlugin` | — | [src/plugins/types.ts](https://github.com/pasquelin/map3D/blob/main/src/plugins/types.ts) |
| `ApplyDefault` | — | [src/core/templates/types.ts](https://github.com/pasquelin/map3D/blob/main/src/core/templates/types.ts) |
| `ApplyMode` | [TEMPLATES.md](TEMPLATES.md) | [src/core/templates/types.ts](https://github.com/pasquelin/map3D/blob/main/src/core/templates/types.ts) |
| `ApplyViewOptions` | — | [src/core/templates/view.ts](https://github.com/pasquelin/map3D/blob/main/src/core/templates/view.ts) |
| `AutoLocale` | — | [src/config/types/providers.ts](https://github.com/pasquelin/map3D/blob/main/src/config/types/providers.ts) |
| `BarTip` | [PROPS.md](PROPS.md) | [src/react/components/ToolButton.tsx](https://github.com/pasquelin/map3D/blob/main/src/react/components/ToolButton.tsx) |
| `BasemapState` | [TILES.md](TILES.md) | [src/core/basemap.ts](https://github.com/pasquelin/map3D/blob/main/src/core/basemap.ts) |
| `BasemapSupport` | [TILES.md](TILES.md) | [src/core/basemap.ts](https://github.com/pasquelin/map3D/blob/main/src/core/basemap.ts) |
| `BindableAction` | [PREFERENCES.md](PREFERENCES.md) | [src/config/preferences.ts](https://github.com/pasquelin/map3D/blob/main/src/config/preferences.ts) |
| `Bounds` | [ZONES.md](ZONES.md) | [src/shared.ts](https://github.com/pasquelin/map3D/blob/main/src/shared.ts) |
| `BuildingEnrichment` | [HOOKS.md](HOOKS.md) | [src/react/hooks/useBuildingEnrichment.ts](https://github.com/pasquelin/map3D/blob/main/src/react/hooks/useBuildingEnrichment.ts) |
| `BuildingEnrichmentResult` | [PLUGINS.md](PLUGINS.md) | [src/plugins/types.ts](https://github.com/pasquelin/map3D/blob/main/src/plugins/types.ts) |
| `BuildingHighlight` | — | [src/layers/buildingPick.ts](https://github.com/pasquelin/map3D/blob/main/src/layers/buildingPick.ts) |
| `BuildingHit` | [PLUGINS.md](PLUGINS.md) | [src/core/MapEngine.ts](https://github.com/pasquelin/map3D/blob/main/src/core/MapEngine.ts) |
| `BuildingInfo` | [BUILDINGS.md](BUILDINGS.md) | [src/core/MapEngine.ts](https://github.com/pasquelin/map3D/blob/main/src/core/MapEngine.ts) |
| `BuildingRef` | — | [src/layers/buildingPick.ts](https://github.com/pasquelin/map3D/blob/main/src/layers/buildingPick.ts) |
| `BuildingsConfig` | — | [src/config/types/providers.ts](https://github.com/pasquelin/map3D/blob/main/src/config/types/providers.ts) |
| `CameraCommands` | [HOOKS.md](HOOKS.md) | [src/react/hooks/useCamera.ts](https://github.com/pasquelin/map3D/blob/main/src/react/hooks/useCamera.ts) |
| `CameraConfig` | — | [src/config/types/camera.ts](https://github.com/pasquelin/map3D/blob/main/src/config/types/camera.ts) |
| `CameraMode` | [PEDESTRIAN.md](PEDESTRIAN.md) | [src/core/pedestrianState.ts](https://github.com/pasquelin/map3D/blob/main/src/core/pedestrianState.ts) |
| `CameraMoveEpsilon` | — | [src/config/types/performance.ts](https://github.com/pasquelin/map3D/blob/main/src/config/types/performance.ts) |
| `CameraReadoutProps` | — | [src/react/components/CameraReadout.tsx](https://github.com/pasquelin/map3D/blob/main/src/react/components/CameraReadout.tsx) |
| `CameraState` | [ENGINE.md](ENGINE.md) | [src/core/Camera.ts](https://github.com/pasquelin/map3D/blob/main/src/core/Camera.ts) |
| `CaptureBackground` | — | [src/core/capture.ts](https://github.com/pasquelin/map3D/blob/main/src/core/capture.ts) |
| `CaptureConfig` | — | [src/config/types/capture.ts](https://github.com/pasquelin/map3D/blob/main/src/config/types/capture.ts) |
| `CaptureFormat` | — | [src/core/capture.ts](https://github.com/pasquelin/map3D/blob/main/src/core/capture.ts) |
| `CaptureOptions` | [HOOKS.md](HOOKS.md) | [src/core/capture.ts](https://github.com/pasquelin/map3D/blob/main/src/core/capture.ts) |
| `CaptureProps` | [PROPS.md](PROPS.md) | [src/react/capture.ts](https://github.com/pasquelin/map3D/blob/main/src/react/capture.ts) |
| `CatalogAction` | [CATALOG.md](CATALOG.md) | [src/catalog/types.ts](https://github.com/pasquelin/map3D/blob/main/src/catalog/types.ts) |
| `CatalogApi` | [HOOKS.md](HOOKS.md) | [src/react/hooks/useCatalog.ts](https://github.com/pasquelin/map3D/blob/main/src/react/hooks/useCatalog.ts) |
| `CatalogBadge` | [CATALOG.md](CATALOG.md) | [src/catalog/types.ts](https://github.com/pasquelin/map3D/blob/main/src/catalog/types.ts) |
| `CatalogBrowseSource` | [CATALOG.md](CATALOG.md) | [src/catalog/types.ts](https://github.com/pasquelin/map3D/blob/main/src/catalog/types.ts) |
| `CatalogContent` | — | [src/catalog/store.ts](https://github.com/pasquelin/map3D/blob/main/src/catalog/store.ts) |
| `CatalogControlProps` | — | [src/react/components/CatalogControl.tsx](https://github.com/pasquelin/map3D/blob/main/src/react/components/CatalogControl.tsx) |
| `CatalogId` | [CATALOG.md](CATALOG.md) | [src/catalog/types.ts](https://github.com/pasquelin/map3D/blob/main/src/catalog/types.ts) |
| `CatalogItem` | [CATALOG.md](CATALOG.md) | [src/catalog/types.ts](https://github.com/pasquelin/map3D/blob/main/src/catalog/types.ts) |
| `CatalogKey` | [CATALOG.md](CATALOG.md) | [src/catalog/types.ts](https://github.com/pasquelin/map3D/blob/main/src/catalog/types.ts) |
| `CatalogPage` | [CATALOG.md](CATALOG.md) | [src/catalog/types.ts](https://github.com/pasquelin/map3D/blob/main/src/catalog/types.ts) |
| `CatalogRequest` | [CATALOG.md](CATALOG.md) | [src/catalog/types.ts](https://github.com/pasquelin/map3D/blob/main/src/catalog/types.ts) |
| `CatalogSettings` | — | [src/catalog/store.ts](https://github.com/pasquelin/map3D/blob/main/src/catalog/store.ts) |
| `CatalogSettingsApi` | [HOOKS.md](HOOKS.md) | [src/react/hooks/useCatalog.ts](https://github.com/pasquelin/map3D/blob/main/src/react/hooks/useCatalog.ts) |
| `CatalogSource` | [CATALOG.md](CATALOG.md) | [src/catalog/types.ts](https://github.com/pasquelin/map3D/blob/main/src/catalog/types.ts) |
| `CatalogSourceBase` | [CATALOG.md](CATALOG.md) | [src/catalog/types.ts](https://github.com/pasquelin/map3D/blob/main/src/catalog/types.ts) |
| `CatalogToggleSource` | [CATALOG.md](CATALOG.md) | [src/catalog/types.ts](https://github.com/pasquelin/map3D/blob/main/src/catalog/types.ts) |
| `ClusterChrome` | — | [src/react/components/ClusterSurface.tsx](https://github.com/pasquelin/map3D/blob/main/src/react/components/ClusterSurface.tsx) |
| `ClusterContributor` | [ENGINE.md](ENGINE.md) | [src/core/ClusterRegistry.ts](https://github.com/pasquelin/map3D/blob/main/src/core/ClusterRegistry.ts) |
| `ClusterEntry` | — | [src/layers/ClusterLayer.ts](https://github.com/pasquelin/map3D/blob/main/src/layers/ClusterLayer.ts) |
| `ClusterInfo` | [MARKERS.md](MARKERS.md) | [src/layers/ClusterLayer.ts](https://github.com/pasquelin/map3D/blob/main/src/layers/ClusterLayer.ts) |
| `ClusteringConfig` | — | [src/config/types/clustering.ts](https://github.com/pasquelin/map3D/blob/main/src/config/types/clustering.ts) |
| `ClusterPlacement` | [ENGINE.md](ENGINE.md) | [src/core/ClusterRegistry.ts](https://github.com/pasquelin/map3D/blob/main/src/core/ClusterRegistry.ts) |
| `ClusterPoint` | — | [src/core/ClusterRegistry.ts](https://github.com/pasquelin/map3D/blob/main/src/core/ClusterRegistry.ts) |
| `ClusterRow` | [ENGINE.md](ENGINE.md) | [src/core/ClusterRegistry.ts](https://github.com/pasquelin/map3D/blob/main/src/core/ClusterRegistry.ts) |
| `ClusterSurfaceProps` | — | [src/react/components/ClusterSurface.tsx](https://github.com/pasquelin/map3D/blob/main/src/react/components/ClusterSurface.tsx) |
| `ConfirmProps` | — | [src/react/components/Confirm.tsx](https://github.com/pasquelin/map3D/blob/main/src/react/components/Confirm.tsx) |
| `ControlGroup` | — | [src/react/components/MapControls.tsx](https://github.com/pasquelin/map3D/blob/main/src/react/components/MapControls.tsx) |
| `ControlsConfig` | — | [src/react/mapConfig.ts](https://github.com/pasquelin/map3D/blob/main/src/react/mapConfig.ts) |
| `ControlShortcuts` | — | [src/config/types/interaction.ts](https://github.com/pasquelin/map3D/blob/main/src/config/types/interaction.ts) |
| `CoordFormat` | — | [src/core/graticule.ts](https://github.com/pasquelin/map3D/blob/main/src/core/graticule.ts) |
| `DashStyle` | [PROPS.md](PROPS.md) | [src/layers/LinkLayer.ts](https://github.com/pasquelin/map3D/blob/main/src/layers/LinkLayer.ts) |
| `DataConfig` | — | [src/config/types/data.ts](https://github.com/pasquelin/map3D/blob/main/src/config/types/data.ts) |
| `DataSearchConfig` | — | [src/config/types/data.ts](https://github.com/pasquelin/map3D/blob/main/src/config/types/data.ts) |
| `DataSource` | [DATA.md](DATA.md) | [src/data/types.ts](https://github.com/pasquelin/map3D/blob/main/src/data/types.ts) |
| `DeepPartial` | — | [src/theme/types.ts](https://github.com/pasquelin/map3D/blob/main/src/theme/types.ts) |
| `DeviceCaps` | — | [src/config/qualityPresets.ts](https://github.com/pasquelin/map3D/blob/main/src/config/qualityPresets.ts) |
| `DiffResult` | — | [src/data/diff.ts](https://github.com/pasquelin/map3D/blob/main/src/data/diff.ts) |
| `DockConfig` | — | [src/react/mapConfig.ts](https://github.com/pasquelin/map3D/blob/main/src/react/mapConfig.ts) |
| `DragEnd` | — | [src/core/DragRegistry.ts](https://github.com/pasquelin/map3D/blob/main/src/core/DragRegistry.ts) |
| `DraggablePanel` | — | [src/react/hooks/useDraggablePanel.ts](https://github.com/pasquelin/map3D/blob/main/src/react/hooks/useDraggablePanel.ts) |
| `DragMode` | — | [src/core/MapEngine.ts](https://github.com/pasquelin/map3D/blob/main/src/core/MapEngine.ts) |
| `DragPayload` | — | [src/core/DragRegistry.ts](https://github.com/pasquelin/map3D/blob/main/src/core/DragRegistry.ts) |
| `DragState` | — | [src/core/DragRegistry.ts](https://github.com/pasquelin/map3D/blob/main/src/core/DragRegistry.ts) |
| `DrawAction` | — | [src/react/context.ts](https://github.com/pasquelin/map3D/blob/main/src/react/context.ts) |
| `DrawConfig` | — | [src/react/mapConfig.ts](https://github.com/pasquelin/map3D/blob/main/src/react/mapConfig.ts) |
| `DrawConstraints` | — | [src/layers/DrawLayer.ts](https://github.com/pasquelin/map3D/blob/main/src/layers/DrawLayer.ts) |
| `DrawDefaults` | — | [src/layers/DrawLayer.ts](https://github.com/pasquelin/map3D/blob/main/src/layers/DrawLayer.ts) |
| `Drawing` | [DRAWING.md](DRAWING.md) | [src/layers/DrawLayer.ts](https://github.com/pasquelin/map3D/blob/main/src/layers/DrawLayer.ts) |
| `DrawingApi` | [DRAWING.md](DRAWING.md) | [src/react/context.ts](https://github.com/pasquelin/map3D/blob/main/src/react/context.ts) |
| `DrawLayerProps` | — | [src/react/components/DrawLayer.tsx](https://github.com/pasquelin/map3D/blob/main/src/react/components/DrawLayer.tsx) |
| `DrawnShape` | [DRAWING.md](DRAWING.md) | [src/layers/DrawLayer.ts](https://github.com/pasquelin/map3D/blob/main/src/layers/DrawLayer.ts) |
| `DrawPresets` | [DRAWING.md](DRAWING.md) | [src/react/components/drawPresets.ts](https://github.com/pasquelin/map3D/blob/main/src/react/components/drawPresets.ts) |
| `DrawRejectReason` | [DRAWING.md](DRAWING.md) | [src/layers/DrawLayer.ts](https://github.com/pasquelin/map3D/blob/main/src/layers/DrawLayer.ts) |
| `DrawStyle` | [DRAWING.md](DRAWING.md) | [src/layers/DrawLayer.ts](https://github.com/pasquelin/map3D/blob/main/src/layers/DrawLayer.ts) |
| `DrawStylePanelProps` | — | [src/react/components/DrawStylePanel.tsx](https://github.com/pasquelin/map3D/blob/main/src/react/components/DrawStylePanel.tsx) |
| `DrawTool` | [DRAWING.md](DRAWING.md) | [src/layers/DrawLayer.ts](https://github.com/pasquelin/map3D/blob/main/src/layers/DrawLayer.ts) |
| `DrawToolbarAutoHide` | — | [src/config/types/toolbar.ts](https://github.com/pasquelin/map3D/blob/main/src/config/types/toolbar.ts) |
| `DrawToolbarConfig` | — | [src/config/types/toolbar.ts](https://github.com/pasquelin/map3D/blob/main/src/config/types/toolbar.ts) |
| `DrawToolbarProps` | — | [src/react/components/Toolbar.tsx](https://github.com/pasquelin/map3D/blob/main/src/react/components/Toolbar.tsx) |
| `DrawToolbarSection` | — | [src/react/components/Toolbar.tsx](https://github.com/pasquelin/map3D/blob/main/src/react/components/Toolbar.tsx) |
| `DrawToolShortcuts` | — | [src/config/types/interaction.ts](https://github.com/pasquelin/map3D/blob/main/src/config/types/interaction.ts) |
| `DropPoint` | — | [src/core/DragRegistry.ts](https://github.com/pasquelin/map3D/blob/main/src/core/DragRegistry.ts) |
| `DropZone` | — | [src/core/DragRegistry.ts](https://github.com/pasquelin/map3D/blob/main/src/core/DragRegistry.ts) |
| `EditShortcut` | — | [src/config/types/interaction.ts](https://github.com/pasquelin/map3D/blob/main/src/config/types/interaction.ts) |
| `EditShortcuts` | — | [src/config/types/interaction.ts](https://github.com/pasquelin/map3D/blob/main/src/config/types/interaction.ts) |
| `EnrichmentState` | [PLUGINS.md](PLUGINS.md) | [src/core/PluginEnrichment.ts](https://github.com/pasquelin/map3D/blob/main/src/core/PluginEnrichment.ts) |
| `ErasableItem` | [ENGINE.md](ENGINE.md) | [src/core/Erasables.ts](https://github.com/pasquelin/map3D/blob/main/src/core/Erasables.ts) |
| `ErasableProvider` | [ENGINE.md](ENGINE.md) | [src/core/Erasables.ts](https://github.com/pasquelin/map3D/blob/main/src/core/Erasables.ts) |
| `EraseConfig` | — | [src/config/types/erase.ts](https://github.com/pasquelin/map3D/blob/main/src/config/types/erase.ts) |
| `EraseMode` | — | [src/layers/DrawLayer.ts](https://github.com/pasquelin/map3D/blob/main/src/layers/DrawLayer.ts) |
| `EraseResult` | [PROPS.md](PROPS.md) | [src/layers/DrawLayer.ts](https://github.com/pasquelin/map3D/blob/main/src/layers/DrawLayer.ts) |
| `EraseTarget` | — | [src/config/types/erase.ts](https://github.com/pasquelin/map3D/blob/main/src/config/types/erase.ts) |
| `FetchPolicy` | [CONFIG.md](CONFIG.md) | [src/config/types/common.ts](https://github.com/pasquelin/map3D/blob/main/src/config/types/common.ts) |
| `FitBoundsOptions` | — | [src/core/Camera.ts](https://github.com/pasquelin/map3D/blob/main/src/core/Camera.ts) |
| `FitPadding` | — | [src/core/Camera.ts](https://github.com/pasquelin/map3D/blob/main/src/core/Camera.ts) |
| `FlyOptions` | — | [src/core/Camera.ts](https://github.com/pasquelin/map3D/blob/main/src/core/Camera.ts) |
| `FrameContext` | [ENGINE.md](ENGINE.md) | [src/core/Layer.ts](https://github.com/pasquelin/map3D/blob/main/src/core/Layer.ts) |
| `GeoJSONFeatureCollection` | [TEMPLATES.md](TEMPLATES.md) | [src/layers/DrawLayer.ts](https://github.com/pasquelin/map3D/blob/main/src/layers/DrawLayer.ts) |
| `GooglePlacesOptions` | — | [src/search/googlePlaces.ts](https://github.com/pasquelin/map3D/blob/main/src/search/googlePlaces.ts) |
| `GoogleRoutesOptions` | — | [src/relations/providers/GoogleRoutesProvider.ts](https://github.com/pasquelin/map3D/blob/main/src/relations/providers/GoogleRoutesProvider.ts) |
| `GraticuleApi` | [HOOKS.md](HOOKS.md) | [src/react/hooks/useGraticule.ts](https://github.com/pasquelin/map3D/blob/main/src/react/hooks/useGraticule.ts) |
| `GraticuleConfig` | — | [src/config/types/graticule.ts](https://github.com/pasquelin/map3D/blob/main/src/config/types/graticule.ts) |
| `GripProps` | — | [src/react/hooks/useDraggablePanel.ts](https://github.com/pasquelin/map3D/blob/main/src/react/hooks/useDraggablePanel.ts) |
| `GroundSampleConfig` | — | [src/config/types/performance.ts](https://github.com/pasquelin/map3D/blob/main/src/config/types/performance.ts) |
| `GroupCheck` | — | [src/catalog/groups.ts](https://github.com/pasquelin/map3D/blob/main/src/catalog/groups.ts) |
| `Hit` | [SEARCH.md](SEARCH.md) | [src/search/match.ts](https://github.com/pasquelin/map3D/blob/main/src/search/match.ts) |
| `HostLayerKind` | [ENGINE.md](ENGINE.md) | [src/config/types/erase.ts](https://github.com/pasquelin/map3D/blob/main/src/config/types/erase.ts) |
| `ImmersionLevel` | [PEDESTRIAN.md](PEDESTRIAN.md) | [src/core/pedestrianState.ts](https://github.com/pasquelin/map3D/blob/main/src/core/pedestrianState.ts) |
| `InteractionConfig` | — | [src/config/types/interaction.ts](https://github.com/pasquelin/map3D/blob/main/src/config/types/interaction.ts) |
| `InteractiveMode` | — | [src/core/MapEngine.ts](https://github.com/pasquelin/map3D/blob/main/src/core/MapEngine.ts) |
| `KeyboardLayout` | [PREFERENCES.md](PREFERENCES.md) | [src/config/preferences.ts](https://github.com/pasquelin/map3D/blob/main/src/config/preferences.ts) |
| `LatLng` | [ZONES.md](ZONES.md) | [src/shared.ts](https://github.com/pasquelin/map3D/blob/main/src/shared.ts) |
| `Layer` | [PLUGINS.md](PLUGINS.md) | [src/core/Layer.ts](https://github.com/pasquelin/map3D/blob/main/src/core/Layer.ts) |
| `LayerSpec` | — | [src/react/mapConfig.ts](https://github.com/pasquelin/map3D/blob/main/src/react/mapConfig.ts) |
| `LensApi` | [HOOKS.md](HOOKS.md) | [src/react/context.ts](https://github.com/pasquelin/map3D/blob/main/src/react/context.ts) |
| `LensLayerProps` | [LENS.md](LENS.md) | [src/react/components/LensLayer.tsx](https://github.com/pasquelin/map3D/blob/main/src/react/components/LensLayer.tsx) |
| `LensOptions` | [LENS.md](LENS.md) | [src/react/components/LensLayer.tsx](https://github.com/pasquelin/map3D/blob/main/src/react/components/LensLayer.tsx) |
| `LensPanelProps` | [LENS.md](LENS.md) | [src/react/components/LensPanel.tsx](https://github.com/pasquelin/map3D/blob/main/src/react/components/LensPanel.tsx) |
| `LensRect` | [LENS.md](LENS.md) | [src/react/components/lensTypes.ts](https://github.com/pasquelin/map3D/blob/main/src/react/components/lensTypes.ts) |
| `LensRenderItem` | [LENS.md](LENS.md) | [src/react/components/lensTypes.ts](https://github.com/pasquelin/map3D/blob/main/src/react/components/lensTypes.ts) |
| `Link` | [RELATIONS.md](RELATIONS.md) | [src/relations/core/types.ts](https://github.com/pasquelin/map3D/blob/main/src/relations/core/types.ts) |
| `LinkLayerDefaults` | [PROPS.md](PROPS.md) | [src/layers/LinkLayer.ts](https://github.com/pasquelin/map3D/blob/main/src/layers/LinkLayer.ts) |
| `LinkStatus` | — | [src/relations/core/types.ts](https://github.com/pasquelin/map3D/blob/main/src/relations/core/types.ts) |
| `LinkVisual` | [PROPS.md](PROPS.md) | [src/layers/LinkLayer.ts](https://github.com/pasquelin/map3D/blob/main/src/layers/LinkLayer.ts) |
| `MapConfig` | [PROPS.md](PROPS.md) | [src/config/types/index.ts](https://github.com/pasquelin/map3D/blob/main/src/config/types/index.ts) |
| `MapControlAction` | — | [src/react/components/MapControls.tsx](https://github.com/pasquelin/map3D/blob/main/src/react/components/MapControls.tsx) |
| `MapControlButton` | — | [src/react/components/MapControls.tsx](https://github.com/pasquelin/map3D/blob/main/src/react/components/MapControls.tsx) |
| `MapControlsProps` | — | [src/react/components/MapControls.tsx](https://github.com/pasquelin/map3D/blob/main/src/react/components/MapControls.tsx) |
| `MapControlTarget` | — | [src/react/components/MapControls.tsx](https://github.com/pasquelin/map3D/blob/main/src/react/components/MapControls.tsx) |
| `MapEngineOptions` | [ENGINE.md](ENGINE.md) | [src/core/MapEngine.ts](https://github.com/pasquelin/map3D/blob/main/src/core/MapEngine.ts) |
| `MapEvents` | — | [src/core/MapEngine.ts](https://github.com/pasquelin/map3D/blob/main/src/core/MapEngine.ts) |
| `MapHandle` | [PROPS.md](PROPS.md) | [src/react/mapConfig.ts](https://github.com/pasquelin/map3D/blob/main/src/react/mapConfig.ts) |
| `MapLabels` | [LABELS.md](LABELS.md) | [src/labels/types.ts](https://github.com/pasquelin/map3D/blob/main/src/labels/types.ts) |
| `MapMode` | — | [src/core/basemap.ts](https://github.com/pasquelin/map3D/blob/main/src/core/basemap.ts) |
| `MapPoint` | — | [src/relations/core/types.ts](https://github.com/pasquelin/map3D/blob/main/src/relations/core/types.ts) |
| `MapProps` | — | [src/react/Map.tsx](https://github.com/pasquelin/map3D/blob/main/src/react/Map.tsx) |
| `MapProviderProps` | — | [src/react/MapProvider.tsx](https://github.com/pasquelin/map3D/blob/main/src/react/MapProvider.tsx) |
| `MapStats` | [ENGINE.md](ENGINE.md) | [src/core/MapEngine.ts](https://github.com/pasquelin/map3D/blob/main/src/core/MapEngine.ts) |
| `MapSurfaces` | [PROPS.md](PROPS.md) | [src/react/mapConfig.ts](https://github.com/pasquelin/map3D/blob/main/src/react/mapConfig.ts) |
| `MapTheme` | [THEME.md](THEME.md) | [src/theme/types.ts](https://github.com/pasquelin/map3D/blob/main/src/theme/types.ts) |
| `MapView` | [ENGINE.md](ENGINE.md) | [src/core/Layer.ts](https://github.com/pasquelin/map3D/blob/main/src/core/Layer.ts) |
| `MarkerColor` | — | [src/theme/types.ts](https://github.com/pasquelin/map3D/blob/main/src/theme/types.ts) |
| `MarkerData` | [MARKERS.md](MARKERS.md) | [src/data/types.ts](https://github.com/pasquelin/map3D/blob/main/src/data/types.ts) |
| `MarkerLayerDecl` | [CATALOG.md](CATALOG.md) | [src/react/components/MarkerLayer.tsx](https://github.com/pasquelin/map3D/blob/main/src/react/components/MarkerLayer.tsx) |
| `MarkerLayerProps` | [CATALOG.md](CATALOG.md) | [src/react/components/MarkerLayer.tsx](https://github.com/pasquelin/map3D/blob/main/src/react/components/MarkerLayer.tsx) |
| `MarkerListAction` | — | [src/react/components/MarkerList.tsx](https://github.com/pasquelin/map3D/blob/main/src/react/components/MarkerList.tsx) |
| `MarkerListProps` | — | [src/react/components/MarkerList.tsx](https://github.com/pasquelin/map3D/blob/main/src/react/components/MarkerList.tsx) |
| `MarkerProvider` | [ENGINE.md](ENGINE.md) | [src/core/MarkerQuery.ts](https://github.com/pasquelin/map3D/blob/main/src/core/MarkerQuery.ts) |
| `MarkersConfig` | — | [src/config/types/markers.ts](https://github.com/pasquelin/map3D/blob/main/src/config/types/markers.ts) |
| `MarkersSpec` | [MARKERS.md](MARKERS.md) | [src/react/mapConfig.ts](https://github.com/pasquelin/map3D/blob/main/src/react/mapConfig.ts) |
| `MatrixEntry` | [RELATIONS.md](RELATIONS.md) | [src/relations/providers/RoutingProvider.ts](https://github.com/pasquelin/map3D/blob/main/src/relations/providers/RoutingProvider.ts) |
| `MeasureTool` | — | [src/layers/DrawLayer.ts](https://github.com/pasquelin/map3D/blob/main/src/layers/DrawLayer.ts) |
| `MenuItem` | [BUILDINGS.md](BUILDINGS.md) | [src/menu.ts](https://github.com/pasquelin/map3D/blob/main/src/menu.ts) |
| `MilSymAffiliation` | — | [src/symbols/providers/milSymCatalog.ts](https://github.com/pasquelin/map3D/blob/main/src/symbols/providers/milSymCatalog.ts) |
| `MilSymEntry` | [SYMBOLS.md](SYMBOLS.md) | [src/symbols/providers/milSymCatalog.ts](https://github.com/pasquelin/map3D/blob/main/src/symbols/providers/milSymCatalog.ts) |
| `MilSymRendererOptions` | — | [src/symbols/providers/milSymRenderer.ts](https://github.com/pasquelin/map3D/blob/main/src/symbols/providers/milSymRenderer.ts) |
| `MoveSpeed` | [PREFERENCES.md](PREFERENCES.md) | [src/config/preferences.ts](https://github.com/pasquelin/map3D/blob/main/src/config/preferences.ts) |
| `MutateOptions` | — | [src/layers/DrawLayer.ts](https://github.com/pasquelin/map3D/blob/main/src/layers/DrawLayer.ts) |
| `NavigateShortcuts` | — | [src/config/types/interaction.ts](https://github.com/pasquelin/map3D/blob/main/src/config/types/interaction.ts) |
| `NewShape` | — | [src/layers/DrawLayer.ts](https://github.com/pasquelin/map3D/blob/main/src/layers/DrawLayer.ts) |
| `OverlayRasterizer` | — | [src/core/capture.ts](https://github.com/pasquelin/map3D/blob/main/src/core/capture.ts) |
| `PartialConfig` | [CONFIG.md](CONFIG.md) | [src/config/types/index.ts](https://github.com/pasquelin/map3D/blob/main/src/config/types/index.ts) |
| `PartialLabels` | — | [src/labels/types.ts](https://github.com/pasquelin/map3D/blob/main/src/labels/types.ts) |
| `PartialTheme` | — | [src/theme/types.ts](https://github.com/pasquelin/map3D/blob/main/src/theme/types.ts) |
| `PathData` | [PROPS.md](PROPS.md) | [src/layers/PathLayer.ts](https://github.com/pasquelin/map3D/blob/main/src/layers/PathLayer.ts) |
| `PathLayerProps` | — | [src/react/components/PathLayer.tsx](https://github.com/pasquelin/map3D/blob/main/src/react/components/PathLayer.tsx) |
| `PedestrianApi` | [HOOKS.md](HOOKS.md) | [src/react/hooks/usePedestrian.ts](https://github.com/pasquelin/map3D/blob/main/src/react/hooks/usePedestrian.ts) |
| `PedestrianCollisionConfig` | [PEDESTRIAN.md](PEDESTRIAN.md) | [src/config/types/pedestrian.ts](https://github.com/pasquelin/map3D/blob/main/src/config/types/pedestrian.ts) |
| `PedestrianConfig` | [PEDESTRIAN.md](PEDESTRIAN.md) | [src/config/types/pedestrian.ts](https://github.com/pasquelin/map3D/blob/main/src/config/types/pedestrian.ts) |
| `PedestrianHeadBobConfig` | [PEDESTRIAN.md](PEDESTRIAN.md) | [src/config/types/pedestrian.ts](https://github.com/pasquelin/map3D/blob/main/src/config/types/pedestrian.ts) |
| `PedestrianPhase` | [PEDESTRIAN.md](PEDESTRIAN.md) | [src/core/pedestrianState.ts](https://github.com/pasquelin/map3D/blob/main/src/core/pedestrianState.ts) |
| `PedestrianPlacementConfig` | [PEDESTRIAN.md](PEDESTRIAN.md) | [src/config/types/pedestrian.ts](https://github.com/pasquelin/map3D/blob/main/src/config/types/pedestrian.ts) |
| `PedestrianShortcuts` | [PEDESTRIAN.md](PEDESTRIAN.md) | [src/config/types/interaction.ts](https://github.com/pasquelin/map3D/blob/main/src/config/types/interaction.ts) |
| `PedestrianState` | [PEDESTRIAN.md](PEDESTRIAN.md) | [src/core/pedestrianState.ts](https://github.com/pasquelin/map3D/blob/main/src/core/pedestrianState.ts) |
| `PedestrianTransitionsConfig` | [PEDESTRIAN.md](PEDESTRIAN.md) | [src/config/types/pedestrian.ts](https://github.com/pasquelin/map3D/blob/main/src/config/types/pedestrian.ts) |
| `PerformanceConfig` | — | [src/config/types/performance.ts](https://github.com/pasquelin/map3D/blob/main/src/config/types/performance.ts) |
| `PickModifiers` | — | [src/core/Selectables.ts](https://github.com/pasquelin/map3D/blob/main/src/core/Selectables.ts) |
| `PinnedDockProps` | — | [src/react/components/PinnedDock.tsx](https://github.com/pasquelin/map3D/blob/main/src/react/components/PinnedDock.tsx) |
| `PinnedItem` | [DATA.md](DATA.md) | [src/react/components/PinnedDock.tsx](https://github.com/pasquelin/map3D/blob/main/src/react/components/PinnedDock.tsx) |
| `PlacedSymbolShape` | [PROPS.md](PROPS.md) | [src/react/components/SymbolMarkers.tsx](https://github.com/pasquelin/map3D/blob/main/src/react/components/SymbolMarkers.tsx) |
| `PlacesConfig` | — | [src/config/types/providers.ts](https://github.com/pasquelin/map3D/blob/main/src/config/types/providers.ts) |
| `Plugin` | [PLUGINS.md](PLUGINS.md) | [src/plugins/types.ts](https://github.com/pasquelin/map3D/blob/main/src/plugins/types.ts) |
| `PluginContext` | [PLUGINS.md](PLUGINS.md) | [src/plugins/types.ts](https://github.com/pasquelin/map3D/blob/main/src/plugins/types.ts) |
| `PluginDataContext` | [PLUGINS.md](PLUGINS.md) | [src/plugins/types.ts](https://github.com/pasquelin/map3D/blob/main/src/plugins/types.ts) |
| `PluginEntry` | — | [src/core/PluginRegistry.ts](https://github.com/pasquelin/map3D/blob/main/src/core/PluginRegistry.ts) |
| `PluginField` | [PLUGINS.md](PLUGINS.md) | [src/plugins/types.ts](https://github.com/pasquelin/map3D/blob/main/src/plugins/types.ts) |
| `PluginLayerContext` | [PLUGINS.md](PLUGINS.md) | [src/plugins/types.ts](https://github.com/pasquelin/map3D/blob/main/src/plugins/types.ts) |
| `PluginState` | — | [src/core/PluginRegistry.ts](https://github.com/pasquelin/map3D/blob/main/src/core/PluginRegistry.ts) |
| `PluginView` | [PLUGINS.md](PLUGINS.md) | [src/react/hooks/usePlugins.ts](https://github.com/pasquelin/map3D/blob/main/src/react/hooks/usePlugins.ts) |
| `PointerInterceptor` | [ENGINE.md](ENGINE.md) | [src/core/pointer.ts](https://github.com/pasquelin/map3D/blob/main/src/core/pointer.ts) |
| `PointerPhase` | — | [src/core/pointer.ts](https://github.com/pasquelin/map3D/blob/main/src/core/pointer.ts) |
| `PolyGeometry` | — | [src/core/Selectables.ts](https://github.com/pasquelin/map3D/blob/main/src/core/Selectables.ts) |
| `Preferences` | [PREFERENCES.md](PREFERENCES.md) | [src/config/preferences.ts](https://github.com/pasquelin/map3D/blob/main/src/config/preferences.ts) |
| `PreferencesStore` | — | [src/react/preferences/preferencesStore.ts](https://github.com/pasquelin/map3D/blob/main/src/react/preferences/preferencesStore.ts) |
| `ProviderRoute` | [RELATIONS.md](RELATIONS.md) | [src/relations/providers/RoutingProvider.ts](https://github.com/pasquelin/map3D/blob/main/src/relations/providers/RoutingProvider.ts) |
| `ProvidersConfig` | — | [src/config/types/providers.ts](https://github.com/pasquelin/map3D/blob/main/src/config/types/providers.ts) |
| `PublicTilesConfig` | — | [src/config/types/providers.ts](https://github.com/pasquelin/map3D/blob/main/src/config/types/providers.ts) |
| `QualityChoice` | [PREFERENCES.md](PREFERENCES.md) | [src/config/preferences.ts](https://github.com/pasquelin/map3D/blob/main/src/config/preferences.ts) |
| `QualityLevel` | [PREFERENCES.md](PREFERENCES.md) | [src/config/qualityPresets.ts](https://github.com/pasquelin/map3D/blob/main/src/config/qualityPresets.ts) |
| `ReadoutConfig` | — | [src/react/mapConfig.ts](https://github.com/pasquelin/map3D/blob/main/src/react/mapConfig.ts) |
| `ReadoutCorner` | — | [src/react/components/CameraReadout.tsx](https://github.com/pasquelin/map3D/blob/main/src/react/components/CameraReadout.tsx) |
| `ReadoutField` | — | [src/labels/readout.ts](https://github.com/pasquelin/map3D/blob/main/src/labels/readout.ts) |
| `ReadoutFormatter` | — | [src/labels/readout.ts](https://github.com/pasquelin/map3D/blob/main/src/labels/readout.ts) |
| `RelationApi` | [HOOKS.md](HOOKS.md) | [src/react/context.ts](https://github.com/pasquelin/map3D/blob/main/src/react/context.ts) |
| `RelationLayerProps` | [RELATIONS.md](RELATIONS.md) | [src/react/components/RelationLayer.tsx](https://github.com/pasquelin/map3D/blob/main/src/react/components/RelationLayer.tsx) |
| `RelationMenuContext` | — | [src/relations/relationMenu.ts](https://github.com/pasquelin/map3D/blob/main/src/relations/relationMenu.ts) |
| `RelationMenuPresets` | — | [src/relations/relationMenu.ts](https://github.com/pasquelin/map3D/blob/main/src/relations/relationMenu.ts) |
| `RelationRule` | [RELATIONS.md](RELATIONS.md) | [src/relations/core/types.ts](https://github.com/pasquelin/map3D/blob/main/src/relations/core/types.ts) |
| `RelationsConfig` | [RELATIONS.md](RELATIONS.md) | [src/react/mapConfig.ts](https://github.com/pasquelin/map3D/blob/main/src/react/mapConfig.ts) |
| `RelationSnapshot` | [RELATIONS.md](RELATIONS.md) | [src/relations/core/engine.ts](https://github.com/pasquelin/map3D/blob/main/src/relations/core/engine.ts) |
| `RelationStatusBarProps` | — | [src/react/components/RelationStatusBar.tsx](https://github.com/pasquelin/map3D/blob/main/src/react/components/RelationStatusBar.tsx) |
| `RemoveButtonProps` | — | [src/react/components/RemoveButton.tsx](https://github.com/pasquelin/map3D/blob/main/src/react/components/RemoveButton.tsx) |
| `RenderedSymbol` | [SYMBOLS.md](SYMBOLS.md) | [src/symbols/types.ts](https://github.com/pasquelin/map3D/blob/main/src/symbols/types.ts) |
| `RoutingCacheConfig` | — | [src/config/types/providers.ts](https://github.com/pasquelin/map3D/blob/main/src/config/types/providers.ts) |
| `RoutingConfig` | [RELATIONS.md](RELATIONS.md) | [src/config/types/providers.ts](https://github.com/pasquelin/map3D/blob/main/src/config/types/providers.ts) |
| `RoutingPresets` | — | [src/config/types/providers.ts](https://github.com/pasquelin/map3D/blob/main/src/config/types/providers.ts) |
| `RoutingProvider` | [RELATIONS.md](RELATIONS.md) | [src/relations/providers/RoutingProvider.ts](https://github.com/pasquelin/map3D/blob/main/src/relations/providers/RoutingProvider.ts) |
| `SaveTemplateOptions` | — | [src/react/hooks/useTemplates.ts](https://github.com/pasquelin/map3D/blob/main/src/react/hooks/useTemplates.ts) |
| `ScreenPoint` | — | [src/core/Projection.ts](https://github.com/pasquelin/map3D/blob/main/src/core/Projection.ts) |
| `SearchBoxProps` | — | [src/react/components/SearchBox.tsx](https://github.com/pasquelin/map3D/blob/main/src/react/components/SearchBox.tsx) |
| `SearchConfig` | — | [src/react/mapConfig.ts](https://github.com/pasquelin/map3D/blob/main/src/react/mapConfig.ts) |
| `SearchEntry` | [SEARCH.md](SEARCH.md) | [src/search/types.ts](https://github.com/pasquelin/map3D/blob/main/src/search/types.ts) |
| `SearchGroup` | [SEARCH.md](SEARCH.md) | [src/search/types.ts](https://github.com/pasquelin/map3D/blob/main/src/search/types.ts) |
| `SearchProvider` | — | [src/search/types.ts](https://github.com/pasquelin/map3D/blob/main/src/search/types.ts) |
| `SearchQueryOptions` | — | [src/search/types.ts](https://github.com/pasquelin/map3D/blob/main/src/search/types.ts) |
| `SearchQueryResult` | — | [src/search/types.ts](https://github.com/pasquelin/map3D/blob/main/src/search/types.ts) |
| `SearchResult` | [SEARCH.md](SEARCH.md) | [src/shared.ts](https://github.com/pasquelin/map3D/blob/main/src/shared.ts) |
| `SelectableConsumer` | — | [src/core/Selectables.ts](https://github.com/pasquelin/map3D/blob/main/src/core/Selectables.ts) |
| `SelectableGeometry` | — | [src/core/Selectables.ts](https://github.com/pasquelin/map3D/blob/main/src/core/Selectables.ts) |
| `SelectableGroup` | — | [src/core/Selectables.ts](https://github.com/pasquelin/map3D/blob/main/src/core/Selectables.ts) |
| `SelectableInfo` | — | [src/core/Selectables.ts](https://github.com/pasquelin/map3D/blob/main/src/core/Selectables.ts) |
| `SelectableKind` | — | [src/core/Selectables.ts](https://github.com/pasquelin/map3D/blob/main/src/core/Selectables.ts) |
| `SelectablePolicy` | — | [src/core/Selectables.ts](https://github.com/pasquelin/map3D/blob/main/src/core/Selectables.ts) |
| `SelectableProvider` | [ENGINE.md](ENGINE.md) | [src/core/Selectables.ts](https://github.com/pasquelin/map3D/blob/main/src/core/Selectables.ts) |
| `SelectableScreenItem` | — | [src/core/Selectables.ts](https://github.com/pasquelin/map3D/blob/main/src/core/Selectables.ts) |
| `SelectionBadgesProps` | [DRAWING.md](DRAWING.md) | [src/react/components/SelectionBadges.tsx](https://github.com/pasquelin/map3D/blob/main/src/react/components/SelectionBadges.tsx) |
| `SelectionConfig` | — | [src/config/types/selection.ts](https://github.com/pasquelin/map3D/blob/main/src/config/types/selection.ts) |
| `SelectionMode` | — | [src/relations/core/types.ts](https://github.com/pasquelin/map3D/blob/main/src/relations/core/types.ts) |
| `SelectMode` | [LABELS.md](LABELS.md) | [src/layers/draw/SelectionManager.ts](https://github.com/pasquelin/map3D/blob/main/src/layers/draw/SelectionManager.ts) |
| `ShapeData` | [ZONES.md](ZONES.md) | [src/layers/ShapeLayer.ts](https://github.com/pasquelin/map3D/blob/main/src/layers/ShapeLayer.ts) |
| `ShapeLayerProps` | — | [src/react/components/ShapeLayer.tsx](https://github.com/pasquelin/map3D/blob/main/src/react/components/ShapeLayer.tsx) |
| `ShapeMeta` | [DRAWING.md](DRAWING.md) | [src/layers/DrawLayer.ts](https://github.com/pasquelin/map3D/blob/main/src/layers/DrawLayer.ts) |
| `ShapePatch` | — | [src/layers/DrawLayer.ts](https://github.com/pasquelin/map3D/blob/main/src/layers/DrawLayer.ts) |
| `ShapeSymbol` | — | [src/layers/DrawLayer.ts](https://github.com/pasquelin/map3D/blob/main/src/layers/DrawLayer.ts) |
| `ShortcutsConfig` | — | [src/config/types/interaction.ts](https://github.com/pasquelin/map3D/blob/main/src/config/types/interaction.ts) |
| `SkyConfig` | — | [src/config/types/sky.ts](https://github.com/pasquelin/map3D/blob/main/src/config/types/sky.ts) |
| `StartupConfig` | — | [src/config/types/startup.ts](https://github.com/pasquelin/map3D/blob/main/src/config/types/startup.ts) |
| `StatContribution` | — | [src/core/viewStats.ts](https://github.com/pasquelin/map3D/blob/main/src/core/viewStats.ts) |
| `StatCounter` | — | [src/core/CounterRegistry.ts](https://github.com/pasquelin/map3D/blob/main/src/core/CounterRegistry.ts) |
| `StatField` | — | [src/core/viewStats.ts](https://github.com/pasquelin/map3D/blob/main/src/core/viewStats.ts) |
| `StatFormatter` | — | [src/labels/stats.ts](https://github.com/pasquelin/map3D/blob/main/src/labels/stats.ts) |
| `StaticMarker` | — | [src/data/types.ts](https://github.com/pasquelin/map3D/blob/main/src/data/types.ts) |
| `StatLevel` | — | [src/core/viewStats.ts](https://github.com/pasquelin/map3D/blob/main/src/core/viewStats.ts) |
| `StatsPanelProps` | — | [src/react/components/StatsPanel.tsx](https://github.com/pasquelin/map3D/blob/main/src/react/components/StatsPanel.tsx) |
| `StatsSection` | [PROPS.md](PROPS.md) | [src/react/components/StatsPanel.tsx](https://github.com/pasquelin/map3D/blob/main/src/react/components/StatsPanel.tsx) |
| `StatThreshold` | — | [src/core/viewStats.ts](https://github.com/pasquelin/map3D/blob/main/src/core/viewStats.ts) |
| `StorageKeysConfig` | — | [src/config/types/data.ts](https://github.com/pasquelin/map3D/blob/main/src/config/types/data.ts) |
| `StrokeStyle` | [THEME.md](THEME.md) | [src/layers/DrawLayer.ts](https://github.com/pasquelin/map3D/blob/main/src/layers/DrawLayer.ts) |
| `SwatchProps` | — | [src/react/components/Swatch.tsx](https://github.com/pasquelin/map3D/blob/main/src/react/components/Swatch.tsx) |
| `SymbolCatalog` | [SYMBOLS.md](SYMBOLS.md) | [src/symbols/types.ts](https://github.com/pasquelin/map3D/blob/main/src/symbols/types.ts) |
| `SymbolEntry` | [SYMBOLS.md](SYMBOLS.md) | [src/symbols/types.ts](https://github.com/pasquelin/map3D/blob/main/src/symbols/types.ts) |
| `SymbolGraphicSpec` | — | [src/layers/DrawLayer.ts](https://github.com/pasquelin/map3D/blob/main/src/layers/DrawLayer.ts) |
| `SymbolGraphicState` | — | [src/layers/DrawLayer.ts](https://github.com/pasquelin/map3D/blob/main/src/layers/DrawLayer.ts) |
| `SymbolMarkersProps` | — | [src/react/components/SymbolMarkers.tsx](https://github.com/pasquelin/map3D/blob/main/src/react/components/SymbolMarkers.tsx) |
| `SymbolRenderer` | [SYMBOLS.md](SYMBOLS.md) | [src/symbols/types.ts](https://github.com/pasquelin/map3D/blob/main/src/symbols/types.ts) |
| `SymbolRenderOptions` | — | [src/symbols/types.ts](https://github.com/pasquelin/map3D/blob/main/src/symbols/types.ts) |
| `SymbolsProviderConfig` | — | [src/config/types/providers.ts](https://github.com/pasquelin/map3D/blob/main/src/config/types/providers.ts) |
| `TagEntry` | [DATA.md](DATA.md) | [src/core/TagFilter.ts](https://github.com/pasquelin/map3D/blob/main/src/core/TagFilter.ts) |
| `TagFilterControlProps` | — | [src/react/components/TagFilterControl.tsx](https://github.com/pasquelin/map3D/blob/main/src/react/components/TagFilterControl.tsx) |
| `TagSelector` | [RELATIONS.md](RELATIONS.md) | [src/relations/core/types.ts](https://github.com/pasquelin/map3D/blob/main/src/relations/core/types.ts) |
| `Template` | [TEMPLATES.md](TEMPLATES.md) | [src/core/templates/types.ts](https://github.com/pasquelin/map3D/blob/main/src/core/templates/types.ts) |
| `TemplateCategory` | [TEMPLATES.md](TEMPLATES.md) | [src/core/templates/types.ts](https://github.com/pasquelin/map3D/blob/main/src/core/templates/types.ts) |
| `TemplateContent` | — | [src/core/templates/types.ts](https://github.com/pasquelin/map3D/blob/main/src/core/templates/types.ts) |
| `TemplateDrawPort` | — | [src/core/templates/TemplateRegistry.ts](https://github.com/pasquelin/map3D/blob/main/src/core/templates/TemplateRegistry.ts) |
| `TemplateMutateOptions` | — | [src/core/templates/TemplateRegistry.ts](https://github.com/pasquelin/map3D/blob/main/src/core/templates/TemplateRegistry.ts) |
| `TemplatePedestrianView` | [PEDESTRIAN.md](PEDESTRIAN.md) | [src/core/templates/types.ts](https://github.com/pasquelin/map3D/blob/main/src/core/templates/types.ts) |
| `TemplateProvider` | [TEMPLATES.md](TEMPLATES.md) | [src/core/templates/TemplateProvider.ts](https://github.com/pasquelin/map3D/blob/main/src/core/templates/TemplateProvider.ts) |
| `TemplatesConfig` | [TEMPLATES.md](TEMPLATES.md) | [src/config/types/providers.ts](https://github.com/pasquelin/map3D/blob/main/src/config/types/providers.ts) |
| `TemplatesPanelProps` | — | [src/react/components/TemplatesPanel.tsx](https://github.com/pasquelin/map3D/blob/main/src/react/components/TemplatesPanel.tsx) |
| `TemplateStats` | [TEMPLATES.md](TEMPLATES.md) | [src/core/templates/types.ts](https://github.com/pasquelin/map3D/blob/main/src/core/templates/types.ts) |
| `TemplatesView` | [HOOKS.md](HOOKS.md) | [src/react/hooks/useTemplates.ts](https://github.com/pasquelin/map3D/blob/main/src/react/hooks/useTemplates.ts) |
| `TemplateThumbProps` | — | [src/react/components/TemplateThumb.tsx](https://github.com/pasquelin/map3D/blob/main/src/react/components/TemplateThumb.tsx) |
| `TemplateView` | [TEMPLATES.md](TEMPLATES.md) | [src/core/templates/types.ts](https://github.com/pasquelin/map3D/blob/main/src/core/templates/types.ts) |
| `ThemeInput` | [THEME.md](THEME.md) | [src/theme/types.ts](https://github.com/pasquelin/map3D/blob/main/src/theme/types.ts) |
| `TileCredit` | — | [src/config/types/providers.ts](https://github.com/pasquelin/map3D/blob/main/src/config/types/providers.ts) |
| `TileMapType` | — | [src/config/types/providers.ts](https://github.com/pasquelin/map3D/blob/main/src/config/types/providers.ts) |
| `TileProvider` | [TILES.md](TILES.md) | [src/config/types/providers.ts](https://github.com/pasquelin/map3D/blob/main/src/config/types/providers.ts) |
| `Tiles3dConfig` | — | [src/config/types/providers.ts](https://github.com/pasquelin/map3D/blob/main/src/config/types/providers.ts) |
| `TilesConfig` | [TILES.md](TILES.md) | [src/config/types/providers.ts](https://github.com/pasquelin/map3D/blob/main/src/config/types/providers.ts) |
| `Tileset3dSource` | [TILES.md](TILES.md) | [src/core/tileset3d.ts](https://github.com/pasquelin/map3D/blob/main/src/core/tileset3d.ts) |
| `TileSource` | [TILES.md](TILES.md) | [src/core/tileSource.ts](https://github.com/pasquelin/map3D/blob/main/src/core/tileSource.ts) |
| `ToolbarApi` | [DRAWING.md](DRAWING.md) | [src/react/context.ts](https://github.com/pasquelin/map3D/blob/main/src/react/context.ts) |
| `ToolbarConfig` | — | [src/react/mapConfig.ts](https://github.com/pasquelin/map3D/blob/main/src/react/mapConfig.ts) |
| `ToolButtonProps` | — | [src/react/components/ToolButton.tsx](https://github.com/pasquelin/map3D/blob/main/src/react/components/ToolButton.tsx) |
| `ToolSettings` | — | [src/layers/draw/DrawSettings.ts](https://github.com/pasquelin/map3D/blob/main/src/layers/draw/DrawSettings.ts) |
| `TravelMode` | [RELATIONS.md](RELATIONS.md) | [src/relations/core/types.ts](https://github.com/pasquelin/map3D/blob/main/src/relations/core/types.ts) |
| `UseCameraResult` | [HOOKS.md](HOOKS.md) | [src/react/hooks/useCamera.ts](https://github.com/pasquelin/map3D/blob/main/src/react/hooks/useCamera.ts) |
| `UseDraggableOptions` | — | [src/react/hooks/useDraggable.ts](https://github.com/pasquelin/map3D/blob/main/src/react/hooks/useDraggable.ts) |
| `UseDropZoneOptions` | — | [src/react/hooks/useDropZone.ts](https://github.com/pasquelin/map3D/blob/main/src/react/hooks/useDropZone.ts) |
| `UseMapDropZoneOptions` | — | [src/react/hooks/useMapDropZone.ts](https://github.com/pasquelin/map3D/blob/main/src/react/hooks/useMapDropZone.ts) |
| `UseRepositionableOptions` | — | [src/react/hooks/useRepositionable.ts](https://github.com/pasquelin/map3D/blob/main/src/react/hooks/useRepositionable.ts) |
| `UseTemplatesOptions` | — | [src/react/hooks/useTemplates.ts](https://github.com/pasquelin/map3D/blob/main/src/react/hooks/useTemplates.ts) |
| `Viewport` | [DATA.md](DATA.md) | [src/data/types.ts](https://github.com/pasquelin/map3D/blob/main/src/data/types.ts) |
| `ViewportControllerOptions` | [DATA.md](DATA.md) | [src/data/ViewportController.ts](https://github.com/pasquelin/map3D/blob/main/src/data/ViewportController.ts) |
| `ViewStats` | — | [src/core/viewStats.ts](https://github.com/pasquelin/map3D/blob/main/src/core/viewStats.ts) |
| `WatermarkConfig` | — | [src/config/types/watermark.ts](https://github.com/pasquelin/map3D/blob/main/src/config/types/watermark.ts) |
| `ZIndexConfig` | — | [src/config/types/zindex.ts](https://github.com/pasquelin/map3D/blob/main/src/config/types/zindex.ts) |

<details>
<summary>Déclarations</summary>

```ts
type AltitudeForBoundsOptions = {
  margin?: number;
  minAltitude?: number;
  maxAltitude?: number;
};

type AnyPlugin = Plugin<any>;

type ApplyDefault = Exclude<ApplyMode, 'remove'>;

type ApplyMode = 'merge' | 'replace' | 'remove';

type ApplyViewOptions = {
  duration?: number;
};

type AutoLocale = 'auto' | (string & {});

type BarTip = (label: string, shortcut?: string | false) => Record<string, string>;

type BasemapState = {
  mode: MapMode;
  traffic: boolean;
  canPlan: boolean;
  can3d: boolean;
  trafficAvailable: boolean;
  canPickBuildings: boolean;
  credits: readonly TileCredit[];
};

type BasemapSupport = {
  hasBasemap2d: boolean;
  sourceSupportsTraffic: boolean;
  canBorrowTraffic: boolean;
  provider3d: TileProvider;
  has3dTileset: boolean;
  hasRelief: boolean;
  hasBuildings: boolean;
  credits: {
    plan: readonly TileCredit[];
    volume: readonly TileCredit[];
  };
};

type BindableAction = MoveAction | ViewAction;

type Bounds = {
  north: number;
  south: number;
  east: number;
  west: number;
};

type BuildingEnrichment = {
  loading: boolean;
  data: Record<string, unknown> | null;
  tags: string[];
  error: Error | null;
  byPlugin: (id: string) => EnrichmentState;
};

type BuildingEnrichmentResult = {
  attrs: Record<string, unknown>;
  tags?: string[];
};

type BuildingHighlight = 'hover' | 'active';

type BuildingHit = {
  ref: BuildingRef;
  info: BuildingInfo;
};

type BuildingInfo = {
  featureId: number | null;
  lat: number;
  lng: number;
  height: number;
  minHeight: number;
  props: Record<string, unknown>;
  bounds: Bounds;
};

type BuildingRef = {
  tileKey: string;
  index: number;
};

type BuildingsConfig = {
  tileUrl: string;
  sourceLayer: string;
  heightField: string;
  minHeightField: string;
  hideField: string;
  colorField: string;
  defaultHeight: number;
  maxHeight: number;
  positionPrecision: 'int16' | 'float32';
  zoom: number;
  maxViewAltitude: number;
  requestAltitudeFactor: number;
  maxViewDistance: number;
  margin: number;
  maxInflight: number;
  workerPoolSize: number;
  maxRequest: number;
  maxAttempts: number;
  retryDelays: readonly number[];
  pickFields: readonly string[];
} & TileCacheBudget;

type CameraCommands = {
  flyTo: Camera['flyTo'];
  follow: (getPos: () => LatLng | null) => () => void;
  moveTo: (dest: Partial<LatLng> & {
    altitude?: number;
  }, opts?: FlyOptions) => void;
  fitBounds: (bounds: Bounds, opts?: FitBoundsOptions) => void;
  setCenter: (p: LatLng) => void;
  panTo: (p: LatLng, opts?: FlyOptions) => void;
  setZoom: (zoom: number, opts?: {
    duration?: number;
  }) => void;
  getZoom: () => number;
};

type CameraConfig = {
  minZoom: number;
  maxZoom: number;
  maxZoom3d: number;
  maxTilt: number;
  fov: number;
  maxTilt3d: number;
  maxTilt2d: number;
  tiltStep: number;
  zoomFactor: {
    in: number;
    out: number;
  };
  maxDistanceFactor: number;
  maxAltitudeFactor: number;
  minGroundClearance: number;
  keyPan: {
    speed: number;
    boost: number;
  };
  followAltitude: {
    min: number;
    max: number;
  };
  fitBounds: {
    margin: number;
    minAltitude: number;
    maxAltitude: number;
  };
};

type CameraMode = 'orbit' | 'pedestrian';

type CameraMoveEpsilon = {
  deg: number;
  altitudeRatio: number;
  altitudeMinMeters: number;
};

type CameraReadoutProps = {
  corner?: ReadoutCorner;
  fields?: readonly ReadoutField[];
  refreshMs?: number;
  className?: string;
};

type CameraState = {
  lat: number;
  lng: number;
  altitude: number;
  heading: number;
  tilt: number;
};

type CaptureBackground = 'opaque' | 'transparent';

type CaptureConfig = {
  format: CaptureFormat;
  quality: number;
  scale: 1 | 2;
  background: CaptureBackground;
};

type CaptureFormat = 'png' | 'jpeg' | 'webp';

type CaptureOptions = {
  format?: CaptureFormat;
  quality?: number;
  scale?: 1 | 2;
  background?: CaptureBackground;
  overlay?: boolean;
  rasterizeOverlay?: OverlayRasterizer;
};

type CaptureProps = {
  rasterizeOverlay?: OverlayRasterizer;
  onCapture?: (blob: Blob, meta: {
    format: CaptureFormat;
  }) => void;
  onMail?: (blob: Blob, meta: {
    format: CaptureFormat;
  }) => void;
};

type CatalogAction = {
  id: string;
  icon: string;
  label: string;
  run(item: CatalogItem, source: CatalogSource): void;
  hidden?(item: CatalogItem): boolean;
  disabled?(item: CatalogItem): boolean;
};

type CatalogApi = {
  selection: readonly CatalogKey[];
  isShown: (key: CatalogKey) => boolean;
  isPending: (key: CatalogKey) => boolean;
  hasError: (key: CatalogKey) => boolean;
  toggle: (source: CatalogBrowseSource, item: CatalogItem, opts?: {
    fit?: boolean;
  }) => void;
  setMany: (source: CatalogBrowseSource, items: readonly CatalogItem[], shown: boolean, opts?: {
    fit?: boolean;
  }) => void;
  rememberGroup: (source: CatalogBrowseSource, parentId: CatalogId, children: readonly CatalogItem[]) => void;
  groupState: (parentKey: CatalogKey) => GroupCheck;
  focus: (source: CatalogBrowseSource, item: CatalogItem) => void;
  clear: () => void;
  shapes: readonly ShapeData[];
  markers: readonly MarkerData[];
  toggleSource: (id: string, on?: boolean) => void;
};

type CatalogBadge = {
  icon?: string;
  text?: string;
  color?: string;
  label: string;
};

type CatalogBrowseSource = CatalogSourceBase & {
  kind?: 'browse';
  list(req: CatalogRequest): Promise<CatalogPage>;
  geometry(id: CatalogId, signal: AbortSignal): Promise<ShapeData[]>;
  markers?(id: CatalogId, signal: AbortSignal): Promise<MarkerData[]>;
  children?(id: CatalogId, req: CatalogRequest): Promise<CatalogPage>;
  actions?: readonly CatalogAction[];
  checkable?: boolean;
};

type CatalogContent = {
  shapes: readonly ShapeData[];
  markers: readonly MarkerData[];
};

type CatalogControlProps = {
  position?: 'left' | 'right';
  tipId?: string;
  shortcut?: string | false;
  grouped?: boolean;
};

type CatalogId = string | number;

type CatalogItem = {
  id: CatalogId;
  title: string;
  icon?: string;
  color?: string;
  badges?: readonly CatalogBadge[];
  bounds?: Bounds;
  disabled?: boolean;
  hasChildren?: boolean;
  group?: string;
};

type CatalogKey = string;

type CatalogPage = {
  items: readonly CatalogItem[];
  total?: number;
  nextCursor?: string;
};

type CatalogRequest = {
  query: string;
  cursor?: string;
  limit: number;
  signal: AbortSignal;
};

type CatalogSettings = {
  persist: boolean;
  fitOnAdd: boolean;
};

type CatalogSettingsApi = CatalogSettings & {
  setPersist: (v: boolean) => void;
  setFitOnAdd: (v: boolean) => void;
};

type CatalogSource = CatalogBrowseSource | CatalogToggleSource;

type CatalogSourceBase = {
  id: string;
  label: string;
  icon: string;
  family?: string;
  total?: number;
};

type CatalogToggleSource = CatalogSourceBase & {
  kind: 'toggle';
  source: DataSource<MarkerData>;
  markerLayer?: MarkerLayerDecl;
};

type ClusterChrome<T = unknown> = {
  icon?: (c: ClusterInfo) => string;
  typeIcon?: (type: string) => ReactNode;
  typeLabel?: (type: string) => string;
  tooltip?: (cluster: ClusterInfo, members: MarkerData<T>[], segmentType?: string) => {
    title?: ReactNode;
    content?: ReactNode;
  } | null;
};

type ClusterContributor = {
  key: string;
  points(): readonly MarkerData[];
  idOf(m: MarkerData): string | number;
  place(placement: ClusterPlacement): void;
  row?(m: MarkerData): ClusterRow;
  coreSize?(): number;
  coreMinZoom?: number;
};

type ClusterEntry = {
  kind: 'marker';
  key: string;
  markerId: string | number;
  position: LatLng;
  type: string;
} | {
  kind: 'cluster';
  key: string;
  clusterId: number;
  position: LatLng;
  cluster: ClusterInfo;
};

type ClusterInfo = {
  total: number;
  counts: Record<string, number>;
  types: string[];
  position: LatLng;
  core?: {
    id: string | number;
    type: string;
    image: string;
    size: number;
    attention: boolean;
  };
};

type ClusteringConfig = {
  radius: number;
  minPoints: number;
  maxZoom: number;
  levelQuantization: number;
  spiderfyZoom: number;
  inseparable: 'spiderfy' | 'list';
};

type ClusterPlacement = {
  absorbed: ReadonlySet<string | number>;
  moved: ReadonlyMap<string | number, LatLng>;
};

type ClusterPoint = {
  uid: string;
  marker: MarkerData;
  owner: ClusterContributor;
};

type ClusterRow = {
  label: string;
  avatar?: string;
  icon?: string;
  color: string;
  activate(modifiers: PickModifiers): MenuItem[];
  menu(): MenuItem[];
};

type ClusterSurfaceProps = {
  enabled?: boolean;
  size?: number;
} & ClusterChrome;

type ConfirmProps = {
  message: string;
  confirmLabel: string;
  cancelLabel: string;
  danger?: boolean;
  onConfirm: () => void;
  onCancel: () => void;
};

type ControlGroup = 'drag' | 'compass' | 'layers' | 'target' | 'pedestrian' | 'zoom' | 'fullscreen';

type ControlsConfig = MapControlsProps;

type ControlShortcuts = {
  north: string | false;
  zoomIn: string | false;
  zoomOut: string | false;
  tilt: string | false;
  globe: string | false;
  graticule: string | false;
  layers: string | false;
  catalog: string | false;
  fullscreen: string | false;
  basemap: string | false;
  traffic: string | false;
  pedestrian: string | false;
};

type CoordFormat = 'auto' | 'dms' | 'dm' | 'deg';

type DashStyle = {
  length: number;
  gap: number;
  speed: number;
  gapOpacity: number;
};

type DataConfig = {
  viewportDebounceMs: number;
  positionSaveDebounceMs: number;
  storageKeys: StorageKeysConfig;
  search: DataSearchConfig;
};

type DataSearchConfig = {
  minQuery: number;
  debounceMs: number;
  limitPerGroup: number;
  historySize: number;
  flyAltitude: number;
  fitPadding: number;
  resolveLimit: number;
};

interface DataSource<T> {
  minZoom?: number;
  load(viewport: Viewport, signal: AbortSignal): Promise<T[]>;
}

type DeepPartial<T> = {
  [K in keyof T]?: T[K] extends readonly unknown[] ? T[K] : T[K] extends (...args: never[]) => unknown ? T[K] : T[K] extends object ? DeepPartial<T[K]> : T[K];
};

type DeviceCaps = {
  cores: number;
  memory: number;
  dpr: number;
};

type DiffResult<T> = {
  entered: T[];
  updated: T[];
  exitedKeys: Array<string | number>;
};

type DockConfig<T = unknown> = PinnedDockProps<T>;

type DragEnd = {
  payload: DragPayload;
  droppedZone: string | null;
};

type DraggablePanel<E extends HTMLElement = HTMLDivElement> = {
  panelRef: RefObject<E | null>;
  style: CSSProperties | undefined;
  gripProps: GripProps;
  pinned: boolean;
  reset: () => void;
};

type DragMode = 'pan' | 'rotate';

type DragPayload<T = unknown> = {
  type: string;
  id: string | number;
  data?: T;
};

type DragState = {
  payload: DragPayload;
  ghost: unknown;
  ghostClassName?: string;
  x: number;
  y: number;
  overZone: string | null;
};

type DrawAction = 'selectRect' | 'selectPoly' | 'selectLasso' | 'selectBuilding' | 'erasePoint' | 'eraseSelect';

type DrawConfig = Omit<DrawLayerProps, 'children'> & {
  selectionBadges?: false | SelectionBadgesProps;
};

type DrawConstraints = {
  limits?: ShapeData[];
  maxAreaM2?: number;
  noOverlap?: boolean;
};

type DrawDefaults = {
  color: string;
  fillColor?: string;
  width: number;
  fillOpacity: number;
  strokeOpacity?: number;
  stroke?: StrokeStyle;
  radius?: number;
};

type Drawing = {
  id: string;
  kind: DrawTool;
  title?: string;
  points: LatLng[];
  color: string;
  fillColor?: string;
  width: number;
  fillOpacity: number;
  strokeOpacity?: number;
  stroke?: StrokeStyle;
  radius?: number;
  locked?: boolean;
  closed: boolean;
  tags: string[];
  meta?: ShapeMeta;
  symbol?: ShapeSymbol;
};

type DrawingApi = {
  tool: DrawTool | null;
  setTool: (tool: DrawTool | null) => void;
  selectMode: SelectMode;
  setSelectMode: (mode: SelectMode) => void;
  eraseMode: EraseMode;
  setEraseMode: (mode: EraseMode) => void;
  selection: readonly string[];
  markerSelection: ReadonlyArray<string | number>;
  pathSelection: ReadonlyArray<string | number>;
  clusterGroups: ReadonlyArray<{
    id: string;
    label: string;
    memberIds: (string | number)[];
    counts?: Record<string, number>;
  }>;
  selectionDetails: ReadonlyArray<{
    id: string;
    kind: DrawTool;
  }>;
  select: (ids: readonly string[]) => void;
  deselectMarkers: (ids: ReadonlyArray<string | number>) => void;
  deselectPaths: (ids: ReadonlyArray<string | number>) => void;
  deselectClusterGroup: (id: string | number) => void;
  deselectClusterMember: (key: string | number, memberId: string | number) => void;
  clearSelection: () => void;
  selectAll: () => void;
  deleteSelection: () => void;
  duplicateSelection: () => void;
  setStyle: (patch: DrawStyle) => void;
  currentStyle: DrawStyle;
  selectionHasRect: boolean;
  selectionBoxEl: SVGRectElement | null;
  settings: DrawSettings;
  lock: (ids: readonly string[]) => void;
  unlock: (ids: readonly string[]) => void;
  undo: () => void;
  redo: () => void;
  canUndo: boolean;
  canRedo: boolean;
  canErase: boolean;
  clear: () => void;
  toGeoJSON: () => GeoJSONFeatureCollection;
  fromGeoJSON: (fc: GeoJSONFeatureCollection) => void;
  getShapes: () => DrawnShape[];
  getShape: (id: string) => DrawnShape | null;
  getLastShape: () => DrawnShape | null;
  addShape: (shape: NewShape, opts?: MutateOptions) => string | undefined;
  updateShape: (id: string, patch: ShapePatch, opts?: MutateOptions) => boolean;
  removeShape: (id: string, opts?: MutateOptions) => boolean;
  replaceShapes: (shapes: readonly NewShape[], opts?: MutateOptions) => void;
  shortcuts: Record<DrawTool | DrawAction, string | false>;
  tools: readonly DrawTool[];
  symbols: {
    enabled: boolean;
    catalog: SymbolCatalog;
    render: (key: string, opts?: SymbolRenderOptions) => RenderedSymbol | null;
    ready: boolean;
    affiliation: string;
    setAffiliation: (variant: string) => void;
    paletteOpen: boolean;
    setPaletteOpen: (open: boolean) => void;
    place: (key: string, at: LatLng, variant?: string) => string | null;
    count: number;
    graphic: SymbolGraphicState | null;
    startGraphic: (key: string) => boolean;
    finishGraphic: () => string | null;
    cancelGraphic: () => void;
    setGraphicTitle: (title: string) => void;
  };
};

type DrawLayerProps = {
  tools?: DrawTool[];
  selectModes?: SelectMode[];
  eraseModes?: EraseMode[];
  shortcuts?: Partial<Record<DrawTool | DrawAction, string | false>>;
  defaults?: {
    color?: string;
    width?: number;
    fillOpacity?: number;
  };
  presets?: Partial<DrawPresets>;
  settingsStorage?: 'local' | 'none';
  settingsStorageKey?: string;
  value?: GeoJSONFeatureCollection;
  onChange?: (geojson: GeoJSONFeatureCollection) => void;
  onSelectionChange?: (ids: string[], markerIds: ReadonlyArray<string | number>, pathIds: ReadonlyArray<string | number>) => void;
  onShapeAdd?: (shape: DrawnShape) => void;
  onShapeUpdate?: (shape: DrawnShape) => void;
  onShapeDelete?: (shape: DrawnShape) => void;
  onErase?: (result: EraseResult) => void;
  onShapeEdit?: (shape: DrawnShape) => void;
  constraints?: DrawConstraints;
  onReject?: (reason: DrawRejectReason, shape: DrawnShape) => void;
  symbols?: {
    enabled?: boolean;
    catalog?: SymbolCatalog;
    renderer?: SymbolRenderer;
    defaultVariant?: string;
    cluster?: SymbolMarkersProps['cluster'];
    minZoom?: number;
  };
  markerMenu?: (m: MarkerData<unknown>) => MenuItem[];
  children?: ReactNode;
};

type DrawnShape = {
  id: string;
  kind: DrawTool;
  title?: string;
  points: LatLng[];
  closed: boolean;
  style: DrawStyle;
  tags: string[];
  locked?: boolean;
  meta?: ShapeMeta;
  symbol?: ShapeSymbol;
};

type DrawPresets = {
  widths: readonly number[];
  strokeOpacities: readonly number[];
  fillOpacities: readonly number[];
  radii: readonly number[];
};

type DrawRejectReason = 'outOfLimits' | 'maxArea' | 'overlap';

type DrawStyle = {
  color?: string;
  fillColor?: string;
  width?: number;
  fillOpacity?: number;
  strokeOpacity?: number;
  stroke?: StrokeStyle;
  radius?: number;
};

type DrawStylePanelProps = {
  position?: 'left' | 'right';
  tip?: BarTip;
};

type DrawTool = 'select' | 'line' | 'polygon' | 'rect' | 'circle' | 'freehand' | 'arrow' | 'measure' | 'erase' | 'symbol';

type DrawToolbarAutoHide = {
  erase: boolean;
  history: boolean;
};

type DrawToolbarConfig = {
  minZoom: number;
  autoHide: DrawToolbarAutoHide;
};

type DrawToolbarProps = {
  position?: 'left' | 'right';
  minZoom?: number;
  tools?: DrawTool[];
  selectModes?: SelectMode[];
  eraseModes?: EraseMode[];
  measureTools?: MeasureTool[];
  components?: SlotConfig<DrawToolbarSection>;
  extraTools?: ReactNode;
};

type DrawToolbarSection = 'navigate' | 'select' | 'symbol' | 'measure' | 'erase' | 'lens' | 'plugins' | 'stylePanel' | 'settings' | 'undo' | 'redo' | 'clear';

type DrawToolShortcuts = {
  select: string | false;
  selectRect: string | false;
  selectPoly: string | false;
  selectBuilding: string | false;
  selectLasso: string | false;
  line: string | false;
  polygon: string | false;
  rect: string | false;
  circle: string | false;
  freehand: string | false;
  arrow: string | false;
  measure: string | false;
  erase: string | false;
  erasePoint: string | false;
  eraseSelect: string | false;
  symbol: string | false;
};

type DropPoint = {
  x: number;
  y: number;
};

type DropZone = {
  accept?: (payload: DragPayload) => boolean;
  onDrop: (payload: DragPayload, point: DropPoint) => void;
};

type EditShortcut = {
  key: string;
  mod?: 'mod' | 'ctrl' | 'meta';
  shift?: boolean;
} | false;

type EditShortcuts = {
  undo: EditShortcut;
  redo: EditShortcut;
  redoAlt: EditShortcut;
  selectAll: EditShortcut;
  duplicate: EditShortcut;
  delete: readonly string[];
  closePolygon: string | false;
  nudgePx: number;
  nudgeFastPx: number;
};

type EnrichmentState = {
  loading: boolean;
  data: Record<string, unknown> | null;
  tags: string[];
  error: Error | null;
};

type ErasableItem = {
  id: string | number;
  ring: readonly LatLng[];
  closed: boolean;
  kind: HostLayerKind;
};

type ErasableProvider = {
  readonly kind: HostLayerKind;
  items(): ErasableItem[];
  has(): boolean;
};

type EraseConfig = {
  targets: Record<EraseTarget, boolean>;
};

type EraseMode = 'point' | 'select';

type EraseResult = {
  shapes: DrawnShape[];
  paths: Array<string | number>;
  hostShapes: Array<string | number>;
};

type EraseTarget = 'drawing' | 'measure' | 'symbol' | HostLayerKind;

type FetchPolicy = {
  timeoutMs: number;
  retries: number;
  backoffMs: number;
};

type FitBoundsOptions = AltitudeForBoundsOptions & {
  padding?: FitPadding;
  duration?: number;
};

type FitPadding = number | {
  top?: number;
  right?: number;
  bottom?: number;
  left?: number;
};

type FlyOptions = {
  duration?: number;
  altitude?: number;
  tag?: string;
};

type FrameContext = {
  camera: THREE.PerspectiveCamera;
  cameraState: CameraState;
  projection: Projection;
  view: MapView;
  size: {
    width: number;
    height: number;
  };
  dt: number;
  invalidate(): void;
};

type GeoJSONFeatureCollection = {
  type: 'FeatureCollection';
  features: GeoJSONFeature[];
};

type GooglePlacesOptions = {
  apiKey: string;
  language?: string;
  region?: string;
  limit?: number;
  config?: PlacesConfig;
};

type GoogleRoutesOptions = {
  apiKey: string;
  language?: string;
  region?: string;
  config?: RoutingConfig;
};

type GraticuleApi = {
  visible: boolean;
  setVisible: (on: boolean) => void;
  toggle: () => void;
};

type GraticuleConfig = {
  enabled: boolean;
  targetLines: number;
  levelHysteresis: number;
  levelRangeDeg: readonly [number, number] | null;
  segmentsPerLine: number;
  maxLines: number;
  bandScreens: number;
  latLimitDeg: number;
  heightOffsetMeters: number;
  heightToleranceMeters: number;
  opacity: number;
  remarkableOpacity: number;
  dash: {
    dash: number;
    gap: number;
  } | null;
  remarkable: {
    enabled: boolean;
    parallels: readonly {
      lat: number;
      labelKey: string;
    }[];
    meridians: readonly {
      lng: number;
      labelKey: string;
    }[];
  };
  tiltFade: {
    start: number;
    end: number;
  };
  fadeMs: number;
  levelFadeMs: number;
  labels: {
    enabled: boolean;
    placement: 'center-cross' | 'edges';
    maxLabels: number;
    spacingPx: number;
    rotate: boolean;
    format: CoordFormat;
    remarkableNames: boolean;
    idleOpacity: number;
    hoverPaddingPx: number;
  };
};

type GripProps = {
  onPointerDown: (e: PointerEvent<HTMLElement>) => void;
  onPointerMove: (e: PointerEvent<HTMLElement>) => void;
  onPointerUp: () => void;
  onPointerCancel: () => void;
};

type GroundSampleConfig = {
  ttlMs: number;
  cellDeg: number;
  cacheMaxCells: number;
  rayOriginMeters: number;
  rayFarMeters: number;
  radiusMeters: number;
  samples: number;
};

type GroupCheck = {
  state: 'on' | 'off' | 'mixed';
  shown: number;
  total: number;
};

type Hit<T> = {
  item: T;
  score: number;
  distance: number;
};

type HostLayerKind = 'path' | 'shape';

type ImmersionLevel = 'explore' | 'full';

type InteractionConfig = {
  shapeHitTolerancePx: number;
  linkHitTolerancePx: number;
  closeSnapPx: number;
  lockFlashMs: number;
  clickSlopPx: number;
  dragSlopPx: number;
  repositionSlopPx: number;
  cleanClickPx: number;
  lassoMinStepPx: number;
  duplicateOffsetPx: number;
  longPressMs: number;
  minScale: number;
  damping: boolean;
  lens: {
    minDragPx: number;
    minSizePx: number;
  };
  history: {
    coalesceMs: number;
    depth: number;
  };
  menu: {
    hoverIntentMs: number;
    submenuCloseMs: number;
  };
  buildingPick: {
    cursor: string;
  };
  hubHitTolerancePx: number;
  repositionHitPx: number;
  clickSuppressMs: number;
  freehandMinStepPx: number;
  targetZoom: number;
  pinnedFlyZoom: number;
  barMinScale: number;
  tooltip: {
    flipBelowPx: number;
    clampMarginPx: number;
    offsetBelowPx: number;
    offsetAbovePx: number;
  };
  spiderfy: {
    pairRadiusRatio: number;
    minRingRatio: number;
    gapPx: number;
    zoomEpsilon: number;
  };
  clusterOpenZoom: {
    expansion: number;
    max: number;
  };
  symbols: {
    sizePx: number;
    previewSizePx: number;
    graphic: {
      width: number;
      fillOpacity: number;
    };
  };
  shortcuts: ShortcutsConfig;
};

type InteractiveMode = boolean | 'view';

type KeyboardLayout = 'azerty' | 'qwerty';

type LatLng = {
  lat: number;
  lng: number;
};

type Layer = {
  update(ctx: FrameContext): void;
  project(ctx: FrameContext): void;
  dispose(): void;
  setConfig?(config: MapConfig): void;
  setGrounded?(grounded: boolean): void;
};

type LayerSpec = MarkersSpec | (WithId & {
  kind: 'shapes';
} & ShapeLayerProps) | (WithId & {
  kind: 'paths';
} & PathLayerProps);

type LensApi = {
  active: boolean;
  activate: () => void;
  deactivate: () => void;
  toggle: () => void;
  shortcut: string | null;
};

type LensLayerProps<T = unknown> = LensOptions<T> & {
  children?: ReactNode;
};

type LensOptions<T = unknown> = {
  getId?: (m: MarkerData<T>) => string | number;
  renderItem?: LensRenderItem<T>;
  actions?: MarkerListAction<T>[];
  menu?: (m: MarkerData<T>) => MenuItem[];
  markerTypeLabel?: (type: string) => string;
  shortcut?: string | null;
  targetZoom?: number;
};

type LensPanelProps<T = unknown> = {
  markers: MarkerData<T>[];
  hidden?: ReadonlySet<string | number>;
  getId: (m: MarkerData<T>) => string | number;
  anchor: {
    x: number;
    y: number;
  };
  onRemove: (id: string | number) => void;
  onClose: () => void;
  renderItem?: LensRenderItem<T>;
  actions?: MarkerListAction<T>[];
  menu?: (m: MarkerData<T>) => MenuItem[];
  targetZoom?: number;
  markerTypeLabel?: (type: string) => string;
};

type LensRect = {
  x: number;
  y: number;
  w: number;
  h: number;
};

type LensRenderItem<T = unknown> = (marker: MarkerData<T>) => ReactNode;

type Link = {
  id: string;
  from: MapPoint;
  to: MapPoint;
  status: LinkStatus;
  distanceMeters: number | null;
  durationSeconds: number | null;
  rank: number | null;
  color: string;
  route: ProviderRoute | null;
};

type LinkLayerDefaults = {
  renderOrder: number;
  casingWidth: number;
  casingColor: string;
  hoverDarken: number;
};

type LinkStatus = 'pending' | 'ready' | 'unavailable';

type LinkVisual = {
  id: string;
  disc?: {
    center: LatLng;
    radiusPx: number;
  };
  points: LatLng[];
  color: string;
  colors?: readonly string[];
  opacity: number;
  width: number;
  label: string | null;
  rank?: number | null;
  slot?: boolean;
  hovered?: boolean;
  traced?: boolean;
  dash?: DashStyle;
};

type MapConfig = {
  providers: ProvidersConfig;
  interaction: InteractionConfig;
  performance: PerformanceConfig;
  camera: CameraConfig;
  style: {
    zIndex: ZIndexConfig;
    renderOrder: RenderOrderConfig;
  };
  clustering: ClusteringConfig;
  markers: MarkersConfig;
  data: DataConfig;
  startup: StartupConfig;
  sky: SkyConfig;
  pedestrian: PedestrianConfig;
  graticule: GraticuleConfig;
  catalog: CatalogConfig;
  watermark: WatermarkConfig;
  capture: CaptureConfig;
  selection: SelectionConfig;
  erase: EraseConfig;
  toolbar: DrawToolbarConfig;
};

type MapControlAction = 'north' | 'zoomIn' | 'zoomOut' | 'tilt' | 'globe' | 'graticule' | 'layers' | 'catalog' | 'fullscreen' | 'basemap' | 'traffic' | 'pedestrian';

type MapControlButton = 'pan' | 'rotate' | 'compass' | 'zoomIn' | 'zoomOut' | 'tilt' | 'globe' | 'graticule' | 'layers' | 'catalog' | 'fullscreen' | 'mode3d' | 'plan' | 'traffic' | 'target' | 'pedestrian';

type MapControlsProps = {
  position?: 'left' | 'right';
  components?: SlotConfig<ControlGroup>;
  buttons?: Partial<Record<MapControlButton, boolean>>;
  shortcuts?: Partial<Record<MapControlAction, string | false>>;
  tagLabel?: (tag: string) => string;
  templates?: false | TemplatesPanelProps;
  target?: MapControlTarget;
};

type MapControlTarget = {
  position: LatLng;
  label?: string;
  zoom?: number;
  onlyWhenOutOfView?: boolean;
};

type MapEngineOptions = {
  canvas: HTMLCanvasElement;
  center: LatLng;
  zoom: number;
  background: string;
  oceanColor: string;
  landColor?: string;
  hazeColor?: string;
  buildingColor?: string;
  buildingRoofColor?: string;
  buildingRoofLighten?: number;
  buildingSunAzimuth?: number;
  buildingShadeMin?: number;
  buildingHoverColor?: string;
  buildingSelectColor?: string;
  googleMapsApiKey?: string;
  tileset3d?: Tileset3dSource | undefined;
  mapMode?: MapMode;
  fallbackGlobe: boolean;
  errorTarget?: number;
  intro?: boolean;
  tagStorageKey?: string | null;
  pluginStorageKey?: string | null;
  templateStorageKey?: string | null;
  config?: MapConfig;
  fov?: number;
};

type MapEvents = {
  camera: CameraState;
  viewport: MapView;
  click: {
    latLng: LatLng;
    originalEvent: PointerEvent;
  };
  dragmode: DragMode;
  basemap: BasemapState;
  pedestrian: PedestrianState;
  buildingpickmode: boolean;
  graticule: boolean;
  buildingclick: {
    hit: BuildingHit;
    originalEvent: PointerEvent;
  };
  templatesave: Template;
  templateremove: {
    id: string;
  };
  templateapply: {
    id: string;
    mode: ApplyMode;
  };
  ready: MapEngine;
};

type MapHandle = {
  readonly engine: MapEngine;
  readonly camera: Camera;
  readonly pedestrian: PedestrianApi;
  readonly drawing: DrawingApi | null;
  readonly lens: LensApi | null;
  readonly relations: RelationApi | null;
  capture: (opts?: CaptureOptions) => Promise<Blob>;
};

type MapLabels = {
  controls: {
    pan: string;
    rotate: string;
    north: string;
    zoomIn: string;
    zoomOut: string;
    tilt: string;
    globe: string;
    graticule: string;
    fullscreen: string;
    target: string;
    mode3d: string;
    traffic: string;
    pedestrian: string;
    pedestrianExit: string;
    immersion: string;
    pedestrianHint: string;
  };
  tags: {
    button: string;
    searchPlaceholder: string;
    empty: string;
    noMatch: string;
    showAll: string;
  };
  catalog: {
    button: string;
    searchPlaceholder: string;
    empty: string;
    noMatch: string;
    loading: string;
    error: string;
    retry: string;
    itemError: string;
    add: string;
    remove: string;
    focus: string;
    expand: string;
    collapse: string;
    groupCount: string;
    groupCountLabel: string;
    sourceShown: string;
    numberLocale: string;
    settings: {
      title: string;
      persist: string;
      fitOnAdd: string;
      clear: string;
    };
  };
  symbols: {
    button: string;
    searchPlaceholder: string;
    dragHint: string;
    noMatch: string;
    affiliation: string;
    multiPointHint: string;
    graphicInstructions: string;
    graphicProgress: string;
    graphicTitle: string;
    graphicFinish: string;
    graphicCancel: string;
    delete: string;
    categories: Record<string, string>;
    affiliations: Record<string, string>;
    catalog: Record<string, {
      label?: string;
      description?: string;
    }>;
  };
  plugins: {
    button: string;
    title: string;
    empty: string;
    toggle: string;
    reset: string;
    clear: string;
  };
  templates: {
    title: string;
    save: string;
    saveHint: string;
    name: string;
    empty: string;
    delete: string;
    deleteConfirm: string;
    confirm: string;
    cancel: string;
    rename: string;
    update: string;
    updateConfirm: string;
    apply: string;
    applyMode: string;
    merge: string;
    replace: string;
    remove: string;
    export: string;
    import: string;
    shared: string;
    readOnly: string;
    defaultName: string;
    importedName: string;
    category: {
      shapes: string;
      freehand: string;
      symbols: string;
    };
    stats: {
      pair: string;
      bytes: string;
    };
    view: string;
    viewHint: string;
    hasView: string;
    error: string;
  };
  search: {
    placeholder: string;
    inputLabel: string;
    noResults: string;
    noResultsInGroup: string;
    historyTitle: string;
    clearHistory: string;
    clearInput: string;
    scopeAll: string;
    scopeLabel: string;
    groups: {
      shape: string;
      draw: string;
      symbol: string;
      place: string;
    };
  };
  toolbar: {
    navigate: string;
    undo: string;
    redo: string;
    clearAll: string;
    clearAllDescription: string;
  };
  tools: Record<DrawTool, string>;
  selectModes: Record<SelectMode, {
    label: string;
    description: string;
  }>;
  eraseModes: Record<EraseMode, {
    label: string;
    description: string;
  }>;
  buildingPick: {
    label: string;
    description: string;
  };
  measureTools: Record<MeasureTool, {
    label: string;
    description: string;
  }>;
  graticule: {
    remarkable: Record<string, string>;
    format: {
      deg: string;
      dm: string;
      dms: string;
    };
    hemisphere: {
      north: string;
      south: string;
      east: string;
      west: string;
    };
  };
  style: {
    fill: string;
    stroke: string;
    swap: string;
    color: string;
    customColor: string;
    border: string;
    noBorder: string;
    borderWidth: string;
    strokeStyle: string;
    solid: string;
    dashed: string;
    dotted: string;
    strokeOpacity: string;
    fillOpacity: string;
    opacityPreset: string;
    corners: string;
    cornerRadius: string;
    selectionCount: string;
    selectionCountPlural: string;
    expand: string;
  };
  selection: {
    title: string;
    shapesGroup: string;
    group: string;
    deselectGroup: string;
    clearAll: string;
    movePanel: string;
    expandGroup: string;
    shapeItem: string;
    delete: string;
    pathsGroup: string;
    pathItem: string;
  };
  clusters: {
    label: string;
    labelSingular: string;
  };
  markerList: {
    target: string;
    actions: string;
    remove: string;
  };
  lens: {
    tool: string;
    title: string;
    titleSingular: string;
    empty: string;
    remove: string;
    movePanel: string;
    snapBack: string;
    hidden: string;
  };
  settings: {
    title: string;
    resetAll: string;
    resetTool: string;
    shortcutsTitle: string;
    preferences: {
      title: string;
      reset: string;
      quality: {
        title: string;
        auto: string;
        high: string;
        medium: string;
        low: string;
      };
      controls: {
        title: string;
        move: string;
        view: string;
        speed: string;
        slow: string;
        normal: string;
        fast: string;
        damping: string;
        rebind: string;
        conflict: string;
        conflictOther: string;
        resetKeys: string;
      };
      actions: {
        forward: string;
        backward: string;
        left: string;
        right: string;
        boost: string;
        north: string;
        tilt: string;
        globe: string;
        zoomIn: string;
        zoomOut: string;
        fullscreen: string;
      };
    };
    capture: {
      title: string;
      format: string;
      quality: string;
      scale: string;
      transparent: string;
      download: string;
      mail: string;
      share: string;
      filename: string;
    };
  };
  actions: {
    panMap: string;
    navigate: string;
    boost: string;
    zoom: string;
    basemap: string;
    layers: string;
    rotateCamera: string;
    rotateShape: string;
    undoRedo: string;
    selectAll: string;
    duplicate: string;
    delete: string;
    moveSelection: string;
    closePolygon: string;
    cancel: string;
    addToSelection: string;
    markersOnly: string;
  };
  glyphs: {
    submenu: string;
    check: string;
    none: string;
    separator: string;
  };
  modKey: {
    mac: string;
    other: string;
  };
  keys: {
    escape: string;
    space: string;
    spaceShift: string;
    shiftDrag: string;
    enter: string;
    arrows: string;
    backspace: string;
    shiftClick: string;
    altOrCmd: string;
    shift: string;
    shiftKey: string;
  };
  format: {
    shortcut: string;
  };
  measure: {
    major: string;
    minor: string;
    majorThreshold: number;
    majorFactor: number;
    minorFactor: number;
    majorDecimals: number;
    minorDecimals: number;
    numberLocale: string;
  };
  duration: {
    minorThreshold: number;
    majorThreshold: number;
    seconds: string;
    minutes: string;
    hours: string;
    hoursMinutes: string;
  };
  stats: {
    title: string;
    sections: {
      camera: string;
      content: string;
      render: string;
      tiles: string;
    };
    markersVisible: string;
    markersTotal: string;
    clusters: string;
    shapes: string;
    paths: string;
    links: string;
    drawings: string;
    fps: string;
    paintedRatio: string;
    drawCalls: string;
    triangles: string;
    textures: string;
    geometries: string;
    resolutionScale: string;
    tilesCached: string;
    tilesInflight: string;
    tileBytes: string;
    workers: string;
    percentFormat: string;
    byteUnits: readonly string[];
  };
  readout: {
    title: string;
    altitude: string;
    latitude: string;
    longitude: string;
    heading: string;
    tilt: string;
    zoom: string;
    degreeFormat: string;
    degreeDecimals: number;
    coordDecimals: number;
    zoomDecimals: number;
    numberLocale: string;
  };
  relations: {
    menuRoot: string;
    pending: string;
    unavailable: string;
    linkLabel: string;
    fastestGroup: string;
    fastest: string;
    radiusGroup: string;
    radius: string;
    targetCount: string;
    tooWide: string;
    noTargets: string;
    clusterAggregate: string;
    statusRelation: string;
    clear: string;
    removeRoute: string;
    modes: {
      DRIVE: string;
      WALK: string;
      BICYCLE: string;
      TWO_WHEELER: string;
      TRANSIT: string;
    };
  };
  pinned: {
    add: string;
    remove: string;
    collapse: string;
    expand: string;
    title: string;
  };
  plural: (count: number) => 'one' | 'other';
  errors: {
    outsideMap: string;
    drawingRequired: string;
    lensRequired: string;
  };
};

type MapMode = '3d' | 'plan';

type MapPoint = {
  id: string;
  lat: number;
  lng: number;
  tags: string[];
};

type MapProps<T = unknown, TPin = unknown> = {
  center: LatLng;
  zoom: number;
  googleMapsApiKey?: string;
  tileset3d?: Tileset3dSource | undefined;
  mapMode?: MapMode;
  fallbackGlobe?: boolean;
  errorTarget?: number;
  intro?: boolean;
  positionStorageKey?: string;
  resetStoredPosition?: boolean;
  tagStorageKey?: string | null;
  pluginStorageKey?: string | null;
  interactive?: InteractiveMode;
  onReady?: (engine: MapEngine) => void;
  onViewportChange?: (viewport: Viewport) => void;
  onCameraChange?: (camera: CameraState) => void;
  className?: string;
  style?: CSSProperties;
  ref?: Ref<MapHandle>;
  theme?: ThemeInput;
  colorScheme?: 'dark' | 'light' | 'auto';
  labels?: PartialLabels;
  config?: PartialConfig;
  capture?: CaptureProps;
} & MapSurfaces<T, TPin>;

type MapProviderProps = {
  theme?: ThemeInput;
  colorScheme?: 'dark' | 'light' | 'auto';
  labels?: PartialLabels;
  config?: PartialConfig;
  children: ReactNode;
};

type MapStats = {
  drawCalls: number;
  triangles: number;
  geometries: number;
  textures: number;
  overlays: number;
  resolutionScale: number;
  painted: number;
  frames: number;
};

type MapSurfaces<T = unknown, TPin = unknown> = {
  toolbar?: false | ToolbarConfig<T>;
  controls?: false | ControlsConfig;
  search?: boolean | SearchConfig;
  readout?: boolean | ReadoutConfig;
  dock?: DockConfig<TPin>;
  templates?: false | TemplatesPanelProps;
  draw?: false | DrawConfig;
  cluster?: false | ClusterSurfaceProps;
  relations?: RelationsConfig;
  layers?: LayerSpec[];
  plugins?: readonly import('../plugins/types').AnyPlugin[];
  markerMenu?: (p: MarkerData<T>, relations: RelationApi | null) => MenuItem[];
  buildingMenu?: (info: BuildingInfo) => MenuItem[];
  children?: ReactNode;
};

type MapTheme = {
  colorScheme: 'dark' | 'light';
  colors: {
    background: string;
    marker: Record<string, MarkerColor>;
    tags?: Record<string, string>;
    tagPalette?: readonly string[];
    cluster: {
      core: string;
      text: string;
      ring: string;
      stroke: string;
    };
    readable: {
      dark: string;
      light: string;
      threshold: number;
    };
    pinShade: {
      color: string;
      percent: number;
    };
    draw: {
      palette: string[];
      default: string;
    };
    ui: {
      panel: string;
      text: string;
      muted: string;
      accent: string;
      error: string;
      border: string;
      stat?: {
        ok: string;
        warn: string;
        bad: string;
      };
    };
    attention?: {
      sonar?: string;
      target?: string;
    };
    pedestrian?: {
      placeValid?: string;
      placeBlocked?: string;
      reticle?: string;
    };
    graticule?: {
      line: string;
      remarkable: string;
      label: string;
      labelBackground: string;
    };
    path: {
      base: string;
      casing: string;
    };
    zone: {
      fill: string;
      stroke: string;
    };
    marquee?: {
      fill: string;
      stroke: string;
      under: string;
    };
  };
  surfaces?: {
    blur: number;
  };
  shadows: {
    sm: string;
    md: string;
    lg: string;
  };
  radii: {
    sm: number;
    md: number;
    lg: number;
    pill: number;
  };
  typography: {
    fontFamily: string;
    sizes: Record<string, number>;
    weights: Record<string, number>;
  };
  markers: {
    size: number;
    ringWidth: number;
    selectedGapPx: number;
    gradient: boolean;
    gloss: boolean;
    icon: 'none' | 'type' | 'number' | ReactNode;
    moveTween: {
      duration: number;
      easing: (t: number) => number;
    };
    selectionRingExtraPx: number;
    tipGapPx: number;
    ringColor: string;
    glossColor: string;
  };
  clusters: {
    coreRadius: (total: number) => number;
    ringWidth: number;
    strokeWidth: number;
    segmentGap: number;
    startAngle: number;
    selectedGapPx: number;
    sizeRatio: number;
    text: {
      segmentSize: number;
      segmentSizeWide: number;
      coreSize: number;
      coreSizeWide: number;
      wideFrom: number;
      weight: number;
    };
    tip: {
      background: string;
      color: string;
      fontSize: number;
      weight: number;
      radius: number;
      gap: number;
      paddingY: number;
      paddingX: number;
      dotSize: number;
      shadow: string;
      separatorOpacity: number;
    };
  };
  relations: {
    width: number;
    defaultColor: string;
    routeColor: string;
    hoverDarken: number;
    hubRadius: number;
    casingWidth: number;
    minOpacity: number;
    dash: DashStyle;
  };
  draw: {
    width: number;
    fillOpacity: number;
    stroke: StrokeStyle;
    strokeOpacity: number;
  };
  path: {
    width: number;
    casingWidth: number;
  };
  zone: {
    width: number;
    fillOpacity: number;
  };
  animations: {
    enabled: boolean;
    pulse: AnimationSpec<{
      duration: number;
      easing: string;
      scale: number;
    }>;
    halo: AnimationSpec<{
      duration: number;
      easing: string;
      maxScale: number;
    }>;
    bob: AnimationSpec<{
      duration: number;
      amplitude: number;
    }>;
    markerEnter: {
      duration: number;
      easing: string;
      stagger: number;
    };
    clusterEnter: {
      duration: number;
      easing: string;
      stagger: number;
    };
    menuOpen: {
      duration: number;
      easing: string;
    };
    flyDuration: number;
    flyEasing: (t: number) => number;
    pan: number;
    zoom: number;
    moveTo: number;
    target: number;
    clusterOpen: number;
    topDown: number;
    globe: number;
  };
  spacing: {
    gap: number;
    edge: number;
    barInset: number;
    rowMenuGap: number;
  };
  sizing: {
    lensPanelW: number;
    selectionPanelW: number;
    templatesPanelW: number;
    panelMaxHeight: {
      tags: number;
      symbols: number;
      search: number;
      searchScope: number;
      settings: number;
      settingsSub: number;
      templates: number;
      catalog: number;
    };
    rowMenuW: number;
    pinSize: number;
    catalogRowHeight: number;
    catalogIndent: number;
    catalogChevronW: number;
    catalogPanelW: number;
    catalogSubPanelW: number;
    iconSize: number;
  };
  tiles?: {
    filter?: {
      brightness?: number;
      saturation?: number;
      contrast?: number;
      invert?: number;
      hueRotate?: number;
    };
  };
  globe: {
    background: string;
    oceanColor: string;
    hazeColor: string;
    landColor: string;
    buildingColor: string;
    buildingRoofColor: string;
    buildingRoofLighten: number;
    buildingSunAzimuth: number;
    buildingShadeMin: number;
    buildingHoverColor: string;
    buildingSelectColor: string;
  };
};

type MapView = {
  center: LatLng;
  zoom: number;
  bounds: Bounds;
};

type MarkerColor = {
  base: string;
  accent: string;
  contrast: string;
};

type MarkerData<T = unknown> = {
  id: string | number;
  position: LatLng;
  type: string;
  title?: string;
  titleColor?: string;
  content?: ReactNode;
  tags?: string[];
  avatar?: string;
  icon?: string;
  new?: boolean;
  urgent?: boolean;
  repositionable?: boolean;
  static?: boolean | StaticMarker;
  zIndex?: number;
  selectedColor?: string;
  data: T;
};

type MarkerLayerDecl = {
  menu?: (p: MarkerData<unknown>) => MenuItem[];
  tooltip?: MarkerLayerProps<unknown>['tooltip'];
  icon?: (p: MarkerData<unknown>) => string;
  typeLabel?: (type: string) => string;
  cluster?: {
    enabled: boolean;
  };
  size?: number;
};

type MarkerLayerProps<T> = {
  points?: MarkerData<T>[];
  source?: DataSource<MarkerData<T>>;
  onLoadingChange?: (loading: boolean) => void;
  onLoadError?: (error: unknown) => void;
  getId?: (p: MarkerData<T>) => string | number;
  cluster?: {
    enabled: boolean;
    core?: boolean;
    coreMinZoom?: number;
  };
  icon?: (p: MarkerData<T>) => string;
  typeLabel?: (type: string) => string;
  tooltip?: (p: MarkerData<T>) => {
    title?: ReactNode;
    content?: ReactNode;
  } | null;
  menu?: (p: MarkerData<T>) => MenuItem[];
  selectedId?: string | number;
  followId?: string | number;
  onSelect?: (p: MarkerData<T> | null) => void;
  size?: number;
  selectionRing?: number;
  draggable?: boolean | ((p: MarkerData<T>) => boolean);
  repositionable?: boolean | ((p: MarkerData<T>) => boolean);
  onReposition?: (p: MarkerData<T>, latLng: LatLng) => void;
  onRepositionMove?: (p: MarkerData<T>, latLng: LatLng) => void;
  leaderLine?: boolean;
  cullMargin?: number;
  staticMinZoom?: number;
};

type MarkerListAction<T = unknown> = {
  id: string;
  label: string;
  icon?: string;
  run: (marker: MarkerData<T>) => void;
};

type MarkerListProps<T = unknown> = {
  markers: MarkerData<T>[];
  getId: (m: MarkerData<T>) => string | number;
  renderItem?: (m: MarkerData<T>) => ReactNode;
  renderSubtitle?: (m: MarkerData<T>) => ReactNode;
  markerTypeLabel?: (type: string) => string;
  onRemove?: (id: string | number) => void;
  onTarget?: (m: MarkerData<T>) => void;
  targetZoom?: number;
  actions?: MarkerListAction<T>[];
  menu?: (m: MarkerData<T>) => MenuItem[];
  hidden?: ReadonlySet<string | number>;
};

type MarkerProvider = {
  markersInBounds?(bounds: Bounds): MarkerData[];
  markerById?(id: string | number): MarkerData | null;
  visualNodeOf?(id: string | number): VisualNode | null;
  hiddenByZoom?(id: string | number): boolean | null;
};

type MarkersConfig = {
  staticMinZoom: number;
};

type MarkersSpec<T = unknown> = WithId & {
  kind: 'markers';
} & Omit<MarkerLayerProps<T>, 'menu'> & {
  menu?: (p: MarkerData<T>, relations: RelationApi | null) => MenuItem[];
};

type MatrixEntry = {
  toId: string;
  distanceMeters: number;
  durationSeconds: number;
  error?: false;
} | {
  toId: string;
  error: true;
};

type MeasureTool = 'measure';

type MenuItem = {
  separator: true;
} | {
  id?: string;
  icon?: ReactNode;
  label: string;
  hint?: ReactNode;
  swatch?: string;
  disabled?: boolean;
  danger?: boolean;
  onSelect?: () => void;
  children?: MenuItem[] | (() => MenuItem[]);
  separator?: false;
};

type MilSymAffiliation = 'friendly' | 'hostile' | 'neutral' | 'unknown';

type MilSymEntry = SymbolEntry & {
  sidc: string;
};

type MilSymRendererOptions = {
  affiliation?: MilSymAffiliation;
  size?: number;
  onError?: (error: unknown) => void;
  cacheMaxEntries?: number;
};

type MoveSpeed = 'slow' | 'normal' | 'fast';

type MutateOptions = {
  silent?: boolean;
};

type NavigateShortcuts = {
  forward: readonly string[];
  backward: readonly string[];
  left: readonly string[];
  right: readonly string[];
  boost: readonly string[];
};

type NewShape = Omit<DrawnShape, 'id' | 'closed' | 'tags'> & {
  id?: string;
  closed?: boolean;
  tags?: string[];
};

type OverlayRasterizer = (el: HTMLElement, opts: {
  width: number;
  height: number;
  pixelRatio: number;
  backgroundColor: string;
}) => Promise<HTMLCanvasElement>;

type PartialConfig = DeepPartial<MapConfig>;

type PartialLabels = DeepPartial<MapLabels>;

type PartialTheme = DeepPartial<MapTheme>;

type PathData = {
  id?: string | number;
  points: LatLng[];
  color?: string;
  width?: number;
  casing?: boolean;
  casingColor?: string;
  erasable?: boolean;
};

type PathLayerProps = {
  paths: PathData[];
  animateHead?: boolean;
};

type PedestrianApi = {
  state: PedestrianState;
  enterPlacement: () => void;
  enter: (p: LatLng) => boolean;
  exit: () => void;
  setImmersion: (level: ImmersionLevel) => void;
};

type PedestrianCollisionConfig = {
  radiusMeters: number;
  feelers: number;
  feelerMarginMeters: number;
  maxStepHeightMeters: number;
};

type PedestrianConfig = {
  eyeHeightMeters: number;
  walkSpeed: number;
  sprintFactor: number;
  lookSpeed: number;
  invertY: boolean;
  invertX: boolean;
  pitchMaxDeg: number;
  viewDistanceMeters: number;
  fogStartMeters: number;
  nearMeters: number;
  groundProbeMeters: number;
  tileDetailDistanceMeters: number;
  tileRefreshMs: number;
  groundSmoothing: number;
  collision: PedestrianCollisionConfig;
  placement: PedestrianPlacementConfig;
  headBob: PedestrianHeadBobConfig;
  transitions: PedestrianTransitionsConfig;
};

type PedestrianHeadBobConfig = {
  enabled: boolean;
  amplitudeMeters: number;
  frequency: number;
};

type PedestrianPhase = 'placing' | 'active';

type PedestrianPlacementConfig = {
  maxRoofDeltaMeters: number;
  ringRadiusMeters: number;
  refreshMs: number;
  refreshSlopPx: number;
};

type PedestrianShortcuts = {
  immersion: string | false;
};

type PedestrianState = {
  mode: CameraMode;
  phase: PedestrianPhase;
  immersion: ImmersionLevel;
  available: boolean;
  heading: number;
  pitch: number;
};

type PedestrianTransitionsConfig = {
  enterMs: number;
  exitMs: number;
};

type PerformanceConfig = {
  pixelRatio: number;
  antialias: boolean;
  powerPreference: 'default' | 'high-performance' | 'low-power';
  adaptiveResolution: {
    enabled: boolean;
    targetFrameMs: number;
    minRatio: number;
    step: number;
    sampleFrames: number;
  };
  textureAnisotropy: number;
  overlayDepth: {
    nearMeters: number;
    farMeters: number;
  };
  renderOnDemand: {
    enabled: boolean;
    idleFrames: number;
    maxIdleMs: number;
  };
  cameraMoveEpsilon: CameraMoveEpsilon;
  groundSample: GroundSampleConfig;
  markerCullMarginPx: number;
  markerZoomBand: number;
  boundsPickGrid: number;
  boundsMargin: number;
  viewportSettleFrames: number;
  markerRecomputeMs: number;
  readoutRefreshMs: number;
  statThresholds: Partial<Record<StatField, StatThreshold>>;
  resettle: {
    batch: number;
    retryFrames: number;
    mppBand: number;
    windowFrames: number;
    spawnWindowFrames: number;
    everyNFrames: number;
  };
  relations: {
    maxSteps: number;
    stepMeters: number;
    fanMaxLegs: number;
    zoomBand: number;
  };
  circleSegments: number;
  shapeGroundSamples: number;
  groundHeightRange: readonly [number, number];
};

type PickModifiers = {
  shiftKey: boolean;
  altKey: boolean;
  metaKey: boolean;
};

type PinnedDockProps<T = unknown> = {
  items: PinnedItem<T>[];
  onPin: (payload: DragPayload<T>) => void;
  onUnpin: (id: string | number) => void;
  onReorder?: (ids: Array<string | number>) => void;
  onPinClick?: (item: PinnedItem<T>) => void;
  flyOnClick?: boolean;
  flyZoom?: number;
  flyAltitude?: number;
  accept?: (payload: DragPayload) => boolean;
  renderPin?: (item: PinnedItem<T>) => ReactNode;
  tooltip?: (item: PinnedItem<T>) => {
    title?: ReactNode;
    content?: ReactNode;
  } | null;
  zoneId?: string;
  size?: number;
  defaultCollapsed?: boolean;
};

type PinnedItem<T = unknown> = {
  id: string | number;
  position?: LatLng;
  type?: string;
  color?: string;
  label?: string;
  avatar?: string;
  icon?: string;
  data?: T;
};

type PlacedSymbolShape = {
  id: string;
  at: LatLng;
  symbol: ShapeSymbol;
  tags: readonly string[];
  svg?: string;
  label?: string;
  category?: string;
  color?: string;
};

type PlacesConfig = FetchPolicy & {
  url: string;
  fields: string;
  headers?: Readonly<Record<string, string>>;
  pageSize: number;
  pageSizeRange: readonly [number, number];
  languageCode: AutoLocale;
  regionCode: AutoLocale;
};

type Plugin<C = Record<string, never>> = {
  meta: {
    id: string;
    name: string;
    description?: string;
    icon: string;
    version: string;
    author?: string;
    homepage?: string;
  };
  config?: readonly PluginField[];
  enabledByDefault?: boolean;
  data?: {
    fetch: (ctx: PluginDataContext<C>) => Promise<MarkerData[]> | MarkerData[];
    refresh?: 'viewport' | {
      intervalMs: number;
    } | 'manual';
    minZoom?: number;
    fetchPolicy?: Partial<FetchPolicy>;
  };
  markerLayer?: MarkerLayerDecl;
  layer?: (ctx: PluginLayerContext<C>) => Layer;
  enrichBuilding?: (hit: BuildingHit, ctx: PluginContext<C>) => Promise<BuildingEnrichmentResult>;
  setup?: (ctx: PluginContext<C>) => void | (() => void);
};

type PluginContext<C> = {
  engine: MapEngine;
  config: C;
  signal: AbortSignal;
  fetchPolicy: FetchPolicy;
};

type PluginDataContext<C> = PluginContext<C> & {
  viewport: Viewport;
};

type PluginEntry = {
  plugin: AnyPlugin;
  enabled: boolean;
  config: Record<string, unknown>;
};

type PluginField = (PluginFieldBase & {
  type: 'boolean';
  default: boolean;
}) | (PluginFieldBase & {
  type: 'number';
  default: number;
  min?: number;
  max?: number;
  step?: number;
}) | (PluginFieldBase & {
  type: 'string';
  default: string;
  secret?: boolean;
  placeholder?: string;
}) | (PluginFieldBase & {
  type: 'select';
  default: string;
  options: Record<string, string>;
});

type PluginLayerContext<C> = PluginContext<C>;

type PluginState = {
  enabled: boolean;
  config: Record<string, unknown>;
};

type PluginView = {
  meta: AnyPlugin['meta'];
  enabled: boolean;
  config: Record<string, unknown>;
  schema: readonly PluginField[];
  setEnabled: (on: boolean) => void;
  setConfig: (patch: Record<string, unknown>) => void;
  resetConfig: () => void;
  refresh: () => void;
};

type PointerInterceptor = (phase: PointerPhase, latLng: LatLng | null, event: PointerEvent) => boolean;

type PointerPhase = 'down' | 'move' | 'up';

type PolyGeometry = {
  pts: {
    x: number;
    y: number;
  }[];
  closed: boolean;
};

type Preferences = {
  quality: QualityChoice;
  keyboard: KeyboardLayout;
  keys: Partial<Record<BindableAction, string>>;
  moveSpeed: MoveSpeed;
  damping: boolean;
};

type PreferencesStore = {
  get: () => Preferences | null;
  set: (patch: Partial<Preferences>) => void;
  reset: () => void;
  subscribe: (fn: () => void) => () => void;
};

type ProviderRoute = {
  distanceMeters: number;
  durationSeconds: number;
  path: LatLng[];
};

type ProvidersConfig = {
  internal: InternalServerConfig;
  public: PublicTilesConfig;
  tiles: TilesConfig;
  tiles3d: Tiles3dConfig;
  buildings: BuildingsConfig;
  routing: RoutingConfig;
  places: PlacesConfig;
  symbols: SymbolsProviderConfig;
  templates: TemplatesConfig;
};

type PublicTilesConfig = {
  tiles: {
    url: string;
    maxZoom: number;
    attribution: readonly TileCredit[];
  };
  buildings: {
    url: string;
    attribution: readonly TileCredit[];
  };
};

type QualityChoice = 'auto' | QualityLevel;

type QualityLevel = 'high' | 'medium' | 'low';

type ReadoutConfig = CameraReadoutProps;

type ReadoutCorner = 'top-right' | 'top-left' | 'bottom-right' | 'bottom-left';

type ReadoutField = 'altitude' | 'latitude' | 'longitude' | 'heading' | 'tilt' | 'zoom';

type ReadoutFormatter = {
  altitude: (meters: number) => string;
  coord: (degrees: number) => string;
  heading: (radians: number) => string;
  tilt: (radians: number) => string;
  zoom: (zoom: number) => string;
};

type RelationApi = {
  rules: readonly RelationRule[];
  menuFor: (marker: MarkerData) => MenuItem[];
  run: (source: MapPoint, rule: RelationRule) => void;
  snapshots: RelationSnapshot[];
  hubHosts: ReadonlyMap<string, HTMLElement>;
  setMode: (sourceId: string, mode: TravelMode) => void;
  routeColor: string;
  familyColor: (rule: RelationRule) => string;
  untrace: (linkOrSourceId?: string) => void;
  clear: (sourceId?: string) => void;
};

type RelationLayerProps = {
  rules: readonly RelationRule[];
  provider: RoutingProvider;
  width?: number;
  defaultColor?: string;
  linkDash?: DashStyle | false;
  routeColor?: string;
  hoverDarken?: number;
  hubRadius?: number;
  casingWidth?: number;
  casingColor?: string;
  minOpacity?: number;
  staleMeters?: number;
  refreshIntervalMs?: number;
  menuPresets?: RelationMenuPresets;
  fanMaxLegs?: number;
  fastestOversample?: number;
  children?: ReactNode | ((api: RelationApi) => ReactNode);
};

type RelationMenuContext = {
  source: MapPoint;
  candidates: readonly MapPoint[];
  rules: readonly RelationRule[];
  labels: MapLabels;
  colorOf?: (rule: RelationRule) => string | undefined;
  onRun: (rule: RelationRule) => void;
  presets?: RelationMenuPresets;
  fastestOversample?: number;
};

type RelationMenuPresets = RoutingPresets;

type RelationRule = {
  id: string;
  label: string;
  from: TagSelector;
  to: TagSelector;
  color?: string;
  mode: TravelMode;
  selection: {
    mode: SelectionMode;
    count?: number;
    radiusMeters?: number;
    maxMeters: number;
  };
  limit: {
    compute: number;
    render: number;
  };
  cutoffSeconds?: number;
};

type RelationsConfig = Omit<RelationLayerProps, 'children'> & {
  statusBar?: false | RelationStatusBarProps;
};

type RelationSnapshot = {
  source: MapPoint;
  rule: RelationRule;
  links: Link[];
  tracedLinkId: string | null;
};

type RelationStatusBarProps = {
  nameOf?: (point: MapPoint) => string;
  modes?: readonly TravelMode[];
};

type RemoveButtonProps = {
  label: string;
  withText?: boolean;
  className?: string;
  onRemove: () => void;
};

type RenderedSymbol = {
  svg: string;
  size: number;
};

type RoutingCacheConfig = {
  ttlMs: number;
  cellMeters: number;
  maxEntries: number;
};

type RoutingConfig = FetchPolicy & {
  matrixUrl: string;
  routesUrl: string;
  fastestOversample: number;
  staleMeters: number;
  refreshIntervalMs: number;
  presets: RoutingPresets;
  headers?: Readonly<Record<string, string>>;
  units?: 'METRIC' | 'IMPERIAL';
  matrixFields: string;
  routeFields: string;
  routingPreference: string;
  languageCode: AutoLocale;
  regionCode: AutoLocale;
  alternatives: boolean;
  cache: RoutingCacheConfig;
};

type RoutingPresets = {
  fastest: readonly number[];
  radius: readonly number[];
};

type RoutingProvider = {
  matrix(origins: readonly MapPoint[], destination: MapPoint, mode: TravelMode, signal?: AbortSignal): Promise<MatrixEntry[]>;
  route(from: MapPoint, to: MapPoint, mode: TravelMode, signal?: AbortSignal): Promise<ProviderRoute[]>;
  setConfig?(config: RoutingConfig): void;
};

type SaveTemplateOptions = {
  view?: boolean;
};

type ScreenPoint = {
  sx: number;
  sy: number;
  z: number;
};

type SearchBoxProps = {
  onSelect?: (entry: SearchEntry) => void;
  search?: false | ((query: string, signal?: AbortSignal) => Promise<SearchResult[]>);
  placeholder?: string;
  flyAltitude?: number;
  historyStorageKey?: string | null;
  historySize?: number;
  limitPerGroup?: number;
  scope?: boolean;
  groupOrder?: string[];
  minQuery?: number;
  debounceMs?: number;
};

type SearchConfig = SearchBoxProps;

type SearchEntry = {
  group: string;
  id: string | number;
  title: string;
  subtitle?: string;
  titleColor?: string;
  position: LatLng;
  bounds?: Bounds;
  avatar?: string;
  icon?: string;
  color?: string;
  select?: () => void;
  menu?: () => MenuItem[];
};

type SearchGroup = {
  id: string;
  label: string;
  count: number;
  color?: string;
};

type SearchProvider = {
  query(needle: string, opts: SearchQueryOptions): SearchQueryResult;
};

type SearchQueryOptions = {
  group?: string;
  limit: number;
  origin?: LatLng;
};

type SearchQueryResult = {
  entries: SearchEntry[];
  totals: Map<string, number>;
};

type SearchResult = LatLng & {
  name: string;
  description?: string;
  bounds?: Bounds;
};

type SelectableConsumer = {
  pick(id: string | number, modifiers: PickModifiers): void;
};

type SelectableGeometry = ({
  kind: 'poly';
} & PolyGeometry) | {
  kind: 'circle';
  cx: number;
  cy: number;
  r: number;
};

type SelectableGroup = {
  label: string;
  memberIds: (string | number)[];
  counts?: Record<string, number>;
};

type SelectableInfo = {
  kind: SelectableKind;
  type: string;
  group?: SelectableGroup;
  color?: string;
};

type SelectableKind = 'marker' | 'path' | 'cluster';

type SelectablePolicy = Partial<Record<SelectableKind, boolean>>;

type SelectableProvider = {
  screenItems(): SelectableScreenItem[];
  setSelected(ids: ReadonlySet<string | number>): void;
  info(id: string | number): SelectableInfo | null;
  hitTest?(x: number, y: number, tolPx: number): string | number | null;
  boundsOf?(id: string | number): Bounds | null;
  selectedContours?(): SelectableGeometry[];
  hasSelectedContours?(): boolean;
};

type SelectableScreenItem = {
  id: string | number;
  kind: SelectableKind;
  x: number;
  y: number;
  radiusPx?: number;
  geometry?: PolyGeometry;
};

type SelectionBadgesProps = {
  markerTypeLabel?: (type: string) => string;
  shapeKindLabel?: (kind: DrawTool) => string;
  renderMarker?: (m: MarkerData) => ReactNode;
  markerActions?: MarkerListAction[];
  markerMenu?: (m: MarkerData) => MenuItem[];
};

type SelectionConfig = {
  selectable: Record<SelectableKind, boolean>;
};

type SelectionMode = 'radius' | 'fastest';

type SelectMode = 'rect' | 'poly' | 'lasso';

type ShapeData = ShapeStyle & ShapeIdentity & ({
  kind: 'polygon';
  points: LatLng[];
} | {
  kind: 'line';
  points: LatLng[];
} | {
  kind: 'arrow';
  points: LatLng[];
} | {
  kind: 'rect';
  bounds: Bounds;
} | {
  kind: 'circle';
  center: LatLng;
  radiusMeters: number;
});

type ShapeLayerProps = {
  shapes: ShapeData[];
};

type ShapeMeta = Record<string, unknown>;

type ShapePatch = {
  points?: LatLng[];
  closed?: boolean;
  title?: string;
  style?: DrawStyle;
  tags?: string[];
  locked?: boolean;
  meta?: ShapeMeta;
};

type ShapeSymbol = {
  key: string;
  variant?: string;
};

type ShortcutsConfig = {
  controls: ControlShortcuts;
  navigate: NavigateShortcuts;
  pedestrian: PedestrianShortcuts;
  draw: DrawToolShortcuts;
  edit: EditShortcuts;
  lens: {
    toggle: string | false;
  };
};

type SkyConfig = {
  enabled: boolean;
  turbidity: number;
  rayleigh: number;
  mieCoefficient: number;
  mieDirectionalG: number;
  clouds: {
    coverage: number;
    density: number;
    scale: number;
    elevation: number;
  };
  fade: {
    start: number;
    end: number;
  };
  date: number;
  sunset: number;
  sun: {
    size: number;
    glow: number;
  };
  night: {
    glow: number;
    stars: number;
    milkyWay: number;
    moon: number;
    moonSize: number;
  };
};

type StartupConfig = {
  introDuration: number;
  introMaxWaitMs: number;
  readyMaxWaitMs: number;
  introFadeMs: number;
  introAltitudeFactor: number;
  fallbackSize: readonly [number, number];
};

type StatContribution = {
  kind: 'markers' | 'clusters' | 'shapes' | 'paths' | 'links' | 'drawings';
  visible: number;
  total: number;
};

type StatCounter = {
  stats(bounds: Bounds): StatContribution;
};

type StatField = ReadoutField | 'markersVisible' | 'markersTotal' | 'clusters' | 'shapes' | 'paths' | 'links' | 'drawings' | 'fps' | 'paintedRatio' | 'drawCalls' | 'triangles' | 'textures' | 'geometries' | 'resolutionScale' | 'tilesCached' | 'tilesInflight' | 'tileBytes' | 'workers';

type StatFormatter = {
  count: (value: number) => string;
  percent: (ratio: number) => string;
  bytes: (value: number) => string;
  scale: (value: number) => string;
  field: (field: StatField, value: number) => string;
};

type StaticMarker = {
  minZoom: number;
};

type StatLevel = 'ok' | 'warn' | 'bad';

type StatsPanelProps = {
  sections?: readonly StatsSection[];
  refreshMs?: number;
};

type StatsSection = 'camera' | 'content' | 'render' | 'tiles';

type StatThreshold = {
  ok: number;
  warn: number;
};

type StorageKeysConfig = {
  tagFilter: string;
  drawSettings: string;
  searchHistory: string;
  plugins: string;
  templates: string;
  catalog: string;
  catalogSettings: string;
  preferences: string;
};

type StrokeStyle = 'solid' | 'dashed' | 'dotted';

type SwatchProps = {
  avatar?: string;
  icon?: string;
  color: string;
};

type SymbolCatalog = {
  id: string;
  entries: SymbolEntry[];
  variantColors?: Record<string, string>;
};

type SymbolEntry = {
  key: string;
  label: string;
  category: string;
  description?: string;
  keywords?: string[];
  multiPoint?: boolean;
  minPoints?: number;
  color?: string;
  minZoom?: number;
  tags?: string[];
};

type SymbolGraphicSpec = {
  key: string;
  variant?: string;
  closed: boolean;
  minPoints: number;
  style?: DrawStyle;
  title?: string;
};

type SymbolGraphicState = {
  key: string;
  variant?: string;
  closed: boolean;
  minPoints: number;
  points: number;
  title?: string;
  color?: string;
};

type SymbolMarkersProps = {
  shapes: PlacedSymbolShape[];
  catalog: SymbolCatalog;
  renderer: SymbolRenderer;
  size?: number;
  ready?: boolean;
  cluster?: MarkerLayerProps<PlacedSymbolShape>['cluster'];
  minZoom?: number;
  onMove: (id: string, at: LatLng) => void;
  menu?: (m: MarkerData<PlacedSymbolShape>) => MenuItem[];
  eraseMode?: boolean;
  onErase?: (id: string) => void;
};

type SymbolRenderer = {
  render: (key: string, opts?: SymbolRenderOptions) => RenderedSymbol | null;
  ready?: Promise<void>;
};

type SymbolRenderOptions = {
  size?: number;
  variant?: string;
};

type SymbolsProviderConfig = {
  cacheMaxEntries: number;
};

type TagEntry = {
  tag: string;
  count: number;
};

type TagFilterControlProps = {
  position?: 'left' | 'right';
  tipId?: string;
  shortcut?: string | false;
  tagLabel?: (tag: string) => string;
  grouped?: boolean;
};

type TagSelector = {
  any?: string[];
  all?: string[];
  none?: string[];
};

type Template = {
  id: string;
  name: string;
  content: TemplateContent;
  origin: 'local' | 'api';
  readOnly?: boolean;
  author?: string;
  createdAt?: number;
  updatedAt?: number;
  stats?: TemplateStats;
};

type TemplateCategory = 'shapes' | 'freehand' | 'symbols';

type TemplateContent = {
  draw: GeoJSONFeatureCollection;
  view?: TemplateView;
};

type TemplateDrawPort = {
  toGeoJSON: () => GeoJSONFeatureCollection;
  fromGeoJSON: (fc: GeoJSONFeatureCollection) => void;
};

type TemplateMutateOptions = {
  silent?: boolean;
};

type TemplatePedestrianView = LookAngles & {
  lat: number;
  lng: number;
  immersion: ImmersionLevel;
};

type TemplateProvider = {
  list(signal?: AbortSignal): Promise<Template[]>;
  save(template: Template, signal?: AbortSignal): Promise<Template>;
  update(id: string, patch: Partial<Template>, signal?: AbortSignal): Promise<Template>;
  remove(id: string, signal?: AbortSignal): Promise<void>;
  setConfig?(config: TemplatesConfig): void;
};

type TemplatesConfig = {
  baseUrl: string;
  headers: Readonly<Record<string, string>>;
  fetch: FetchPolicy;
  categories: readonly TemplateCategory[];
  defaultCategories: readonly TemplateCategory[];
  defaultApply: ApplyDefault;
  allowExport: boolean;
  saveView: boolean;
  defaultSaveView: boolean;
  applyView: boolean;
  viewFlyDuration: number;
};

type TemplatesPanelProps = UseTemplatesOptions & {
  position?: 'left' | 'right';
  tipId?: string;
  shortcut?: string | false;
  grouped?: boolean;
};

type TemplateStats = {
  shapes: number;
  freehand: number;
  symbols: number;
  bounds: Bounds | null;
  bytes: number;
};

type TemplatesView = {
  templates: readonly Template[];
  categories: readonly TemplateCategory[];
  defaultCategories: readonly TemplateCategory[];
  defaultApply: ApplyDefault;
  allowExport: boolean;
  saveView: boolean;
  defaultSaveView: boolean;
  busy: boolean;
  failed: boolean;
  saveCurrent: (name: string, cats: readonly TemplateCategory[], opts?: SaveTemplateOptions) => Promise<void>;
  updateFromDrawing: (id: string, opts?: SaveTemplateOptions) => Promise<void>;
  apply: (id: string, mode: ApplyMode) => void;
  rename: (id: string, name: string) => Promise<void>;
  remove: (id: string) => Promise<void>;
  refresh: () => Promise<void>;
  exportFile: (id: string) => void;
  importFile: (file: File) => Promise<void>;
};

type TemplateThumbProps = {
  draw: GeoJSONFeatureCollection;
  size?: number;
};

type TemplateView = CameraState & {
  mapMode: MapMode;
  traffic: boolean;
  tags?: readonly string[];
  pedestrian?: TemplatePedestrianView;
};

type ThemeInput = MapTheme | {
  light: MapTheme;
  dark: MapTheme;
};

type TileCredit = {
  label: string;
  url: string;
};

type TileMapType = 'roadmap' | 'satellite' | 'terrain';

type TileProvider = 'external' | 'internal';

type Tiles3dConfig = {
  provider: TileProvider;
  hideVolumeWhenClamped: boolean;
  volumeFadeMs: number;
};

type TilesConfig = {
  provider: TileProvider;
  internalTileUrl: string;
  style: string;
  retina: boolean;
  baseZoom: number;
  fillPoles: boolean;
  maxZoom: number;
  lodRing: number;
  language: AutoLocale;
  region: AutoLocale;
  mapType: TileMapType;
  trafficViaExternal: boolean;
  layerTypes: readonly string[];
  sessionUrl: string;
  tileUrl: string;
  backoffAuthMs: number;
  backoffTransientMs: number;
  fetch: FetchPolicy;
  maxInflight: number;
  margin: number;
  maxRequest: number;
  maxAttempts: number;
  retryDelays: readonly number[];
  uniformDetail: boolean;
  uniformMaxSpread: number;
} & TileCacheBudget;

type Tileset3dSource = {
  key: string;
  attach(tiles: TilesRenderer): void;
};

type TileSource = {
  tileUrl(z: number, x: number, y: number): string;
  ensureSession(traffic: boolean): Promise<void>;
  setConfig(cfg: TilesConfig, origin: string): void;
  readonly supportsTraffic: boolean;
};

type ToolbarApi = {
  retracted: boolean;
  nativeActive: boolean;
  claim: () => void;
  el: HTMLElement | null;
  activeToolEl: HTMLElement | null;
  publishActiveTool: (el: HTMLElement | null) => void;
  tipId: string;
};

type ToolbarConfig<T = unknown> = DrawToolbarProps & {
  lens?: false | LensOptions<T>;
};

type ToolButtonProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'aria-label' | 'children'> & {
  icon?: string;
  label: string;
  tip?: BarTip;
  shortcut?: string | false;
  active?: boolean;
  className?: string;
  iconSize?: number;
  children?: ReactNode;
  ref?: Ref<HTMLButtonElement>;
};

type ToolSettings = {
  color: string;
  fillColor?: string;
  width: number;
  fillOpacity: number;
  strokeOpacity?: number;
  stroke: StrokeStyle;
  radius?: number;
};

type TravelMode = 'DRIVE' | 'WALK' | 'BICYCLE' | 'TWO_WHEELER' | 'TRANSIT';

type UseCameraResult = CameraCommands & {
  state: CameraState;
};

type UseDraggableOptions<T = unknown> = {
  payload: DragPayload<T>;
  ghost?: ReactNode;
  ghostClassName?: string;
  disabled?: boolean;
  longPressMs?: number;
  slop?: number;
};

type UseDropZoneOptions = {
  id: string;
  accept?: (payload: DragPayload) => boolean;
  onDrop: (payload: DragPayload, point: DropPoint) => void;
};

type UseMapDropZoneOptions<T = unknown> = {
  id?: string;
  accept?: (payload: DragPayload<T>) => boolean;
  onDrop: (payload: DragPayload<T>, latLng: LatLng, point: DropPoint) => void;
};

type UseRepositionableOptions = {
  id: string | number;
  layer: CoreMarkerLayer | null;
  disabled?: boolean;
  slop?: number;
  onStart?: () => void;
  onMove?: (latLng: LatLng) => void;
  onDrop?: (latLng: LatLng) => void;
};

type UseTemplatesOptions = {
  provider?: TemplateProvider;
  categories?: readonly TemplateCategory[];
  defaultCategories?: readonly TemplateCategory[];
  defaultApply?: ApplyDefault;
  allowExport?: boolean;
  saveView?: boolean;
  defaultSaveView?: boolean;
  applyView?: boolean;
  viewFlyDuration?: number;
};

type Viewport = {
  bounds: Bounds;
  center: LatLng;
  zoom: number;
};

type ViewportControllerOptions = {
  debounce: number;
  onError?: (error: unknown) => void;
};

type ViewStats = Partial<Record<StatField, number>>;

type WatermarkConfig = {
  enabled: boolean;
};

type ZIndexConfig = {
  mapOverlay: number;
  floatingHud: number;
  dock: number;
  ui: number;
  menu: number;
  barTooltip: number;
  modal: number;
  relationBar: number;
  editOverlay: number;
  graticuleLabel: number;
  tooltip: number;
  listMenu: number;
  markerSelected: number;
};
```

</details>

## Point d’entrée `@pasquelin/map3d/cesium-ion` — 4 exports

### Fonctions (1)

| Nom | Guide | Source |
|---|---|---|
| `cesiumIon` | [TILES.md](TILES.md) | [src/cesium-ion.ts](https://github.com/pasquelin/map3D/blob/main/src/cesium-ion.ts) |

<details>
<summary>Déclarations</summary>

```ts
function cesiumIon({ token, assetId }: CesiumIonOptions): Tileset3dSource | undefined;
```

</details>

### Constantes (1)

| Nom | Guide | Source |
|---|---|---|
| `CESIUM_ION_DEFAULT_ASSET_ID` | [TILES.md](TILES.md) | [src/cesium-ion.ts](https://github.com/pasquelin/map3D/blob/main/src/cesium-ion.ts) |

<details>
<summary>Déclarations</summary>

```ts
const CESIUM_ION_DEFAULT_ASSET_ID = "2275207";
```

</details>

### Types (2)

| Nom | Guide | Source |
|---|---|---|
| `CesiumIonOptions` | — | [src/cesium-ion.ts](https://github.com/pasquelin/map3D/blob/main/src/cesium-ion.ts) |
| `Tileset3dSource` | [TILES.md](TILES.md) | [src/core/tileset3d.ts](https://github.com/pasquelin/map3D/blob/main/src/core/tileset3d.ts) |

<details>
<summary>Déclarations</summary>

```ts
type CesiumIonOptions = {
  token: string | null | undefined;
  assetId?: string | null | undefined;
};

type Tileset3dSource = {
  key: string;
  attach(tiles: TilesRenderer): void;
};
```

</details>
