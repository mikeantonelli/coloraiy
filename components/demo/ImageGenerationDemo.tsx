'use client'

import { useState } from 'react'
import { Wand2, Camera, Sparkles, Download } from 'lucide-react'
import { FAMILY_PROMPTS, generateFamilyPhoto, convertToStencil } from '@/lib/image-generation'

export function ImageGenerationDemo() {
  const [isGenerating, setIsGenerating] = useState(false)
  const [currentStep, setCurrentStep] = useState<'idle' | 'generating' | 'converting' | 'complete'>('idle')
  const [generatedImages, setGeneratedImages] = useState<{
    original?: string
    stencil?: string
  }>({})

  const handleGenerateDemo = async () => {
    setIsGenerating(true)
    setCurrentStep('generating')
    
    try {
      // Step 1: Generate original image
      const originalUrl = await generateFamilyPhoto({
        prompt: FAMILY_PROMPTS.HUMAN_PYRAMID,
        style: 'realistic',
        quality: 'hd'
      })
      
      setGeneratedImages({ original: originalUrl })
      setCurrentStep('converting')
      
      // Step 2: Convert to stencil
      const stencilResult = await convertToStencil(originalUrl)
      
      if (stencilResult.success && stencilResult.stencilUrl) {
        setGeneratedImages({
          original: originalUrl,
          stencil: stencilResult.stencilUrl
        })
        setCurrentStep('complete')
      } else {
        throw new Error(stencilResult.error || 'Failed to convert image')
      }
    } catch (error) {
      console.error('Demo generation failed:', error)
      setCurrentStep('idle')
    } finally {
      setIsGenerating(false)
    }
  }

  const resetDemo = () => {
    setCurrentStep('idle')
    setGeneratedImages({})
  }

  return (
    <div className="bg-white rounded-xl p-8 shadow-lg border border-gray-100 max-w-4xl mx-auto">
      <div className="text-center mb-8">
        <div className="inline-flex items-center space-x-2 bg-purple-50 text-purple-700 px-4 py-2 rounded-full text-sm font-medium mb-4">
          <Wand2 className="w-4 h-4" />
          <span>AI Image Generation Demo</span>
        </div>
        
        <h2 className="text-2xl font-bold text-gray-900 mb-2">
          See Real AI Image Generation in Action
        </h2>
        <p className="text-gray-600 max-w-2xl mx-auto">
          This demo shows how we'll use AI to generate realistic family photos 
          and convert them to beautiful coloring pages using Claude's vision capabilities.
        </p>
      </div>

      {/* Current demo images (placeholders) */}
      <div className="grid md:grid-cols-2 gap-6 mb-8">
        <div className="relative">
          <div className="aspect-[4/3] bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg border border-gray-200 flex items-center justify-center">
            {generatedImages.original ? (
              <img 
                src={generatedImages.original} 
                alt="Generated family photo" 
                className="w-full h-full object-cover rounded-lg"
              />
            ) : (
              <div className="text-center">
                <Camera className="w-12 h-12 text-gray-400 mx-auto mb-2" />
                <p className="text-gray-500 font-medium">Original Photo</p>
                <p className="text-sm text-gray-400">AI Generated</p>
              </div>
            )}
          </div>
          {currentStep === 'generating' && (
            <div className="absolute inset-0 bg-white bg-opacity-90 rounded-lg flex items-center justify-center">
              <div className="text-center">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-purple-600 mx-auto mb-2"></div>
                <p className="text-sm font-medium text-purple-600">Generating photo...</p>
              </div>
            </div>
          )}
        </div>

        <div className="relative">
          <div className="aspect-[4/3] bg-gradient-to-br from-gray-50 to-gray-100 rounded-lg border border-gray-200 flex items-center justify-center">
            {generatedImages.stencil ? (
              <img 
                src={generatedImages.stencil} 
                alt="Generated coloring page" 
                className="w-full h-full object-cover rounded-lg"
              />
            ) : (
              <div className="text-center">
                <Sparkles className="w-12 h-12 text-gray-400 mx-auto mb-2" />
                <p className="text-gray-500 font-medium">Coloring Page</p>
                <p className="text-sm text-gray-400">AI Converted</p>
              </div>
            )}
          </div>
          {currentStep === 'converting' && (
            <div className="absolute inset-0 bg-white bg-opacity-90 rounded-lg flex items-center justify-center">
              <div className="text-center">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-purple-600 mx-auto mb-2"></div>
                <p className="text-sm font-medium text-purple-600">Converting to coloring page...</p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Progress Steps */}
      <div className="flex justify-center items-center space-x-4 mb-8">
        <div className={`flex items-center space-x-2 px-3 py-2 rounded-full text-sm ${
          currentStep === 'generating' || currentStep === 'converting' || currentStep === 'complete'
            ? 'bg-green-100 text-green-700' 
            : 'bg-gray-100 text-gray-500'
        }`}>
          <div className={`w-2 h-2 rounded-full ${
            currentStep === 'generating' || currentStep === 'converting' || currentStep === 'complete'
              ? 'bg-green-500' 
              : 'bg-gray-300'
          }`}></div>
          <span>Generate Photo</span>
        </div>

        <div className="w-8 h-px bg-gray-300"></div>

        <div className={`flex items-center space-x-2 px-3 py-2 rounded-full text-sm ${
          currentStep === 'converting' || currentStep === 'complete'
            ? 'bg-green-100 text-green-700' 
            : 'bg-gray-100 text-gray-500'
        }`}>
          <div className={`w-2 h-2 rounded-full ${
            currentStep === 'converting' || currentStep === 'complete'
              ? 'bg-green-500' 
              : 'bg-gray-300'
          }`}></div>
          <span>Convert to Stencil</span>
        </div>

        <div className="w-8 h-px bg-gray-300"></div>

        <div className={`flex items-center space-x-2 px-3 py-2 rounded-full text-sm ${
          currentStep === 'complete'
            ? 'bg-green-100 text-green-700' 
            : 'bg-gray-100 text-gray-500'
        }`}>
          <div className={`w-2 h-2 rounded-full ${
            currentStep === 'complete'
              ? 'bg-green-500' 
              : 'bg-gray-300'
          }`}></div>
          <span>Ready to Color</span>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex justify-center space-x-4">
        {currentStep === 'idle' && (
          <button
            onClick={handleGenerateDemo}
            disabled={isGenerating}
            className="inline-flex items-center space-x-2 bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 text-white font-semibold py-3 px-6 rounded-lg transition-colors duration-200 disabled:opacity-50"
          >
            <Wand2 className="w-5 h-5" />
            <span>Generate Demo Images</span>
          </button>
        )}

        {currentStep === 'complete' && (
          <>
            <button
              onClick={resetDemo}
              className="inline-flex items-center space-x-2 bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold py-3 px-6 rounded-lg transition-colors duration-200"
            >
              <span>Try Again</span>
            </button>
            <button className="inline-flex items-center space-x-2 bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white font-semibold py-3 px-6 rounded-lg transition-colors duration-200">
              <Download className="w-5 h-5" />
              <span>Download Coloring Page</span>
            </button>
          </>
        )}
      </div>

      {/* Technical Details */}
      <div className="mt-8 p-4 bg-gray-50 rounded-lg">
        <h3 className="font-semibold text-gray-900 mb-2">How This Works:</h3>
        <ul className="text-sm text-gray-600 space-y-1">
          <li>• <strong>Image Generation:</strong> DALL-E 3 or Midjourney creates realistic family photos from text prompts</li>
          <li>• <strong>AI Analysis:</strong> Claude analyzes the image for content safety and conversion suitability</li>
          <li>• <strong>Stencil Creation:</strong> Claude's vision capabilities convert photos to line art perfect for coloring</li>
          <li>• <strong>Quality Control:</strong> Automatic checks ensure family-friendly content and optimal coloring complexity</li>
        </ul>
      </div>
    </div>
  )
}