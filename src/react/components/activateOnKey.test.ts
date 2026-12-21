import type { KeyboardEvent } from 'react'
import { describe, expect, it, vi } from 'vitest'
import { activateOnKey } from './activateOnKey'

const press = (key: string) => {
  const action = vi.fn()
  const preventDefault = vi.fn()
  activateOnKey(action)({ key, preventDefault } as unknown as KeyboardEvent)
  return { action, preventDefault }
}

describe('activateOnKey', () => {
  it.each(['Enter', ' '])('la touche « %s » déclenche l’action et bloque l’effet natif', (key) => {
    const { action, preventDefault } = press(key)
    expect(action).toHaveBeenCalledOnce()
    expect(preventDefault).toHaveBeenCalledOnce()
  })

  it('laisse passer les autres touches', () => {
    const { action, preventDefault } = press('Tab')
    expect(action).not.toHaveBeenCalled()
    expect(preventDefault).not.toHaveBeenCalled()
  })
})
