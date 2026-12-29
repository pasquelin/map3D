import type { ReactNode } from 'react'

/** Entrée d'un menu contextuel. Hors de `react/` : le cœur et la recherche en portent aussi. */
export type MenuItem =
  | { separator: true }
  | {
      /** Identité de l'entrée quand la liste change menu ouvert — absente, son libellé et son rang. */
      id?: string
      icon?: ReactNode
      label: string
      /** Texte secondaire aligné à droite (compteur, valeur atteinte…). */
      hint?: ReactNode
      /** Pastille de couleur, occupe le slot d'icône quand `icon` est absent. */
      swatch?: string
      /** Item inerte : ni sélection, ni sous-menu, ni focus clavier. */
      disabled?: boolean
      /** Action destructive (suppression) : rendue en rouge, icône comprise. */
      danger?: boolean
      onSelect?: () => void
      /**
       * Sous-menu. La forme FONCTION est **synchrone** et n'est évaluée qu'à
       * l'ouverture du niveau : un menu à 12 entrées ne paie le calcul d'aucune
       * d'elles tant qu'on ne les ouvre pas, et rien ne peut partir en réseau
       * pendant un simple survol.
       */
      children?: MenuItem[] | (() => MenuItem[])
      separator?: false
    }
