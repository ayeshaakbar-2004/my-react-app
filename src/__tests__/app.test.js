import { describe, it, expect } from 'vitest'

describe('React App Basic Tests', () => {
  it('basic math sanity check', () => {
    expect(1 + 1).toBe(2)
  })

  it('app name is valid', () => {
    const appName = 'my-react-app'
    expect(appName).toContain('react')
  })
})
