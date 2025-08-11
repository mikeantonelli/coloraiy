import Link from 'next/link'
import { Palette, Heart, Star, Gift } from 'lucide-react'

const footerLinks = {
  product: [
    { name: 'How it Works', href: '/how-it-works' },
    { name: 'Pricing', href: '/pricing' },
    { name: 'Gallery', href: '/gallery' },
    { name: 'Print Services', href: '/printing' },
  ],
  occasions: [
    { name: 'Baby Showers', href: '/occasions/baby-showers' },
    { name: 'Birthday Parties', href: '/occasions/birthdays' },
    { name: 'Family Gatherings', href: '/occasions/family' },
    { name: 'Holiday Gifts', href: '/occasions/holidays' },
  ],
  support: [
    { name: 'Help Center', href: '/help' },
    { name: 'Contact Us', href: '/contact' },
    { name: 'Privacy Policy', href: '/privacy' },
    { name: 'Terms of Service', href: '/terms' },
  ],
  vendors: [
    { name: 'Supabase', href: 'https://supabase.com', external: true },
    { name: 'Vercel', href: 'https://vercel.com', external: true },
    { name: 'Anthropic', href: 'https://anthropic.com', external: true },
    { name: 'Stripe', href: 'https://stripe.com', external: true },
  ]
}

const holidayThemes = [
  { name: 'Christmas', icon: Star, color: 'text-red-500' },
  { name: 'Halloween', icon: Heart, color: 'text-orange-500' },
  { name: 'Easter', icon: Gift, color: 'text-pink-500' },
  { name: 'Valentine\'s', icon: Heart, color: 'text-red-500' },
]

export function Footer() {
  return (
    <footer className="bg-gray-50 border-t border-gray-200">
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        {/* Holiday Themes Banner */}
        <div className="mb-12 p-6 bg-gradient-to-r from-primary-50 to-secondary-50 rounded-lg">
          <div className="text-center">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              Perfect for Every Occasion
            </h3>
            <div className="flex justify-center items-center space-x-8 flex-wrap gap-4">
              {holidayThemes.map((theme) => (
                <div key={theme.name} className="flex items-center space-x-2">
                  <theme.icon className={`w-5 h-5 ${theme.color}`} />
                  <span className="text-gray-700 font-medium">{theme.name}</span>
                </div>
              ))}
            </div>
            <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
              Turn precious family moments into memorable coloring pages. Perfect for grandparents, 
              new mothers, and creating lasting keepsakes for special occasions.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-8 h-8 bg-gradient-to-br from-primary-500 to-secondary-500 rounded-lg flex items-center justify-center">
                <Palette className="w-5 h-5 text-white" />
              </div>
              <span className="font-serif font-bold text-xl text-gray-900">Coloraiy</span>
            </div>
            <p className="text-gray-600 text-sm leading-relaxed">
              Transform your favorite photos into beautiful coloring pages. 
              Create lasting memories and bring families together through art.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-gray-900 tracking-wider uppercase mb-4">
              Product
            </h3>
            <ul className="space-y-3">
              {footerLinks.product.map((item) => (
                <li key={item.name}>
                  <Link 
                    href={item.href}
                    className="text-gray-600 hover:text-primary-600 text-sm transition-colors"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-gray-900 tracking-wider uppercase mb-4">
              Occasions
            </h3>
            <ul className="space-y-3">
              {footerLinks.occasions.map((item) => (
                <li key={item.name}>
                  <Link 
                    href={item.href}
                    className="text-gray-600 hover:text-primary-600 text-sm transition-colors"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-gray-900 tracking-wider uppercase mb-4">
              Support
            </h3>
            <ul className="space-y-3">
              {footerLinks.support.map((item) => (
                <li key={item.name}>
                  <Link 
                    href={item.href}
                    className="text-gray-600 hover:text-primary-600 text-sm transition-colors"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-200 pt-8">
          <div className="flex flex-col lg:flex-row justify-between items-center space-y-4 lg:space-y-0">
            <div className="text-sm text-gray-600">
              <p>&copy; {new Date().getFullYear()} Coloraiy. All rights reserved.</p>
              <p className="mt-1">
                Your content remains yours. We don't store your original photos on our servers.
              </p>
            </div>
            
            <div>
              <h4 className="text-xs font-semibold text-gray-900 tracking-wider uppercase mb-2">
                Powered by
              </h4>
              <div className="flex space-x-4">
                {footerLinks.vendors.map((vendor) => (
                  <a
                    key={vendor.name}
                    href={vendor.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-500 hover:text-gray-700 text-xs transition-colors"
                  >
                    {vendor.name}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}