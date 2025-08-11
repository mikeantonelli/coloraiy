import { render, screen } from '@testing-library/react'
import { HeroSection } from '@/components/home/HeroSection'

describe('HeroSection', () => {
  it('renders the main heading', () => {
    render(<HeroSection />)
    
    expect(screen.getByText('Turn Photos into')).toBeInTheDocument()
    expect(screen.getByText('Beautiful Coloring Pages')).toBeInTheDocument()
  })

  it('renders the upload button', () => {
    render(<HeroSection />)
    
    const uploadButton = screen.getByText('Upload Your Photo')
    expect(uploadButton).toBeInTheDocument()
    expect(uploadButton.closest('a')).toHaveAttribute('href', '/new')
  })

  it('renders the gallery button', () => {
    render(<HeroSection />)
    
    const galleryButton = screen.getByText('View Gallery')
    expect(galleryButton).toBeInTheDocument()
    expect(galleryButton.closest('a')).toHaveAttribute('href', '/gallery')
  })

  it('renders the feature indicators', () => {
    render(<HeroSection />)
    
    expect(screen.getByText('Instant Processing')).toBeInTheDocument()
    expect(screen.getByText('High Quality Output')).toBeInTheDocument()
    expect(screen.getByText('Privacy Focused')).toBeInTheDocument()
  })

  it('renders the image slider demo section', () => {
    render(<HeroSection />)
    
    expect(screen.getByText('See the Magic in Action')).toBeInTheDocument()
    expect(screen.getByText('Drag the slider to reveal the transformation')).toBeInTheDocument()
  })
})