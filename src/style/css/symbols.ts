export const CSS_SYMBOLS = `
/* ── Palette de symboles (SymbolPaletteButton) ────────────────────────────────
   Réutilise le langage du panneau « Couches » (m3d-panel, m3d-tagsearch,
   m3d-tagcount, m3d-tagempty) et n'ajoute que la grille de vignettes. */
/* Même flyout que « Couches » (cf. .m3d-tagpanel, où le bloc est groupé) : seule
   la largeur diffère, la grille de vignettes étant plus large qu'une liste. */
.m3d-sympalette{position:relative}
.m3d-sympanel{width:272px}
/* Choix d'affiliation : segments compacts, un seul actif. */
.m3d-symvariants{display:flex;gap:3px}
.m3d-symvariant{display:flex;align-items:center;justify-content:center;gap:4px;flex:1;min-width:0;
  padding:5px 4px;border:1px solid var(--m3d-border);border-radius:8px;background:transparent;
  cursor:pointer;font-family:inherit;font-size:var(--m3d-size-xs);color:var(--m3d-muted);
  overflow:hidden;text-overflow:ellipsis;white-space:nowrap;transition:background .14s,color .14s}
.m3d-symvariant:hover{background:color-mix(in srgb,var(--m3d-text) 8%,transparent)}
.m3d-symvariant.m3d-on{background:var(--m3d-accent);border-color:var(--m3d-accent);color:#fff}
.m3d-symhint{display:flex;align-items:center;gap:5px;font-size:var(--m3d-size-xs);color:var(--m3d-muted)}
/* Seuls les groupes scrollent : recherche, affiliations et consigne restent visibles. */
.m3d-symgroups{display:flex;flex-direction:column;gap:9px;flex:1 1 auto;min-height:0;overflow-y:auto}
.m3d-symgroup-title{display:flex;align-items:center;gap:6px;margin:0 0 4px;padding:0 2px;
  font-size:var(--m3d-size-xs);font-weight:var(--m3d-weight-semibold);text-transform:uppercase;letter-spacing:.04em;
  color:var(--m3d-muted)}
/* Vignettes plus larges qu'avant : chacune loge désormais un libellé sous le glyphe,
   un pictogramme MIL-STD seul ne disant pas de quoi il s'agit. */
.m3d-symgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(62px,1fr));gap:3px}
/* Colonne glyphe + libellé. Le libellé a une hauteur constante (deux lignes), ce qui
   garde les glyphes d'une même rangée alignés même si un nom tient sur une seule ligne. */
.m3d-symitem{display:flex;flex-direction:column;align-items:center;gap:3px;min-width:0;
  padding:5px 3px 4px;border:1px solid transparent;border-radius:9px;
  cursor:grab;transition:background .14s,border-color .14s,transform .1s}
.m3d-symitem:hover{background:color-mix(in srgb,var(--m3d-text) 8%,transparent);
  border-color:var(--m3d-border)}
.m3d-symitem:active{transform:scale(.94)}
/* Graphique multi-points : se choisit au clic (pas de glisser) — curseur de clic. */
.m3d-symitem.m3d-symitem-pick{cursor:pointer}
/* Libellé tronqué à deux lignes : hauteur constante pour que toutes les cases d'une
   rangée s'alignent, le texte entier restant dans l'infobulle (title) au survol. */
.m3d-symlabel{width:100%;font-size:var(--m3d-size-xs);line-height:1.15;height:2.3em;
  color:var(--m3d-muted);text-align:center;overflow:hidden;text-overflow:ellipsis;
  display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;word-break:break-word}
.m3d-symglyph{display:grid;place-items:center}
.m3d-symglyph > svg{width:100%;height:100%;display:block;overflow:visible}
.m3d-symskeleton{display:block;border-radius:var(--m3d-radius-sm);
  background:color-mix(in srgb,var(--m3d-text) 12%,transparent);
  animation:m3d-sympulse 1.1s ease-in-out infinite}
@keyframes m3d-sympulse{0%,100%{opacity:.45}50%{opacity:.9}}
/* Le ghost de palette n'a pas à grossir ×2.2 comme celui d'un marker vers la dock :
   il représente déjà la taille à laquelle le symbole sera posé. */
.m3d-drag-ghost.m3d-symghost,.m3d-drag-ghost.m3d-symghost.m3d-drag-over{
  transform:translate(-50%,-50%) scale(1)}
/* Étiquette d'un graphique multi-points posé : gabarit du label de la règle, plus une
   pastille à la couleur du trait (posée par le core) qui la relie à SA forme. Deux
   lignes possibles : nom du catalogue, puis nom propre (commentaire) de la forme. */
.m3d-symgraphic-label{position:absolute;left:0;top:0;background:var(--m3d-panel);
  color:var(--m3d-text);border:1px solid var(--m3d-border);backdrop-filter:var(--m3d-surface-filter);
  border-left:4px solid var(--m3d-symgraphic-color,var(--m3d-accent));
  font-size:var(--m3d-size-xs);font-weight:var(--m3d-weight-semibold);padding:3px 9px;
  border-radius:var(--m3d-radius-sm);white-space:pre-line;text-align:center;line-height:1.35;
  box-shadow:var(--m3d-shadow-sm);pointer-events:none}
/* Barre de pose multi-points : en bas au centre, interactive (valider, annuler, nom). */
.m3d-symgraphic-bar{position:absolute;left:50%;bottom:24px;transform:translateX(-50%);
  z-index:var(--m3d-z-ui,999);box-sizing:border-box;width:min(380px,calc(100% - 32px));
  padding:10px 12px;display:flex;flex-direction:column;gap:8px}
.m3d-symgraphic-head{display:flex;align-items:center;gap:8px;min-width:0}
.m3d-symgraphic-name{flex:1;min-width:0;font-size:var(--m3d-size-sm);font-weight:var(--m3d-weight-semibold);
  color:var(--m3d-text);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.m3d-symgraphic-progress{font-size:var(--m3d-size-xs);color:var(--m3d-muted)}
.m3d-symgraphic-title{box-sizing:border-box;width:100%;padding:6px 9px;border:1px solid var(--m3d-border);
  border-radius:8px;background:transparent;color:var(--m3d-text);font-family:inherit;font-size:var(--m3d-size-xs)}
.m3d-symgraphic-bar .m3d-confirm-ok:disabled{opacity:.45;cursor:default}
`
