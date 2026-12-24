import { BAR_INSET } from '../panelGeometry'

/**
 * Mentions des tuiles. Même halo que la signature « map3D », à sa gauche : lisibles sur
 * n'importe quel fond, sans panneau de plus sur la carte.
 */
export const CSS_CREDITS = `
.m3d-credits{position:absolute;z-index:var(--m3d-z-ui,999);
  right:var(--m3d-bar-inset, ${BAR_INSET}px);bottom:var(--m3d-bar-inset, ${BAR_INSET}px);
  max-width:calc(100% - 160px);display:flex;flex-wrap:wrap;justify-content:flex-end;gap:0 8px;
  pointer-events:none;font-size:11px;line-height:18px}
.m3d-credits-marked{right:calc(var(--m3d-bar-inset, ${BAR_INSET}px) + 56px)}
.m3d-credits a{pointer-events:auto;color:#fff;text-decoration:none;white-space:nowrap;
  text-shadow:0 0 2px #000,0 0 3px #000,0 0 4px rgba(0,0,0,0.8)}
.m3d-credits a:hover,.m3d-credits a:focus-visible{text-decoration:underline}
`
