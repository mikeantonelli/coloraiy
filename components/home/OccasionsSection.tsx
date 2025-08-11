'use client'

import { motion } from 'framer-motion'
import { Calendar, Gift, Heart, Star, Baby, Cake, TreePine, Users } from 'lucide-react'
import Link from 'next/link'

const occasions = [
  {
    icon: Baby,
    title: 'Baby Showers',
    description: 'Create personalized coloring pages featuring the expecting family for guests to enjoy.',
    color: 'from-pink-400 to-pink-600',
    bgColor: 'bg-pink-50',
    textColor: 'text-pink-600'
  },
  {
    icon: Cake,
    title: 'Birthday Parties',
    description: 'Transform birthday memories into fun coloring activities for party guests.',
    color: 'from-purple-400 to-purple-600',
    bgColor: 'bg-purple-50',
    textColor: 'text-purple-600'
  },
  {
    icon: Users,
    title: 'Family Gatherings',
    description: 'Bridge generations by creating coloring pages from cherished family photos.',
    color: 'from-blue-400 to-blue-600',
    bgColor: 'bg-blue-50',
    textColor: 'text-blue-600'
  },
  {
    icon: TreePine,
    title: 'Holiday Gifts',
    description: 'Give the gift of creativity with personalized coloring books for any holiday.',
    color: 'from-green-400 to-green-600',
    bgColor: 'bg-green-50',
    textColor: 'text-green-600'
  },
  {
    icon: Heart,
    title: 'Valentine\'s Day',
    description: 'Share love through custom coloring pages featuring your favorite couple photos.',
    color: 'from-red-400 to-red-600',
    bgColor: 'bg-red-50',
    textColor: 'text-red-600'
  },
  {
    icon: Star,
    title: 'Graduations',
    description: 'Celebrate achievements with memorable coloring pages of the graduate.',
    color: 'from-yellow-400 to-yellow-600',
    bgColor: 'bg-yellow-50',
    textColor: 'text-yellow-600'
  }
]

const testimonialByOccasion = [
  {
    occasion: 'Baby Shower',
    quote: 'The coloring pages were such a hit at my daughter\'s baby shower! Everyone loved coloring the ultrasound image.',
    author: 'Sarah M., New Grandmother'
  },
  {
    occasion: 'Family Reunion',
    quote: 'We turned our old family photos into coloring pages. The kids and grandparents had so much fun together!',
    author: 'Michael K., Father of 3'
  },
  {
    occasion: 'Birthday Party',
    quote: 'Best party activity ever! The birthday girl loved seeing her photo become a coloring page.',
    author: 'Jennifer L., Mother'
  }
]

export function OccasionsSection() {
  return (
    <section className="py-20 bg-gradient-to-br from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center space-x-2 bg-primary-50 text-primary-700 px-4 py-2 rounded-full text-sm font-medium mb-6">
            <Calendar className="w-4 h-4" />
            <span>Perfect for Every Occasion</span>
          </div>
          
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-gray-900 mb-4">
            Create Memories for Life's Special Moments
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Whether it's a family celebration, holiday gift, or just quality time together, 
            Coloraiy helps you create meaningful experiences through art.
          </p>
        </motion.div>

        {/* Occasions Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {occasions.map((occasion, index) => (
            <motion.div
              key={occasion.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group cursor-pointer"
            >
              <div className={`${occasion.bgColor} p-8 rounded-2xl border border-gray-100 hover:shadow-xl transition-all duration-300 group-hover:-translate-y-1 h-full relative overflow-hidden`}>
                {/* Background decoration */}
                <div className={`absolute top-0 right-0 w-20 h-20 bg-gradient-to-br ${occasion.color} opacity-10 rounded-full transform translate-x-6 -translate-y-6`}></div>
                
                <div className={`inline-flex items-center justify-center w-14 h-14 rounded-xl bg-gradient-to-br ${occasion.color} text-white mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <occasion.icon className="w-7 h-7" />
                </div>
                
                <h3 className={`text-xl font-semibold ${occasion.textColor} mb-4`}>
                  {occasion.title}
                </h3>
                
                <p className="text-gray-600 leading-relaxed">
                  {occasion.description}
                </p>

                {/* Hover arrow */}
                <div className={`mt-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300`}>
                  <div className={`inline-flex items-center ${occasion.textColor} font-medium text-sm`}>
                    Learn more <span className="ml-1">→</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Customer Stories */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <h3 className="text-2xl font-serif font-bold text-gray-900 mb-12">
            Real Stories from Real Families
          </h3>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonialByOccasion.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white p-6 rounded-xl border border-gray-100 shadow-lg"
              >
                <div className="text-primary-600 text-lg mb-4">"{testimonial.quote}"</div>
                <div className="text-sm text-gray-600 font-medium">
                  — {testimonial.author}
                </div>
                <div className="text-xs text-primary-500 mt-1 font-medium">
                  {testimonial.occasion}
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
            className="mt-12"
          >
            <Link
              href="/new"
              className="inline-flex items-center space-x-2 bg-gradient-to-r from-primary-600 to-primary-700 hover:from-primary-700 hover:to-primary-800 text-white font-semibold py-4 px-8 rounded-lg transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
            >
              <Gift className="w-5 h-5" />
              <span>Start Creating Now</span>
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}