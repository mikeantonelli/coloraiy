export interface User {
  id: string
  email: string
  name?: string
  credits: number
  created_at: string
  updated_at: string
}

export interface ColoraiyImage {
  id: string
  user_id: string
  original_url: string
  stencil_url?: string
  status: 'pending' | 'processing' | 'completed' | 'failed'
  title?: string
  description?: string
  is_public: boolean
  regenerations_used: number
  max_regenerations: number
  created_at: string
  updated_at: string
}

export interface CreditPackage {
  id: string
  credits: number
  price: number
  original_price: number
  discount_percentage: number
  stripe_price_id: string
}

export interface Transaction {
  id: string
  user_id: string
  type: 'purchase' | 'usage'
  credits: number
  amount?: number
  stripe_payment_intent_id?: string
  coloraiy_image_id?: string
  created_at: string
}

export interface Gallery {
  id: string
  user_id: string
  coloraiy_image_id: string
  colored_image_url: string
  title: string
  description?: string
  tags: string[]
  likes_count: number
  created_at: string
  updated_at: string
  user: {
    name?: string
  }
  coloraiy_image: {
    stencil_url: string
  }
}

export interface Like {
  id: string
  user_id: string
  gallery_id: string
  created_at: string
}

export interface ProcessImageRequest {
  imageUrl: string
  userId: string
  style?: 'simple' | 'detailed' | 'artistic'
  complexity?: 'low' | 'medium' | 'high'
}

export interface ProcessImageResponse {
  success: boolean
  stencilUrl?: string
  imageId?: string
  error?: string
  creditsUsed: number
  remainingCredits: number
}

export type ImageProcessingStatus = 'pending' | 'processing' | 'completed' | 'failed'

export interface PrintOrder {
  id: string
  user_id: string
  coloraiy_image_id: string
  print_size: 'A4' | 'A3' | '8x10' | '11x14' | '16x20'
  quantity: number
  shipping_address: {
    name: string
    line1: string
    line2?: string
    city: string
    state: string
    postal_code: string
    country: string
  }
  status: 'pending' | 'processing' | 'shipped' | 'delivered'
  tracking_number?: string
  total_amount: number
  created_at: string
  updated_at: string
}

export interface HolidayTheme {
  id: string
  name: string
  description: string
  icon: string
  colors: {
    primary: string
    secondary: string
    accent: string
  }
  active: boolean
  start_date?: string
  end_date?: string
}