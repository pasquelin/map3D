/**
 * Ciel atmosphérique procédural (modèle de Preetham + nuages), révélé en FONDU quand on
 * descend vers le sol en 3D. En vue globe (haute altitude) l'atmosphère est invisible : il reste
 * les étoiles, la Voie lactée, le soleil avec son éclat et la lune, que seule la Terre cache.
 *
 * Le soleil est le vrai point subsolaire calculé pour `date` ; le lieu est celui de
 * la caméra, donc voyager d'un continent à l'autre change le jour/la nuit. De nuit, les étoiles
 * restent visibles et la lune est à sa vraie place. Aucune couleur à
 * régler ici : le jour est calculé physiquement ; le coucher et la nuit ont leurs teintes propres.
 */
export type SkyConfig = {
  /** Active le ciel. `false` = étoiles + fond couleur seuls (comportement d'avant). */
  enabled: boolean
  /** Voile atmosphérique : `1` = ciel limpide, `~10` = brumeux/laiteux. */
  turbidity: number
  /** Diffusion de Rayleigh — intensité du bleu du ciel. */
  rayleigh: number
  /** Diffusion de Mie — force du halo autour du soleil. */
  mieCoefficient: number
  /** Directionnalité de Mie (0..1) — concentration du halo solaire. */
  mieDirectionalG: number
  clouds: {
    /** Couverture nuageuse : `0` = ciel dégagé, `1` = couvert. */
    coverage: number
    /** Opacité des nuages (0..1). */
    density: number
    /** Échelle du motif de nuages (plus petit = nuages plus grands). */
    scale: number
    /** Élévation apparente de la couche (0..1). */
    elevation: number
  }
  /**
   * Fondu étoiles → ciel, en **altitude caméra (m)**. Au-dessus de `start` :
   * atmosphère invisible (vue globe). En dessous de `end` : ciel plein. Entre les deux :
   * fondu progressif. Le soleil et la lune n'y sont pas soumis. `start` doit être > `end`.
   */
  fade: {
    start: number
    end: number
  }
  /**
   * Instant (ms epoch, comme `Date.now()`) qui fixe la position du soleil et de la lune. `0` = l'heure
   * de montage de la carte, figée. Une valeur > 0 fige un instant précis (déterministe).
   */
  date: number
  /**
   * Couleurs du lever et du coucher (orange, rose, mauve), quand le soleil est bas.
   * `0` = modèle physique seul, plus terne ; `1` = pleines couleurs.
   */
  sunset: number
  /** Disque du soleil, visible du lever au coucher, et depuis l'espace. */
  sun: {
    /** Taille apparente (`1` = taille réelle, minimum). */
    size: number
    /** Force de l'éclat autour du disque : `0` = disque seul, `1` = normale. */
    glow: number
  }
  /** Ciel de nuit : étoiles, lueur de l'horizon et lune, à sa position et sa phase réelles. */
  night: {
    /** Lueur bleutée de l'atmosphère de nuit : `0` = noir d'encre, `1` = normale. */
    glow: number
    /** Éclat des étoiles (vraies constellations). `0` = aucune. */
    stars: number
    /** Éclat de la Voie lactée. `0` = aucune. */
    milkyWay: number
    /** Éclat de la lune et de son halo. `0` = pas de lune. */
    moon: number
    /** Taille apparente de la lune (`1` = taille réelle, minimum). */
    moonSize: number
  }
}
