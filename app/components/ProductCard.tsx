'use client'

import Link from 'next/link'
import { Star, Heart, ShoppingCart, Eye } from 'lucide-react'
import { Product } from '@/app/types'
import { useCart } from '@/app/lib/cart-context'

interface ProductCardProps {
  product: Product
  viewMode?: 'grid' | 'list'
}

export default function ProductCard({ product, viewMode = 'grid' }: ProductCardProps) {
  const { addItem } = useCart()

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault()
    addItem(product, product.sizes[0], product.colors[0])
  }

  if (viewMode === 'list') {
    return (
      <div className="card flex flex-col md:flex-row overflow-hidden group hover:scale-[1.02] transition-all duration-300">
        <div className="md:w-64 h-48 md:h-auto relative overflow-hidden">
          <img
            src={product.image_url}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
          />
          <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
            <button className="p-2 bg-white/90 dark:bg-gray-800/90 rounded-full hover:bg-white dark:hover:bg-gray-800 transition-colors">
              <Heart className="h-4 w-4 text-gray-600 dark:text-gray-400" />
            </button>
          </div>
        </div>
        
        <div className="flex-1 p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center mb-2">
              <div className="flex text-yellow-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <span className="text-sm text-gray-500 dark:text-gray-400 ml-2">(4.9)</span>
              <span className="ml-auto text-sm text-gray-500 dark:text-gray-400 capitalize">
                {product.category}
              </span>
            </div>
            
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
              <Link href={`/products/${product.id}`}>
                {product.name}
              </Link>
            </h3>
            
            <p className="text-gray-600 dark:text-gray-400 mb-4">
              {product.description}
            </p>

            <div className="flex flex-wrap gap-2 mb-4">
              <div className="text-sm text-gray-500 dark:text-gray-400">
                <span className="font-medium">Sizes:</span> {product.sizes.slice(0, 3).join(', ')}
                {product.sizes.length > 3 && '...'}
              </div>
            </div>
          </div>
          
          <div className="flex items-center justify-between">
            <span className="text-2xl font-bold gradient-text">
              ${product.price}
            </span>
            <div className="flex items-center space-x-2">
              <Link
                href={`/products/${product.id}`}
                className="p-2 bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 text-gray-600 dark:text-gray-400 rounded-lg transition-colors"
              >
                <Eye className="h-4 w-4" />
              </Link>
              <button
                onClick={handleAddToCart}
                className="p-2 bg-gradient-to-r from-primary-600 to-primary-700 hover:from-primary-700 hover:to-primary-800 text-white rounded-lg transition-all duration-300 hover:scale-105"
              >
                <ShoppingCart className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="card group hover:scale-105 transition-all duration-300">
      <div className="relative overflow-hidden rounded-t-xl">
        <img
          src={product.image_url}
          alt={product.name}
          className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
        />
        <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
          <button className="p-2 bg-white/90 dark:bg-gray-800/90 rounded-full hover:bg-white dark:hover:bg-gray-800 transition-colors">
            <Heart className="h-4 w-4 text-gray-600 dark:text-gray-400" />
          </button>
        </div>
        <div className="absolute top-4 left-4">
          <span className="px-2 py-1 bg-primary-600 text-white text-xs font-medium rounded-full capitalize">
            {product.category}
          </span>
        </div>
      </div>
      
      <div className="p-6">
        <div className="flex items-center mb-2">
          <div className="flex text-yellow-400">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="h-4 w-4 fill-current" />
            ))}
          </div>
          <span className="text-sm text-gray-500 dark:text-gray-400 ml-2">(4.9)</span>
        </div>
        
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
          <Link href={`/products/${product.id}`}>
            {product.name}
          </Link>
        </h3>
        
        <p className="text-gray-600 dark:text-gray-400 text-sm mb-4 line-clamp-2">
          {product.description}
        </p>
        
        <div className="flex items-center justify-between">
          <span className="text-2xl font-bold gradient-text">
            ${product.price}
          </span>
          <div className="flex items-center space-x-2">
            <Link
              href={`/products/${product.id}`}
              className="p-2 bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 text-gray-600 dark:text-gray-400 rounded-lg transition-colors"
            >
              <Eye className="h-4 w-4" />
            </Link>
            <button
              onClick={handleAddToCart}
              className="p-2 bg-gradient-to-r from-primary-600 to-primary-700 hover:from-primary-700 hover:to-primary-800 text-white rounded-lg transition-all duration-300 hover:scale-105"
            >
              <ShoppingCart className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
