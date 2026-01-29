import { describe, it, expect } from 'vitest'
import { greet } from './index'

describe('greet', () => {
  it('should return a greeting with the given name', () => {
    expect(greet('World')).toBe('Hello from World!')
  })

  it('should handle empty string', () => {
    expect(greet('')).toBe('Hello from !')
  })
})
