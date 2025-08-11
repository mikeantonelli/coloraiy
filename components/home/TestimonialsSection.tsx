'use client'

import { motion } from 'framer-motion'
import { Star, Quote } from 'lucide-react'

const testimonials = [
  {
    quote: "Coloraiy turned our family photos into the most amazing coloring pages! My 85-year-old mother spent hours coloring our old family pictures. It brought back so many memories and gave us quality time together.",
    author: "Margaret Thompson",
    title: "Grandmother of 5",
    rating: 5,
    image: "/testimonials/margaret.jpg"
  },
  {
    quote: "As a new mom, I love how Coloraiy helps me create special keepsakes. I turned our newborn photos into coloring pages for the baby shower - everyone was amazed! It's such a unique and personal touch.",
    author: "Sarah Chen", 
    title: "New Mother",
    rating: 5,
    image: "/testimonials/sarah.jpg"
  },
  {
    quote: "We used Coloraiy for my daughter's 6th birthday party. All the kids got to color personalized pages with the birthday girl's photo. It was the highlight of the party and gave everyone something special to take home.",
    author: "David Rodriguez",
    title: "Father of 2",
    rating: 5,
    image: "/testimonials/david.jpg"
  },
  {
    quote: "The quality is incredible! I run a daycare and Coloraiy has become my go-to for creating custom activities. The children love seeing familiar faces turned into art they can color. It's educational and fun.",
    author: "Lisa Parker",
    title: "Daycare Owner",
    rating: 5,
    image: "/testimonials/lisa.jpg"
  },
  {
    quote: "Perfect for our family reunion! We took old black and white family photos and turned them into coloring pages. Three generations sat together, coloring and sharing stories. Priceless memories were made.",
    author: "Robert Williams",
    title: "Family Reunion Organizer",
    rating: 5,
    image: "/testimonials/robert.jpg"
  },
  {
    quote: "I ordered printed copies of our vacation photos turned into coloring pages. They arrived beautifully packaged and the print quality was exceptional. My kids love having their travel memories as coloring books.",
    author: "Amanda Foster",
    title: "Traveling Mom",
    rating: 5,
    image: "/testimonials/amanda.jpg"
  }
]

const stats = [
  { label: "Happy Families", value: "50,000+" },
  { label: "Photos Transformed", value: "250,000+" },
  { label: "5-Star Reviews", value: "98%" },
  { label: "Countries Served", value: "25+" }
]

export function TestimonialsSection() {
  return (
    <section className="py-20 bg-gradient-to-br from-primary-50 via-white to-secondary-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center space-x-2 bg-accent-50 text-accent-700 px-4 py-2 rounded-full text-sm font-medium mb-6">
            <Star className="w-4 h-4" />
            <span>Loved by Families Everywhere</span>
          </div>
          
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-gray-900 mb-4">
            Stories from Our Community
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Join thousands of families who have created lasting memories with Coloraiy. 
            From baby showers to family reunions, see how we're bringing people together.
          </p>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.5 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="text-center p-6 bg-white rounded-xl shadow-sm border border-gray-100"
            >
              <div className="text-2xl sm:text-3xl font-bold text-primary-600 mb-2">
                {stat.value}
              </div>
              <div className="text-gray-600 text-sm font-medium">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100 relative hover:shadow-xl transition-shadow duration-300"
            >
              {/* Quote Icon */}
              <div className="absolute top-6 right-6 w-8 h-8 bg-primary-50 rounded-full flex items-center justify-center">
                <Quote className="w-4 h-4 text-primary-600" />
              </div>

              {/* Stars */}
              <div className="flex space-x-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                ))}
              </div>

              {/* Quote */}
              <p className="text-gray-700 leading-relaxed mb-6 text-sm">
                "{testimonial.quote}"
              </p>

              {/* Author */}
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-gradient-to-br from-primary-200 to-secondary-200 rounded-full flex items-center justify-center">
                  <span className="text-primary-700 font-semibold text-lg">
                    {testimonial.author.split(' ').map(name => name[0]).join('')}
                  </span>
                </div>
                <div>
                  <div className="font-semibold text-gray-900 text-sm">
                    {testimonial.author}
                  </div>
                  <div className="text-gray-500 text-xs">
                    {testimonial.title}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center bg-gradient-to-r from-primary-600 to-secondary-600 rounded-2xl p-12 text-white relative overflow-hidden"
        >
          {/* Background decoration */}
          <div className="absolute top-0 left-0 w-40 h-40 bg-white/10 rounded-full transform -translate-x-20 -translate-y-20"></div>
          <div className="absolute bottom-0 right-0 w-32 h-32 bg-white/10 rounded-full transform translate-x-16 translate-y-16"></div>
          
          <div className="relative">
            <h3 className="text-2xl sm:text-3xl font-serif font-bold mb-4">
              Ready to Create Your Own Memories?
            </h3>
            <p className="text-xl mb-8 max-w-2xl mx-auto opacity-90">
              Join thousands of families who have discovered the joy of turning photos into art. 
              Start your Coloraiy journey today.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-white text-primary-600 font-semibold py-4 px-8 rounded-lg hover:bg-gray-50 transition-colors duration-200">
                Upload Your First Photo
              </button>
              <button className="border-2 border-white text-white font-semibold py-4 px-8 rounded-lg hover:bg-white hover:text-primary-600 transition-colors duration-200">
                View Sample Gallery
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}