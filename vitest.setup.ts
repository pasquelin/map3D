// Node 25 et plus déclarent leur propre `localStorage` sur l'objet global : sans
// `--localstorage-file`, il vaut `undefined`. Vitest ne recopie pas une clé déjà présente,
// si bien que celui de jsdom reste caché et que tout test qui touche au stockage casse.
// On rend celui de jsdom, comme sous Node 22.
const dom = (globalThis as { jsdom?: { window: Window } }).jsdom
for (const key of ['localStorage', 'sessionStorage'] as const) {
  if (dom && globalThis[key] === undefined) {
    Object.defineProperty(globalThis, key, { value: dom.window[key], configurable: true, writable: true })
  }
}
