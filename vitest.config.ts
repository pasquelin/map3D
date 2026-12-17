import { resolve } from 'node:path'
import { defineConfig } from 'vitest/config'

export default defineConfig({
  test: {
    // `jsdom` uniquement pour ce dont les fonctions pures ont réellement besoin :
    // `navigator.language` (résolution de locale) et `Response` (politique réseau).
    environment: 'jsdom',
    setupFiles: ['./vitest.setup.ts'],
    // L'exemple est inclus : son banc d'essai déduit ses contrôleurs de `defaultConfig`,
    // et le seul garde-fou contre un libellé anglais qui apparaîtrait tout seul est un
    // test (cf. `examples/react/src/config/configLabels.test.ts`).
    include: ['src/**/*.test.ts', 'examples/**/*.test.ts'],
    // Node ≥ 25 expose son PROPRE `localStorage` global (Web Storage natif), `undefined` sans
    // `--localstorage-file` : sa présence sur `globalThis` empêche vitest d'y poser celui de
    // jsdom, et tout test qui touche au stockage tombe sur `undefined`. Couper le natif rend
    // la place à jsdom. Le drapeau est connu de Node 22 (sans effet : rien n'y est actif par
    // défaut), donc la même config vaut pour les deux.
    execArgv: ['--no-experimental-webstorage'],
  },
  // L'exemple importe la lib par son nom public, comme le ferait une application. L'entrée
  // à part passe AVANT la principale, dont l'alias capturerait sinon le sous-chemin.
  resolve: {
    alias: {
      '@pasquelin/map3d/cesium-ion': resolve(__dirname, 'src/cesium-ion.ts'),
      '@pasquelin/map3d': resolve(__dirname, 'src/index.ts'),
    },
  },
})
