export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      users: {
        Row: {
          id: string
          email: string
          name: string | null
          credits: number
          created_at: string
          updated_at: string
        }
        Insert: {
          id: string
          email: string
          name?: string | null
          credits?: number
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          email?: string
          name?: string | null
          credits?: number
          created_at?: string
          updated_at?: string
        }
      }
      coloraiy_images: {
        Row: {
          id: string
          user_id: string
          original_url: string
          stencil_url: string | null
          status: 'pending' | 'processing' | 'completed' | 'failed'
          title: string | null
          description: string | null
          is_public: boolean
          regenerations_used: number
          max_regenerations: number
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          user_id: string
          original_url: string
          stencil_url?: string | null
          status?: 'pending' | 'processing' | 'completed' | 'failed'
          title?: string | null
          description?: string | null
          is_public?: boolean
          regenerations_used?: number
          max_regenerations?: number
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          original_url?: string
          stencil_url?: string | null
          status?: 'pending' | 'processing' | 'completed' | 'failed'
          title?: string | null
          description?: string | null
          is_public?: boolean
          regenerations_used?: number
          max_regenerations?: number
          created_at?: string
          updated_at?: string
        }
      }
      transactions: {
        Row: {
          id: string
          user_id: string
          type: 'purchase' | 'usage'
          credits: number
          amount: number | null
          stripe_payment_intent_id: string | null
          coloraiy_image_id: string | null
          created_at: string
        }
        Insert: {
          id?: string
          user_id: string
          type: 'purchase' | 'usage'
          credits: number
          amount?: number | null
          stripe_payment_intent_id?: string | null
          coloraiy_image_id?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          type?: 'purchase' | 'usage'
          credits?: number
          amount?: number | null
          stripe_payment_intent_id?: string | null
          coloraiy_image_id?: string | null
          created_at?: string
        }
      }
      gallery: {
        Row: {
          id: string
          user_id: string
          coloraiy_image_id: string
          colored_image_url: string
          title: string
          description: string | null
          tags: string[]
          likes_count: number
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          user_id: string
          coloraiy_image_id: string
          colored_image_url: string
          title: string
          description?: string | null
          tags?: string[]
          likes_count?: number
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          coloraiy_image_id?: string
          colored_image_url?: string
          title?: string
          description?: string | null
          tags?: string[]
          likes_count?: number
          created_at?: string
          updated_at?: string
        }
      }
      likes: {
        Row: {
          id: string
          user_id: string
          gallery_id: string
          created_at: string
        }
        Insert: {
          id?: string
          user_id: string
          gallery_id: string
          created_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          gallery_id?: string
          created_at?: string
        }
      }
      print_orders: {
        Row: {
          id: string
          user_id: string
          coloraiy_image_id: string
          print_size: 'A4' | 'A3' | '8x10' | '11x14' | '16x20'
          quantity: number
          shipping_address: Json
          status: 'pending' | 'processing' | 'shipped' | 'delivered'
          tracking_number: string | null
          total_amount: number
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          user_id: string
          coloraiy_image_id: string
          print_size: 'A4' | 'A3' | '8x10' | '11x14' | '16x20'
          quantity: number
          shipping_address: Json
          status?: 'pending' | 'processing' | 'shipped' | 'delivered'
          tracking_number?: string | null
          total_amount: number
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          coloraiy_image_id?: string
          print_size?: 'A4' | 'A3' | '8x10' | '11x14' | '16x20'
          quantity?: number
          shipping_address?: Json
          status?: 'pending' | 'processing' | 'shipped' | 'delivered'
          tracking_number?: string | null
          total_amount?: number
          created_at?: string
          updated_at?: string
        }
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      [_ in never]: never
    }
  }
}