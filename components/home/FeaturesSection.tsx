'use client'

import { motion } from 'framer-motion'
import { Zap, Shield, Heart, Download, Printer, Sparkles } from 'lucide-react'

const features = [
  {
    icon: Zap,
    title: 'Lightning Fast Processing',
    description: 'Transform your photos into beautiful coloring pages in seconds using advanced AI technology.',
    color: 'text-yellow-500'
  },
  {
    icon: Shield,
    title: 'Privacy First',
    description: 'Your photos are processed securely and never stored permanently on our servers.',
    color: 'text-green-500'
  },
  {
    icon: Heart,
    title: 'Family Focused',
    description: 'Perfect for creating meaningful moments with children, grandparents, and loved ones.',
    color: 'text-red-500'
  },
  {
    icon: Download,
    title: 'High-Quality Downloads',
    description: 'Get crisp, print-ready coloring pages in multiple formats and sizes.',
    color: 'text-blue-500'
  },
  {
    icon: Printer,
    title: 'Print & Mail Service',
    description: 'Optional printing service - we\'ll print and mail your coloring pages directly to you.',
    color: 'text-purple-500'
  },
  {
    icon: Sparkles,
    title: 'Multiple Regenerations',
    description: 'Not happy with the result? Regenerate up to 3 times per image to get it perfect.',
    color: 'text-pink-500'
  }
]

export function FeaturesSection() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-gray-900 mb-4">
            Why Choose Coloraiy?
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            We've built the most advanced and user-friendly photo-to-coloring-page service, 
            designed with families in mind.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="relative group"
            >
              <div className="bg-white p-8 rounded-2xl border border-gray-100 shadow-lg hover:shadow-xl transition-all duration-300 group-hover:-translate-y-1 h-full">
                <div className={`inline-flex items-center justify-center w-12 h-12 rounded-lg bg-gray-50 ${feature.color} mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <feature.icon className="w-6 h-6" />
                </div>
                
                <h3 className="text-xl font-semibold text-gray-900 mb-4">
                  {feature.title}
                </h3>
                
                <p className="text-gray-600 leading-relaxed">
                  {feature.description}
                </p>

                {/* Hover effect gradient */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary-50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl pointer-events-none"></div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Stats section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8 text-center"
        >
          <div className="p-6">
            <div className="text-3xl sm:text-4xl font-bold text-primary-600 mb-2">10K+</div>
            <div className="text-gray-600 font-medium">Photos Transformed</div>
          </div>
          <div className="p-6">
            <div className="text-3xl sm:text-4xl font-bold text-secondary-600 mb-2">98%</div>
            <div className="text-gray-600 font-medium">Customer Satisfaction</div>
          </div>
          <div className="p-6">
            <div className="text-3xl sm:text-4xl font-bold text-accent-600 mb-2">2.5s</div>
            <div className="text-gray-600 font-medium">Average Processing</div>
          </div>
          <div className="p-6">
            <div className="text-3xl sm:text-4xl font-bold text-pink-600 mb-2">24/7</div>
            <div className="text-gray-600 font-medium">Always Available</div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}