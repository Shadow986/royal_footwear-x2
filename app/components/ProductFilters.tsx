'use client'

import { useState } from 'react'
import { ChevronDown, ChevronUp } from 'lucide-react'

interface ProductFiltersProps {
  onFilterChange: (filters: any) => void
}

export default function ProductFilters({ onFilterChange }: ProductFiltersProps) {
  const [expandedSections, setExpandedSections] = useState({
    category: true,
    price: true,
    size: true,
    color: true,
    brand: false,
  })

  const [filters, setFilters] = useState({
    categories: [] as string[],
    priceRange: [0, 500],
    sizes: [] as string[],
    colors: [] as string[],
    brands: [] as string[],
  })

  const toggleSection = (section: keyof typeof expandedSections) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }))
  }

  const handleFilterChange = (type: string, value: any) => {
    const newFilters = { ...filters, [type]: value }
    setFilters(newFilters)
    onFilterChange(newFilters)
  }

  const categories = [
    { id: 'shoes', name: 'Shoes', count: 45 },
    { id: 'clothing', name: 'Clothing', count: 32 },
  ]

  const sizes = {
    shoes: ['6', '7', '8', '9', '10', '11', '12'],
    clothing: ['XS', 'S', 'M', 'L', 'XL', 'XXL']
  }

  const colors = [
    { name: 'Black', hex: '#000000' },
    { name: 'White', hex: '#FFFFFF' },
    { name: 'Brown', hex: '#8B4513' },
    { name: 'Navy', hex: '#000080' },
    { name: 'Gray', hex: '#808080' },
    { name: 'Red', hex: '#FF0000' },
    { name: 'Blue', hex: '#0000FF' },
  ]

  const brands = [
    { id: 'royal', name: 'Royal Collection', count: 25 },
    { id: 'premium', name: 'Premium Line', count: 18 },
    { id: 'classic', name: 'Classic Series', count: 15 },
  ]

  return (
    <div className="card p-6 sticky top-24">
      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-6">Filters</h3>

      {/* Category Filter */}
      <div className="mb-6">
        <button
          onClick={() => toggleSection('category')}
          className="flex items-center justify-between w-full text-left font-medium text-gray-900 dark:text-white mb-3"
        >
          Category
          {expandedSections.category ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
        </button>
        {expandedSections.category && (
          <div className="space-y-2">
            {categories.map((category) => (
              <label key={category.id} className="flex items-center">
                <input
                  type="checkbox"
                  className="rounded border-gray-300 text-primary-600 focus:ring-primary-500"
                  onChange={(e) => {
                    const newCategories = e.target.checked
                      ? [...filters.categories, category.id]
                      : filters.categories.filter(c => c !== category.id)
                    handleFilterChange('categories', newCategories)
                  }}
                />
                <span className="ml-2 text-sm text-gray-600 dark:text-gray-400">
                  {category.name} ({category.count})
                </span>
              </label>
            ))}
          </div>
        )}
      </div>

      {/* Price Filter */}
      <div className="mb-6">
        <button
          onClick={() => toggleSection('price')}
          className="flex items-center justify-between w-full text-left font-medium text-gray-900 dark:text-white mb-3"
        >
          Price Range
          {expandedSections.price ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
        </button>
        {expandedSections.price && (
          <div className="space-y-3">
            <div className="flex items-center space-x-2">
              <input
                type="number"
                placeholder="Min"
                className="w-20 px-2 py-1 border border-gray-300 dark:border-gray-600 rounded text-sm bg-white dark:bg-gray-800"
                value={filters.priceRange[0]}
                onChange={(e) => handleFilterChange('priceRange', [parseInt(e.target.value) || 0, filters.priceRange[1]])}
              />
              <span className="text-gray-500">-</span>
              <input
                type="number"
                placeholder="Max"
                className="w-20 px-2 py-1 border border-gray-300 dark:border-gray-600 rounded text-sm bg-white dark:bg-gray-800"
                value={filters.priceRange[1]}
                onChange={(e) => handleFilterChange('priceRange', [filters.priceRange[0], parseInt(e.target.value) || 500])}
              />
            </div>
            <div className="space-y-2">
              {[
                { label: 'Under $50', range: [0, 50] },
                { label: '$50 - $100', range: [50, 100] },
                { label: '$100 - $200', range: [100, 200] },
                { label: '$200+', range: [200, 500] },
              ].map((option) => (
                <label key={option.label} className="flex items-center">
                  <input
                    type="radio"
                    name="priceRange"
                    className="text-primary-600 focus:ring-primary-500"
                    onChange={() => handleFilterChange('priceRange', option.range)}
                  />
                  <span className="ml-2 text-sm text-gray-600 dark:text-gray-400">
                    {option.label}
                  </span>
                </label>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Size Filter */}
      <div className="mb-6">
        <button
          onClick={() => toggleSection('size')}
          className="flex items-center justify-between w-full text-left font-medium text-gray-900 dark:text-white mb-3"
        >
          Size
          {expandedSections.size ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
        </button>
        {expandedSections.size && (
          <div className="space-y-3">
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">Shoes</p>
              <div className="grid grid-cols-4 gap-2">
                {sizes.shoes.map((size) => (
                  <button
                    key={size}
                    className={`p-2 text-sm border rounded ${
                      filters.sizes.includes(size)
                        ? 'border-primary-600 bg-primary-50 dark:bg-primary-900 text-primary-600 dark:text-primary-400'
                        : 'border-gray-300 dark:border-gray-600 hover:border-primary-600'
                    }`}
                    onClick={() => {
                      const newSizes = filters.sizes.includes(size)
                        ? filters.sizes.filter(s => s !== size)
                        : [...filters.sizes, size]
                      handleFilterChange('sizes', newSizes)
                    }}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">Clothing</p>
              <div className="grid grid-cols-3 gap-2">
                {sizes.clothing.map((size) => (
                  <button
                    key={size}
                    className={`p-2 text-sm border rounded ${
                      filters.sizes.includes(size)
                        ? 'border-primary-600 bg-primary-50 dark:bg-primary-900 text-primary-600 dark:text-primary-400'
                        : 'border-gray-300 dark:border-gray-600 hover:border-primary-600'
                    }`}
                    onClick={() => {
                      const newSizes = filters.sizes.includes(size)
                        ? filters.sizes.filter(s => s !== size)
                        : [...filters.sizes, size]
                      handleFilterChange('sizes', newSizes)
                    }}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Color Filter */}
      <div className="mb-6">
        <button
          onClick={() => toggleSection('color')}
          className="flex items-center justify-between w-full text-left font-medium text-gray-900 dark:text-white mb-3"
        >
          Color
          {expandedSections.color ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
        </button>
        {expandedSections.color && (
          <div className="grid grid-cols-4 gap-2">
            {colors.map((color) => (
              <button
                key={color.name}
                className={`p-2 rounded-lg border-2 transition-all ${
                  filters.colors.includes(color.name)
                    ? 'border-primary-600 scale-110'
                    : 'border-gray-300 dark:border-gray-600 hover:border-primary-600'
                }`}
                onClick={() => {
                  const newColors = filters.colors.includes(color.name)
                    ? filters.colors.filter(c => c !== color.name)
                    : [...filters.colors, color.name]
                  handleFilterChange('colors', newColors)
                }}
                title={color.name}
              >
                <div
                  className="w-6 h-6 rounded-full mx-auto"
                  style={{ backgroundColor: color.hex }}
                ></div>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Brand Filter */}
      <div className="mb-6">
        <button
          onClick={() => toggleSection('brand')}
          className="flex items-center justify-between w-full text-left font-medium text-gray-900 dark:text-white mb-3"
        >
          Brand
          {expandedSections.brand ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
        </button>
        {expandedSections.brand && (
          <div className="space-y-2">
            {brands.map((brand) => (
              <label key={brand.id} className="flex items-center">
                <input
                  type="checkbox"
                  className="rounded border-gray-300 text-primary-600 focus:ring-primary-500"
                  onChange={(e) => {
                    const newBrands = e.target.checked
                      ? [...filters.brands, brand.id]
                      : filters.brands.filter(b => b !== brand.id)
                    handleFilterChange('brands', newBrands)
                  }}
                />
                <span className="ml-2 text-sm text-gray-600 dark:text-gray-400">
                  {brand.name} ({brand.count})
                </span>
              </label>
            ))}
          </div>
        )}
      </div>

      {/* Clear Filters */}
      <button
        onClick={() => {
          const clearedFilters = {
            categories: [],
            priceRange: [0, 500],
            sizes: [],
            colors: [],
            brands: [],
          }
          setFilters(clearedFilters)
          onFilterChange(clearedFilters)
        }}
        className="w-full py-2 px-4 text-sm text-primary-600 dark:text-primary-400 border border-primary-600 dark:border-primary-400 rounded-lg hover:bg-primary-50 dark:hover:bg-primary-900 transition-colors"
      >
        Clear All Filters
      </button>
    </div>
  )
}
