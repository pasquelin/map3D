import { mdiMagnify } from '@mdi/js'
import { UiIcon } from './UiIcon'

/** Champ de recherche en tête d'un panneau (couches, catalogue, symboles), focalisé à l'ouverture. */
export function PanelSearch({
  value,
  placeholder,
  onChange,
}: {
  value: string
  placeholder: string
  onChange: (value: string) => void
}) {
  return (
    <div className="m3d-tagsearch">
      <UiIcon path={mdiMagnify} />
      <input autoFocus value={value} placeholder={placeholder} onChange={(e) => onChange(e.target.value)} />
    </div>
  )
}
