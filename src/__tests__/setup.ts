import '@testing-library/jest-dom'
import { cleanup } from '@testing-library/react'
import ResizeObserver from 'resize-observer-polyfill'
import { afterEach, vi } from 'vitest'

// Polyfills
global.ResizeObserver = ResizeObserver

// Automatically unmount React components after each test to prevent memory leaks and test pollution
afterEach(() => {
  cleanup()
  vi.clearAllMocks()
})
