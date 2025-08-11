'use client'

import { motion } from 'framer-motion'
import { Check, Star, Zap, Gift } from 'lucide-react'
import { CREDIT_PRICING, getCreditPricing, formatPrice } from '@/lib/utils'

const creditPackages = Object.entries(CREDIT_PRICING).map(([credits, pricing]) => {
  const creditCount = Number(credits) as keyof typeof CREDIT_PRICING
  const details = getCreditPricing(creditCount)
  
  return {
    credits: creditCount,
    price: pricing.price,
    originalPrice: details.originalPrice,
    discount: details.actualDiscount,
    pricePerCredit: details.pricePerCredit,
    popular: creditCount === 10,
    bestValue: creditCount === 50
  }
})

const features = [
  'High-quality stencil conversion',
  'Multiple format downloads (PDF, PNG, JPG)',
  'Print-ready resolution',
  'Up to 3 regenerations per image',
  'Instant processing',
  'Privacy-focused (no permanent storage)',
  'Commercial use allowed',
  '30-day money-back guarantee'
]

export function PricingSection() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center space-x-2 bg-secondary-50 text-secondary-700 px-4 py-2 rounded-full text-sm font-medium mb-6">
            <Star className="w-4 h-4" />
            <span>Simple, Fair Pricing</span>
          </div>
          
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-gray-900 mb-4">
            Choose Your Credit Package
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Pay only for what you use. No subscriptions, no hidden fees. 
            Each credit converts one photo into a beautiful coloring page.
          </p>
        </motion.div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {creditPackages.map((pkg, index) => (
            <motion.div
              key={pkg.credits}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className={`relative group ${
                pkg.popular ? 'scale-105' : ''
              }`}
            >
              <div className={`bg-white rounded-2xl border-2 p-8 text-center relative overflow-hidden transition-all duration-300 hover:shadow-xl group-hover:-translate-y-1 h-full ${
                pkg.popular 
                  ? 'border-primary-500 shadow-lg' 
                  : pkg.bestValue
                  ? 'border-secondary-500 shadow-lg'
                  : 'border-gray-200 hover:border-primary-200'
              }`}>
                
                {/* Popular/Best Value Badge */}
                {(pkg.popular || pkg.bestValue) && (
                  <div className={`absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 px-4 py-1 rounded-full text-xs font-bold text-white ${
                    pkg.popular ? 'bg-primary-500' : 'bg-secondary-500'
                  }`}>
                    {pkg.popular ? 'MOST POPULAR' : 'BEST VALUE'}
                  </div>
                )}

                {/* Background decoration */}
                <div className={`absolute top-0 right-0 w-20 h-20 opacity-5 rounded-full transform translate-x-6 -translate-y-6 ${
                  pkg.popular 
                    ? 'bg-primary-500' 
                    : pkg.bestValue
                    ? 'bg-secondary-500'
                    : 'bg-gray-500'
                }`}></div>

                {/* Icon */}
                <div className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl mb-6 ${
                  pkg.popular 
                    ? 'bg-primary-100 text-primary-600' 
                    : pkg.bestValue
                    ? 'bg-secondary-100 text-secondary-600'
                    : 'bg-gray-100 text-gray-600'
                }`}>
                  {pkg.bestValue ? <Gift className="w-8 h-8" /> : 
                   pkg.popular ? <Zap className="w-8 h-8" /> : 
                   <Star className="w-8 h-8" />}
                </div>

                {/* Credits */}
                <div className="mb-4">
                  <div className="text-4xl font-bold text-gray-900 mb-1">
                    {pkg.credits}
                  </div>
                  <div className="text-gray-600 text-sm font-medium">
                    {pkg.credits === 1 ? 'Credit' : 'Credits'}
                  </div>
                </div>

                {/* Pricing */}
                <div className="mb-6">
                  <div className="text-3xl font-bold text-gray-900 mb-1">
                    {formatPrice(pkg.price)}
                  </div>
                  {pkg.discount > 0 && (
                    <div className="text-sm text-gray-500">
                      <span className="line-through">{formatPrice(pkg.originalPrice)}</span>
                      <span className="text-green-600 font-semibold ml-2">
                        Save {pkg.discount}%
                      </span>
                    </div>
                  )}
                  <div className="text-xs text-gray-500 mt-1">
                    {formatPrice(pkg.pricePerCredit)} per credit
                  </div>
                </div>

                {/* CTA Button */}
                <button className={`w-full py-3 px-6 rounded-lg font-semibold transition-colors duration-200 ${
                  pkg.popular 
                    ? 'bg-primary-600 hover:bg-primary-700 text-white' 
                    : pkg.bestValue
                    ? 'bg-secondary-600 hover:bg-secondary-700 text-white'
                    : 'bg-gray-100 hover:bg-gray-200 text-gray-900'
                }`}>
                  Buy {pkg.credits} Credit{pkg.credits === 1 ? '' : 's'}
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Features List */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <h3 className="text-2xl font-semibold text-gray-900 mb-8">
            Every credit includes:
          </h3>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="flex items-center space-x-3 text-left"
              >
                <div className="flex-shrink-0 w-5 h-5 bg-green-100 rounded-full flex items-center justify-center">
                  <Check className="w-3 h-3 text-green-600" />
                </div>
                <span className="text-gray-700 text-sm">{feature}</span>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
            className="mt-12 p-6 bg-gray-50 rounded-xl max-w-4xl mx-auto"
          >
            <p className="text-gray-600 text-sm leading-relaxed">
              <strong>How it works:</strong> Each credit lets you upload one photo and get a professional-quality 
              coloring page. If you're not happy with the result, you can regenerate it up to 3 times at no extra cost. 
              Credits never expire, so you can use them whenever inspiration strikes!
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}