import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatPrice(price: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
  }).format(price)
}

export function formatDate(date: Date): string {
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(date)
}

export function calculateDiscount(originalPrice: number, discountedPrice: number): number {
  return Math.round(((originalPrice - discountedPrice) / originalPrice) * 100)
}

export const CREDIT_PRICING = {
  1: { price: 0.99, discount: 0 },
  5: { price: 4.49, discount: 10 },
  10: { price: 8.49, discount: 15 },
  50: { price: 39.99, discount: 20 }
} as const

export function getCreditPricing(credits: keyof typeof CREDIT_PRICING) {
  const pricing = CREDIT_PRICING[credits]
  const originalPrice = credits * 0.99
  const discount = calculateDiscount(originalPrice, pricing.price)
  
  return {
    ...pricing,
    originalPrice,
    actualDiscount: discount,
    pricePerCredit: pricing.price / credits
  }
}

export function validateImageFile(file: File): { valid: boolean; error?: string } {
  const maxSize = 10 * 1024 * 1024 // 10MB
  const allowedTypes = ['image/jpeg', 'image/png', 'image/webp']
  
  if (!allowedTypes.includes(file.type)) {
    return { valid: false, error: 'Please upload a JPEG, PNG, or WebP image' }
  }
  
  if (file.size > maxSize) {
    return { valid: false, error: 'Image must be less than 10MB' }
  }
  
  return { valid: true }
}

export function generateImageId(): string {
  return `img_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
}

export function getImageUrl(path: string): string {
  return `${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/${path}`
}