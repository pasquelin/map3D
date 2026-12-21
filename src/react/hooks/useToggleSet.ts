import { useCallback, useState } from 'react'

/** Copie de `set` où `key` est retirée si elle y était, ajoutée sinon. */
export function toggled<K>(set: ReadonlySet<K>, key: K): Set<K> {
  const next = new Set(set)
  if (!next.delete(key)) next.add(key)
  return next
}

/**
 * État d'un Set de clés avec bascule ajout/retrait — une préférence d'affichage
 * (groupes pliés/dépliés), pas de la donnée. PARTAGÉ : loupe et sélecteur portent
 * la même mécanique de repli. `initial` optionnel pour démarrer avec des clés déjà posées.
 */
export function useToggleSet<K>(initial?: () => ReadonlySet<K>): [ReadonlySet<K>, (key: K) => void] {
  const [set, setSet] = useState<ReadonlySet<K>>(initial ?? (() => new Set<K>()))
  const toggle = useCallback((key: K) => {
    setSet((cur) => toggled(cur, key))
  }, [])
  return [set, toggle]
}
