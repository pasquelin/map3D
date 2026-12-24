import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { suppressNextClick } from './suppressNextClick'

beforeEach(() => vi.useFakeTimers())
afterEach(() => vi.useRealTimers())

describe('suppressNextClick', () => {
  const setup = () => {
    const el = document.createElement('div')
    const onClick = vi.fn()
    el.addEventListener('click', onClick)
    suppressNextClick(el, 100)
    return { el, onClick }
  }

  it('avale le clic d’un geste plus long que le délai', () => {
    const { el, onClick } = setup()
    vi.advanceTimersByTime(5000)
    window.dispatchEvent(new Event('pointerup'))
    el.click()
    expect(onClick).not.toHaveBeenCalled()
  })

  it('rend la main une fois le délai écoulé après le relâchement', () => {
    const { el, onClick } = setup()
    window.dispatchEvent(new Event('pointerup'))
    vi.advanceTimersByTime(101)
    el.click()
    expect(onClick).toHaveBeenCalledTimes(1)
  })
})
