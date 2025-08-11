'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Upload, ArrowRight, Sparkles } from 'lucide-react'
import Link from 'next/link'
import { ImageSlider } from '@/components/ui/ImageSlider'

const heroImages = {
  original: '/examples/family-original.svg',
  stencil: '/examples/family-stencil.svg',
}

export function HeroSection() {
  const [showCTA, setShowCTA] = useState(false)

  useEffect(() => {
    // Show CTA after a brief delay to draw attention
    const timer = setTimeout(() => setShowCTA(true), 2000)
    return () => clearTimeout(timer)
  }, [])

  return (
    <section className="hero-gradient relative flex min-h-screen items-center justify-center overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute left-10 top-10 h-72 w-72 animate-pulse-slow rounded-full bg-primary-300/20 blur-3xl"></div>
        <div className="absolute bottom-10 right-10 h-96 w-96 animate-pulse-slow rounded-full bg-secondary-300/20 blur-3xl delay-1000"></div>
        <div className="absolute left-1/2 top-1/2 h-[800px] w-[800px] -translate-x-1/2 -translate-y-1/2 transform rounded-full bg-accent-200/10 blur-3xl"></div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          {/* Left side - Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center lg:text-left"
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="mb-6 inline-flex items-center space-x-2 rounded-full bg-primary-50 px-4 py-2 text-sm font-medium text-primary-700"
            >
              <Sparkles className="h-4 w-4" />
              <span>AI-Powered Photo Transformation</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="mb-6 font-serif text-4xl font-bold leading-tight text-gray-900 sm:text-5xl lg:text-6xl"
            >
              Turn Photos into
              <span className="block bg-gradient-to-r from-primary-600 via-secondary-500 to-accent-500 bg-clip-text text-transparent">
                Beautiful Coloring Pages
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.6 }}
              className="mx-auto mb-8 max-w-lg text-xl text-gray-600 lg:mx-0"
            >
              Create lasting memories with custom coloring pages from your favorite family photos.
              Perfect for grandparents, new mothers, and special occasions.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.6 }}
              className="flex flex-col justify-center gap-4 sm:flex-row lg:justify-start"
            >
              <AnimatePresence>
                {showCTA && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ type: 'spring', duration: 0.6 }}
                  >
                    <Link
                      href="/new"
                      className="inline-flex transform items-center justify-center space-x-2 rounded-lg bg-gradient-to-r from-primary-600 to-primary-700 px-8 py-4 font-semibold text-white shadow-lg transition-all duration-200 hover:-translate-y-0.5 hover:from-primary-700 hover:to-primary-800 hover:shadow-xl"
                    >
                      <Upload className="h-5 w-5" />
                      <span>Upload Your Photo</span>
                      <ArrowRight className="h-5 w-5" />
                    </Link>
                  </motion.div>
                )}
              </AnimatePresence>

              <Link
                href="/gallery"
                className="inline-flex items-center justify-center space-x-2 rounded-lg border-2 border-gray-300 bg-white px-8 py-4 font-semibold text-gray-900 transition-all duration-200 hover:border-primary-300 hover:bg-gray-50"
              >
                <span>View Gallery</span>
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.2, duration: 0.6 }}
              className="mt-8 flex items-center justify-center space-x-6 text-sm text-gray-500 lg:justify-start"
            >
              <div className="flex items-center space-x-2">
                <div className="h-2 w-2 rounded-full bg-green-500"></div>
                <span>Instant Processing</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="h-2 w-2 rounded-full bg-blue-500"></div>
                <span>High Quality Output</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="h-2 w-2 rounded-full bg-purple-500"></div>
                <span>Privacy Focused</span>
              </div>
            </motion.div>
          </motion.div>

          {/* Right side - Image Slider Demo */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="relative"
          >
            <div className="relative rounded-2xl bg-white bg-opacity-95 p-4 shadow-2xl backdrop-blur-sm">
              <div className="mb-4 text-center">
                <h3 className="mb-1 text-lg font-semibold text-gray-900">
                  See the Magic in Action
                </h3>
                <p className="text-sm text-gray-600">
                  Drag the slider to reveal the transformation
                </p>
              </div>

              <ImageSlider
                originalImage={heroImages.original}
                stencilImage={heroImages.stencil}
                autoPlay={true}
                className="overflow-hidden rounded-xl"
              />

              <div className="mt-4 flex justify-between text-xs font-medium text-gray-500">
                <span>Original Photo</span>
                <span>Coloring Page</span>
              </div>
            </div>

            {/* Floating elements */}
            <motion.div
              animate={{ y: [-10, 10, -10] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -right-4 -top-4 rounded-full bg-secondary-400 p-3 text-white shadow-lg"
            >
              <Sparkles className="h-6 w-6" />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
