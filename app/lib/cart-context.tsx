'use client'

import { createContext, useContext, useEffect, useState } from 'react'
import { CartItem, Product } from '@/app/types'
import { createClient } from './supabase'
import toast from 'react-hot-toast'

interface CartContextType {
  items: CartItem[]
  addItem: (product: Product, size: string, color: string, quantity?: number) => void
  removeItem: (itemId: string) => void
  updateQuantity: (itemId: string, quantity: number) => void
  clearCart: () => void
  totalItems: number
  totalPrice: number
  isLoading: boolean
}

const CartContext = createContext<CartContextType | undefined>(undefined)

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const supabase = createClient()

  useEffect(() => {
    loadCart()
  }, [])

  const loadCart = async () => {
    try {
      const { data: { user } } = await supabase.auth.getUser()
      
      if (user) {
        const { data, error } = await supabase
          .from('cart_items')
          .select(`
            *,
            products (*)
          `)
          .eq('user_id', user.id)

        if (error) throw error
        setItems(data || [])
      } else {
        // Load from localStorage for guest users
        const savedCart = localStorage.getItem('cart')
        if (savedCart) {
          setItems(JSON.parse(savedCart))
        }
      }
    } catch (error) {
      console.error('Error loading cart:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const saveCart = async (newItems: CartItem[]) => {
    try {
      const { data: { user } } = await supabase.auth.getUser()
      
      if (user) {
        // Save to database for authenticated users
        // This would require more complex logic to sync with database
        // For now, we'll use localStorage
        localStorage.setItem('cart', JSON.stringify(newItems))
      } else {
        // Save to localStorage for guest users
        localStorage.setItem('cart', JSON.stringify(newItems))
      }
    } catch (error) {
      console.error('Error saving cart:', error)
    }
  }

  const addItem = (product: Product, size: string, color: string, quantity = 1) => {
    setItems(prevItems => {
      const existingItem = prevItems.find(
        item => item.product_id === product.id && item.size === size && item.color === color
      )

      let newItems: CartItem[]
      
      if (existingItem) {
        newItems = prevItems.map(item =>
          item.id === existingItem.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        )
      } else {
        const newItem: CartItem = {
          id: Date.now().toString(),
          product_id: product.id,
          product,
          quantity,
          size,
          color,
        }
        newItems = [...prevItems, newItem]
      }

      saveCart(newItems)
      toast.success('Added to cart!')
      return newItems
    })
  }

  const removeItem = (itemId: string) => {
    setItems(prevItems => {
      const newItems = prevItems.filter(item => item.id !== itemId)
      saveCart(newItems)
      toast.success('Removed from cart')
      return newItems
    })
  }

  const updateQuantity = (itemId: string, quantity: number) => {
    if (quantity <= 0) {
      removeItem(itemId)
      return
    }

    setItems(prevItems => {
      const newItems = prevItems.map(item =>
        item.id === itemId ? { ...item, quantity } : item
      )
      saveCart(newItems)
      return newItems
    })
  }

  const clearCart = () => {
    setItems([])
    localStorage.removeItem('cart')
    toast.success('Cart cleared')
  }

  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0)
  const totalPrice = items.reduce((sum, item) => sum + (item.product.price * item.quantity), 0)

  return (
    <CartContext.Provider value={{
      items,
      addItem,
      removeItem,
      updateQuantity,
      clearCart,
      totalItems,
      totalPrice,
      isLoading
    }}>
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  const context = useContext(CartContext)
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider')
  }
  return context
}
