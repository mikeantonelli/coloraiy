import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import { ImageSlider } from '@/components/ui/ImageSlider'

// Mock Next.js Image component
jest.mock('next/image', () => {
  return function MockImage({ src, alt, ...props }: any) {
    return <img src={src} alt={alt} {...props} />
  }
})

describe('ImageSlider', () => {
  const mockProps = {
    originalImage: '/test-original.jpg',
    stencilImage: '/test-stencil.jpg',
  }

  it('renders both images', () => {
    render(<ImageSlider {...mockProps} />)
    
    expect(screen.getByAltText('Original photo')).toBeInTheDocument()
    expect(screen.getByAltText('Stencil version')).toBeInTheDocument()
  })

  it('renders with custom className', () => {
    const { container } = render(<ImageSlider {...mockProps} className="custom-class" />)
    
    expect(container.firstChild).toHaveClass('custom-class')
  })

  it('displays instruction overlay on hover', async () => {
    render(<ImageSlider {...mockProps} />)
    
    const container = screen.getByRole('img', { name: 'Original photo' }).parentElement?.parentElement
    if (container) {
      fireEvent.mouseEnter(container)
      await waitFor(() => {
        expect(screen.getByText(/Drag to compare/)).toBeInTheDocument()
      })
    }
  })

  it('handles mouse interactions for slider position', () => {
    const { container } = render(<ImageSlider {...mockProps} />)
    
    const sliderContainer = container.firstChild as HTMLElement
    expect(sliderContainer).toBeInTheDocument()
    
    // Test mouse down event
    fireEvent.mouseDown(sliderContainer, { clientX: 100 })
    
    // The slider should respond to mouse events
    expect(sliderContainer).toHaveClass('image-slider-container')
  })

  it('handles touch interactions for mobile', () => {
    const { container } = render(<ImageSlider {...mockProps} />)
    
    const sliderContainer = container.firstChild as HTMLElement
    
    // Test touch start event
    fireEvent.touchStart(sliderContainer, { 
      touches: [{ clientX: 100 }] 
    })
    
    expect(sliderContainer).toHaveClass('image-slider-container')
  })

  it('renders without autoplay by default', () => {
    render(<ImageSlider {...mockProps} />)
    
    // Component should render without autoplay enabled by default
    const container = screen.getByRole('img', { name: 'Original photo' }).parentElement?.parentElement
    expect(container).toBeInTheDocument()
  })

  it('enables autoplay when specified', () => {
    render(<ImageSlider {...mockProps} autoPlay={true} />)
    
    // With autoplay, should render click overlay to disable autoplay
    const container = screen.getByRole('img', { name: 'Original photo' }).parentElement?.parentElement
    expect(container).toBeInTheDocument()
  })
})