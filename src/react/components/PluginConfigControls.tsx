import { useState } from 'react'
import type { PluginField } from '../../plugins/types'

/**
 * Auto-rendu des contrôles depuis le schéma déclaratif (D4). Contrôles DOM natifs thémés
 * (classes `m3d-*`), aucune dépendance externe. `secret` → `type=password`, jamais copié.
 * Rendu à l'identique dans le hub (lib) et le dev panel (exemple) — même source, le schéma.
 */
export function PluginConfigControls({
  schema,
  config,
  onChange,
}: {
  schema: readonly PluginField[]
  config: Record<string, unknown>
  onChange: (patch: Record<string, unknown>) => void
}) {
  return (
    <div className="m3d-plugin-config">
      {schema.map((f) => (
        <label key={f.key} className="m3d-plugin-field" title={f.help}>
          <span className="m3d-plugin-field-label">{f.label}</span>
          {renderControl(f, config[f.key], (v) => onChange({ [f.key]: v }))}
        </label>
      ))}
    </div>
  )
}

type NumberField = Extract<PluginField, { type: 'number' }>

/**
 * Curseur et champ d'un même nombre. Le brouillon ne garde qu'une saisie invalide : un
 * champ vidé ou hors bornes n'atteint pas le plugin, la valeur est bornée à la sortie du champ.
 */
function NumberControl({ field, value, set }: { field: NumberField; value: number; set: (v: number) => void }) {
  const [draft, setDraft] = useState<string | null>(null)
  const { min, max, step } = field
  const clamp = (v: number) => Math.min(max ?? Infinity, Math.max(min ?? -Infinity, v))
  return (
    <span className="m3d-plugin-number">
      {(['range', 'number'] as const).map((type) => (
        <input
          key={type}
          type={type}
          aria-label={field.label}
          min={min}
          max={max}
          step={step}
          value={type === 'number' && draft !== null ? draft : value}
          onChange={(e) => {
            const v = e.target.valueAsNumber
            const valid = v === clamp(v)
            setDraft(valid ? null : e.target.value)
            if (valid) set(v)
          }}
          onBlur={(e) => {
            const v = clamp(e.target.valueAsNumber)
            if (draft !== null && Number.isFinite(v)) set(v)
            setDraft(null)
          }}
        />
      ))}
    </span>
  )
}

function renderControl(field: PluginField, value: unknown, set: (v: unknown) => void) {
  switch (field.type) {
    case 'boolean':
      return (
        <input
          type="checkbox"
          className="m3d-plugin-checkbox"
          checked={Boolean(value)}
          onChange={(e) => set(e.target.checked)}
        />
      )
    case 'number':
      return <NumberControl field={field} value={Number(value)} set={set} />
    case 'string':
      return (
        <input
          type={field.secret ? 'password' : 'text'}
          className="m3d-plugin-input"
          placeholder={field.placeholder}
          value={String(value ?? '')}
          // secret : autocomplete off, jamais dans le presse-papier/logs
          autoComplete={field.secret ? 'off' : undefined}
          onChange={(e) => set(e.target.value)}
        />
      )
    case 'select':
      return (
        <select className="m3d-plugin-select" value={String(value)} onChange={(e) => set(e.target.value)}>
          {Object.entries(field.options).map(([k, label]) => (
            <option key={k} value={k}>
              {label}
            </option>
          ))}
        </select>
      )
  }
}
