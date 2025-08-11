import type { Metadata } from 'next'
import './globals.css'
import { Navigation } from '@/components/layout/Navigation'
import { Footer } from '@/components/layout/Footer'

export const metadata: Metadata = {
  title: {
    default: 'Coloraiy - Turn Photos into Beautiful Coloring Pages',
    template: '%s | Coloraiy'
  },
  description: 'Transform your favorite photos into stunning coloring pages perfect for family time, gifts, and creative moments. Professional quality stencil conversion powered by AI.',
  keywords: ['coloring pages', 'photo to coloring page', 'stencil', 'family activities', 'gifts', 'AI art'],
  authors: [{ name: 'Coloraiy Team' }],
  creator: 'Coloraiy',
  publisher: 'Coloraiy',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL('https://coloraiy.com'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'Coloraiy - Turn Photos into Beautiful Coloring Pages',
    description: 'Transform your favorite photos into stunning coloring pages perfect for family time, gifts, and creative moments.',
    url: 'https://coloraiy.com',
    siteName: 'Coloraiy',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Coloraiy - Photo to Coloring Page Transformation',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Coloraiy - Turn Photos into Beautiful Coloring Pages',
    description: 'Transform your favorite photos into stunning coloring pages perfect for family time, gifts, and creative moments.',
    images: ['/og-image.png'],
    creator: '@coloraiy',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: '/favicon.ico',
    shortcut: '/favicon-16x16.png',
    apple: '/apple-touch-icon.png',
  },
  manifest: '/site.webmanifest',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="antialiased min-h-screen flex flex-col">
        <Navigation />
        <main className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  )
}