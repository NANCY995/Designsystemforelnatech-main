import React from 'react'
import { render, screen, fireEvent } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import App from './App'

describe('Theme toggle', () => {
  it('toggles dark mode and persists', async () => {
    // Render App
    render(<App />)
    const toggleBtn = screen.getByLabelText(/Toggle theme/i)
    expect(toggleBtn).toBeInTheDocument()
    // Click to enable dark mode
    fireEvent.click(toggleBtn)
    // Expect root to have dark class
    expect(document.documentElement).toContain('dark')
    // Check persistence in localStorage
    expect(localStorage.getItem('theme')).toBe('dark')
    // Click again to toggle back
    fireEvent.click(toggleBtn)
    expect(document.documentElement).not.toContain('dark')
  })
})
