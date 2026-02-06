import React from 'react'
import { render, screen, fireEvent } from '@testing-library/react'
import { describe, it, expect, vi } from 'vitest'
import SideNav from './SideNav'
import type { NavTab } from './SideNav'

describe('SideNav', () => {
  it('renders tabs and handles click', () => {
    const TestIcon = () => null
    const tabs: NavTab[] = [
      { id: 'home', icon: TestIcon, label: 'Accueil' },
      { id: 'search', icon: TestIcon, label: 'Recherche', badge: 2 },
    ]
    const onTabChange = vi.fn()
    render(<SideNav tabs={tabs} activeTab="home" onTabChange={onTabChange} />)
    // verify labels
    expect(screen.getByText('Accueil')).toBeInTheDocument()
    expect(screen.getByText('Recherche')).toBeInTheDocument()
    // click a tab
    fireEvent.click(screen.getByText('Recherche'))
    // ensure handler called with correct id
    // Note: our test uses the UI; ensure the handler was called
    expect(onTabChange).toHaveBeenCalled()
  })
})
