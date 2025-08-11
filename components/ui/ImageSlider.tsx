'use client'

import { useState, useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import Image from 'next/image'

interface ImageSliderProps {
  originalImage: string
  stencilImage: string
  autoPlay?: boolean
  className?: string
}

export function ImageSlider({ originalImage, stencilImage, autoPlay = false, className = '' }: ImageSliderProps) {
  const [sliderPosition, setSliderPosition] = useState(35)
  const [isDragging, setIsDragging] = useState(false)
  const [autoPlayActive, setAutoPlayActive] = useState(autoPlay)
  const containerRef = useRef<HTMLDivElement>(null)

  // Auto-play animation
  useEffect(() => {
    if (!autoPlayActive || isDragging) return

    const animate = () => {
      // Move from 35% to 60% and back
      const duration = 3000 // 3 seconds
      const startTime = Date.now()
      const startPosition = 35
      const endPosition = 60

      const animateStep = () => {
        const elapsed = Date.now() - startTime
        const progress = Math.min(elapsed / duration, 1)
        
        // Use ease-in-out function
        const easeInOut = (t: number) => t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t
        const easedProgress = easeInOut(progress)
        
        const currentPosition = startPosition + (endPosition - startPosition) * easedProgress
        setSliderPosition(currentPosition)

        if (progress < 1) {
          requestAnimationFrame(animateStep)
        } else {
          // Pause at 60% then animate back
          setTimeout(() => {
            if (autoPlayActive) {
              animateBack()
            }
          }, 1000)
        }
      }

      const animateBack = () => {
        const duration = 3000
        const startTime = Date.now()
        const startPosition = 60
        const endPosition = 35

        const animateBackStep = () => {
          const elapsed = Date.now() - startTime
          const progress = Math.min(elapsed / duration, 1)
          
          const easeInOut = (t: number) => t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t
          const easedProgress = easeInOut(progress)
          
          const currentPosition = startPosition + (endPosition - startPosition) * easedProgress
          setSliderPosition(currentPosition)

          if (progress < 1) {
            requestAnimationFrame(animateBackStep)
          } else {
            // Pause then restart
            setTimeout(() => {
              if (autoPlayActive) {
                animate()
              }
            }, 1000)
          }
        }

        animateBackStep()
      }

      animateStep()
    }

    const initialDelay = setTimeout(animate, 1000)
    return () => clearTimeout(initialDelay)
  }, [autoPlayActive, isDragging])

  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true)
    setAutoPlayActive(false)
    updateSliderPosition(e)
  }

  const handleClick = (e: React.MouseEvent) => {
    setAutoPlayActive(false)
    updateSliderPosition(e)
  }

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return
    updateSliderPosition(e)
  }

  const handleMouseUp = () => {
    setIsDragging(false)
  }

  const handleTouchStart = (e: React.TouchEvent) => {
    setIsDragging(true)
    setAutoPlayActive(false)
    updateSliderPositionTouch(e)
  }

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isDragging) return
    e.preventDefault()
    updateSliderPositionTouch(e)
  }

  const handleTouchEnd = () => {
    setIsDragging(false)
  }

  const updateSliderPosition = (e: React.MouseEvent) => {
    if (!containerRef.current) return
    
    const rect = containerRef.current.getBoundingClientRect()
    const x = e.clientX - rect.left
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100))
    setSliderPosition(percentage)
  }

  const updateSliderPositionTouch = (e: React.TouchEvent) => {
    if (!containerRef.current) return
    
    const rect = containerRef.current.getBoundingClientRect()
    const x = e.touches[0].clientX - rect.left
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100))
    setSliderPosition(percentage)
  }

  return (
    <div 
      ref={containerRef}
      className={`relative w-full h-96 overflow-hidden image-slider-container select-none ${className}`}
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
      onClick={handleClick}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
    >
      {/* Original Image (bottom layer) */}
      <div className="absolute inset-0 w-full h-full">
        <Image
          src={originalImage}
          alt="Original photo"
          fill
          className="object-cover"
          priority
        />
      </div>

      {/* Stencil Image (top layer with clip) */}
      <div 
        className="absolute inset-0 w-full h-full overflow-hidden"
        style={{
          clipPath: `polygon(${sliderPosition}% 0%, 100% 0%, 100% 100%, ${sliderPosition}% 100%)`
        }}
      >
        <Image
          src={stencilImage}
          alt="Stencil version"
          fill
          className="object-cover"
          priority
        />
      </div>

      {/* Slider Handle */}
      <motion.div
        className="absolute top-0 bottom-0 w-1 bg-white shadow-lg slider-handle flex items-center justify-center"
        style={{
          left: `calc(${sliderPosition}% - 2px)`
        }}
        animate={{
          boxShadow: isDragging 
            ? '0 0 20px rgba(220, 93, 255, 0.5)' 
            : '0 4px 12px rgba(220, 93, 255, 0.3)'
        }}
      >
        {/* Handle grab indicator */}
        <div className="absolute w-6 h-16 -ml-3 bg-white rounded-full shadow-lg border-3 border-primary-500 flex items-center justify-center cursor-col-resize">
          <div className="w-1 h-8 bg-primary-500 rounded-full opacity-50"></div>
        </div>
      </motion.div>

      {/* Instructions overlay (shows on hover) */}
      {!isDragging && (
        <motion.div
          initial={{ opacity: 0 }}
          whileHover={{ opacity: 1 }}
          className="absolute inset-0 bg-black bg-opacity-20 flex items-center justify-center pointer-events-none"
        >
          <div className="bg-white bg-opacity-90 px-4 py-2 rounded-lg text-sm font-medium text-gray-900">
            Drag to compare • Click to stop auto-play
          </div>
        </motion.div>
      )}

    </div>
  )
}