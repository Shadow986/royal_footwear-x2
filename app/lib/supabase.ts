import { createClientComponentClient, createServerComponentClient } from '@supabase/auth-helpers-nextjs'
import { cookies } from 'next/headers'

export const createClient = () => {
  return createClientComponentClient()
}

export const createServerClient = () => {
  return createServerComponentClient({ cookies })
}

// Database types
export type Database = {
  public: {
    Tables: {
      products: {
        Row: {
          id: string
          name: string
          description: string
          price: number
          image_url: string
          category: 'shoes' | 'clothing'
          subcategory: string | null
          sizes: string[]
          colors: string[]
          stock: number
          featured: boolean
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          name: string
          description: string
          price: number
          image_url: string
          category: 'shoes' | 'clothing'
          subcategory?: string | null
          sizes: string[]
          colors: string[]
          stock: number
          featured?: boolean
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          name?: string
          description?: string
          price?: number
          image_url?: string
          category?: 'shoes' | 'clothing'
          subcategory?: string | null
          sizes?: string[]
          colors?: string[]
          stock?: number
          featured?: boolean
          updated_at?: string
        }
      }
      cart_items: {
        Row: {
          id: string
          product_id: string
          quantity: number
          size: string
          color: string
          user_id: string | null
          session_id: string | null
          created_at: string
        }
        Insert: {
          id?: string
          product_id: string
          quantity: number
          size: string
          color: string
          user_id?: string | null
          session_id?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          product_id?: string
          quantity?: number
          size?: string
          color?: string
          user_id?: string | null
          session_id?: string | null
        }
      }
      orders: {
        Row: {
          id: string
          user_id: string
          total_amount: number
          status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled'
          shipping_address: any
          billing_address: any
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          user_id: string
          total_amount: number
          status?: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled'
          shipping_address: any
          billing_address: any
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          total_amount?: number
          status?: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled'
          shipping_address?: any
          billing_address?: any
          updated_at?: string
        }
      }
    }
  }
}
