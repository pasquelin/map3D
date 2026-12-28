/**
 * Regroupement des markers proches — paramètres de l'**algorithme** (supercluster).
 *
 * ⚠️ Ils vivaient dans `MapTheme`, du mauvais côté de la ligne que pose le préambule
 * de ce fichier : personne ne change le rayon de regroupement ni le nombre minimal de
 * points pour une charte graphique, mais on le fait pour une densité de données. Ce
 * qui relève bien du thème — rayon du donut, arc, contour — reste dans
 * `theme.clusters`, à ne pas confondre.
 */
export type ClusteringConfig = {
  /** Rayon de regroupement, en pixels écran. */
  radius: number
  /** En deçà, les points restent individuels. */
  minPoints: number
  /** Zoom au-delà duquel le regroupement géographique s'arrête. */
  maxZoom: number
  /** Quantification du zoom pour la stabilité des paliers de cluster. */
  levelQuantization: number
  /**
   * Zoom le plus proche qu'un clic sur une pastille atteint. Un cluster inséparable
   * (points confondus) y éclate en éventail, ou s'ouvre en liste (cf. `inseparable`).
   * C'est le zoom max UTILE de la caméra, au-delà duquel elle entre
   * dans le bâti 3D. `19` ≈ 76 m d'altitude.
   */
  spiderfyZoom: number
  /**
   * Sort des markers qu'aucun zoom ne sépare (points confondus, zoom maximal atteint).
   *
   * - `'spiderfy'` : ils s'écartent en éventail, donc hors de leur vraie position.
   * - `'list'` : aucun marker ne bouge. Le clic sur la pastille ouvre un menu qui les
   *   liste ; choisir une ligne agit comme un clic sur ce marker.
   */
  inseparable: 'spiderfy' | 'list'
}
