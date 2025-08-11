import { render, screen } from '@testing-library/react'
import { Navigation } from '@/components/layout/Navigation'

// Mock the Supabase client
jest.mock('@/lib/supabase/client', () => ({
  createClient: () => ({
    auth: {
      getUser: jest.fn().mockResolvedValue({ data: { user: null }, error: null }),
      onAuthStateChange: jest.fn(() => ({ 
        data: { 
          subscription: { unsubscribe: jest.fn() } 
        } 
      })),
      signOut: jest.fn().mockResolvedValue({ error: null }),
      signInWithOAuth: jest.fn().mockResolvedValue({ error: null }),
    },
    from: jest.fn(() => ({
      select: jest.fn().mockReturnThis(),
      eq: jest.fn().mockReturnThis(),
      single: jest.fn().mockResolvedValue({ data: { credits: 0 }, error: null }),
    })),
  }),
}))

describe('Navigation', () => {
  it('renders the logo and brand name', () => {
    render(<Navigation />)
    
    expect(screen.getByText('Coloraiy')).toBeInTheDocument()
  })

  it('renders all navigation links', () => {
    render(<Navigation />)
    
    // Main navigation items
    expect(screen.getByText('Home')).toBeInTheDocument()
    expect(screen.getByText('New Coloraiy')).toBeInTheDocument()
    expect(screen.getByText('My Coloraiys')).toBeInTheDocument()
    expect(screen.getByText('My Prints')).toBeInTheDocument()
    expect(screen.getByText('Gallery')).toBeInTheDocument()
    expect(screen.getByText('My Account')).toBeInTheDocument()
  })

  it('renders sign in button when no user is authenticated', async () => {
    render(<Navigation />)
    
    // Wait for component to finish loading
    await screen.findByText('Sign In')
    expect(screen.getByText('Sign In')).toBeInTheDocument()
  })

  it('has correct href attributes for navigation links', () => {
    render(<Navigation />)
    
    expect(screen.getByText('Home').closest('a')).toHaveAttribute('href', '/')
    expect(screen.getByText('New Coloraiy').closest('a')).toHaveAttribute('href', '/new')
    expect(screen.getByText('My Coloraiys').closest('a')).toHaveAttribute('href', '/my-coloraiys')
    expect(screen.getByText('My Prints').closest('a')).toHaveAttribute('href', '/my-prints')
    expect(screen.getByText('Gallery').closest('a')).toHaveAttribute('href', '/gallery')
    expect(screen.getByText('My Account').closest('a')).toHaveAttribute('href', '/my-account')
  })
})