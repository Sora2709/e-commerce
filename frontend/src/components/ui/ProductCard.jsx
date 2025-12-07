import React, { useMemo, useCallback, useState } from 'react'
import PropTypes from 'prop-types'
import { Link } from 'react-router-dom'
import { useCart } from '../../context/CartContext'
import toast from 'react-hot-toast'

const ProductCard = ({ product, onDelete, showDelete = false, isAdmin = false }) => {
  const { addToCart } = useCart()
  const [selectedColor, setSelectedColor] = useState(0)

  // ========== MEMOIZED VALUES ==========
  
  // Stock information
  const stockInfo = useMemo(() => {
    const isOutOfStock = product.stock === 0
    const isLowStock = product.stock > 0 && product.stock <= 5

    return {
      isOutOfStock,
      isLowStock,
      badgeColor: isOutOfStock 
        ? 'bg-red-100 text-red-800' 
        : isLowStock 
          ? 'bg-yellow-100 text-yellow-800' 
          : 'bg-green-100 text-green-800',
      badgeText: isOutOfStock 
        ? 'Out of Stock' 
        : isLowStock 
          ? `Low Stock (${product.stock})` 
          : 'In Stock'
    }
  }, [product.stock])

  // Product information from server virtuals
  const productInfo = useMemo(() => ({
    // Use virtual fields from server
    currentPrice: product.currentPrice || product.price,
    isDiscountActive: product.isDiscountActive || false,
    discountPercentage: product.discountPercentage || 0,
    // Use stock info
    isOutOfStock: stockInfo.isOutOfStock,
    isLowStock: stockInfo.isLowStock,
    badgeColor: stockInfo.badgeColor,
    badgeText: stockInfo.badgeText
  }), [product, stockInfo])

  // Extract values
  const { 
    currentPrice, 
    isDiscountActive, 
    discountPercentage,
    isOutOfStock,
    isLowStock,
    badgeColor,
    badgeText 
  } = productInfo

  // Format category name
  const formattedCategory = useMemo(() => {
    if (!product.category) return 'Uncategorized'
    return product.category.charAt(0).toUpperCase() + product.category.slice(1)
  }, [product.category])

  // Color options for the product
  const colorOptions = useMemo(() => {
    // Default colors if none specified
    const defaultColors = [
      { name: 'Blue', value: '#3B82F6', className: 'bg-blue-500' },
      { name: 'Green', value: '#10B981', className: 'bg-green-500' },
      { name: 'Red', value: '#EF4444', className: 'bg-red-500' },
      { name: 'Yellow', value: '#F59E0B', className: 'bg-yellow-500' }
    ]
    
    // Use product.colors if available, otherwise use defaults
    return product.colors?.map((color, index) => ({
      name: color.name || `Color ${index + 1}`,
      value: color.value || color,
      className: color.className || ''
    })) || defaultColors
  }, [product.colors])

  // ========== EVENT HANDLERS ==========
  
  const handleAddToCart = useCallback(async (e) => {
    e.preventDefault()
    e.stopPropagation()
    
    if (isOutOfStock) {
      toast.error('This product is out of stock')
      return
    }

    try {
      // Add selected color to product data
      const productWithColor = {
        ...product,
        selectedColor: colorOptions[selectedColor]
      }
      addToCart(productWithColor)
      toast.success('Added to cart successfully!')
    } catch (error) {
      toast.error('Failed to add product to cart')
    }
  }, [isOutOfStock, addToCart, product, colorOptions, selectedColor])

  const handleImageError = useCallback((e) => {
    e.target.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZjNmNGY2Ii8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtc2l6ZT0iMTQiIGZpbGw9IiM5Y2EwYTEiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGR5PSIuM2VtIj5Qcm9kdWN0IEltYWdlPC90ZXh0Pjwvc3ZnPg=='
  }, [])

  const handleDelete = useCallback((e) => {
    e.preventDefault()
    e.stopPropagation()
    
    if (window.confirm(`Are you sure you want to delete "${product.name}"? This action cannot be undone.`)) {
      onDelete(product._id)
    }
  }, [product._id, product.name, onDelete])

  // ========== RENDER ==========
  
  return (
    <div className="bg-white rounded-lg overflow-hidden flex flex-col h-full relative">
      {/* Admin Edit/Delete Overlay */}
      {isAdmin && (
        <div className="absolute top-3 right-3 z-10 flex gap-2">
          <Link
            to={`/admin/products/edit/${product._id}`}
            className="bg-blue-600 text-white p-2 rounded-full shadow-lg hover:bg-blue-700 transition-colors"
            title="Edit Product"
            aria-label={`Edit ${product.name}`}
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
            </svg>
          </Link>
          {showDelete && onDelete && (
            <button
              onClick={handleDelete}
              className="bg-red-600 text-white p-2 rounded-full shadow-lg hover:bg-red-700 transition-colors"
              title="Delete Product"
              aria-label={`Delete ${product.name}`}
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 011.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
              </svg>
            </button>
          )}
        </div>
      )}

      {/* Image Container */}
      <div className="relative overflow-hidden">
        <Link to={`/product/${product._id}`} className="block">
          <img
            src={product.images?.[0] || '/api/placeholder/400/300'}
            alt={product.name}
            className="w-full h-64 object-cover"
            onError={handleImageError}
            loading="lazy"
          />
        </Link>

        {/* Stock Badge */}
        {isOutOfStock && (
          <div className="absolute top-3 right-3">
            <span className="px-3 py-1.5 rounded-full text-xs font-semibold bg-red-100 text-red-800">
              Out of Stock
            </span>
          </div>
        )}
      </div>

      {/* Product Info */}
      <div className="p-6 flex flex-col flex-grow">
        {/* Product Name */}
        <Link to={`/product/${product._id}`} className="mb-1">
          <h3 className="text-2xl font-light text-gray-900 hover:text-blue-600 transition-colors">
            {product.name}
          </h3>
        </Link>

        {/* Price - Large and prominent */}
        <div className="mb-4">
          {isDiscountActive ? (
            <div className="flex items-baseline gap-3">
              <span className="text-3xl font-normal text-gray-900">
                ${currentPrice.toFixed(2)}
              </span>
              <span className="text-xl text-gray-400 line-through">
                ${product.price.toFixed(2)}
              </span>
              <span className="text-sm text-red-600">
                Save {discountPercentage}%
              </span>
            </div>
          ) : (
            <span className="text-3xl font-normal text-gray-900">
              ${product.price.toFixed(2)}
            </span>
          )}
        </div>

        {/* Description */}
        <p className="text-gray-600 text-base mb-6 line-clamp-3">
          {product.description || "A beautifully crafted product that combines style and functionality."}
        </p>

        {/* Colors Section */}
        <div className="mb-6">
          <h4 className="text-sm font-medium text-gray-900 mb-3">Colors</h4>
          <div className="flex gap-2">
            {colorOptions.map((color, index) => (
              <button
                key={index}
                onClick={() => setSelectedColor(index)}
                className={`w-8 h-8 rounded-full border-2 transition-all ${
                  selectedColor === index 
                    ? 'border-gray-900 scale-110' 
                    : 'border-gray-300 hover:border-gray-400'
                }`}
                style={{ backgroundColor: color.value }}
                title={color.name}
                aria-label={`Select ${color.name} color`}
              />
            ))}
          </div>
        </div>

        {/* Action Button */}
        <div className="mt-auto">
          <button
            onClick={handleAddToCart}
            disabled={isOutOfStock}
            className={`w-full py-3 px-4 font-medium transition-all flex items-center justify-center ${
              !isOutOfStock
                ? 'bg-gray-900 text-white hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-gray-900 focus:ring-offset-2'
                : 'bg-gray-200 text-gray-500 cursor-not-allowed'
            }`}
            aria-label={isOutOfStock ? 'Out of stock' : `Add ${product.name} to cart`}
          >
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
            <span className="font-medium">
              {!isOutOfStock ? 'ADD TO CART' : 'OUT OF STOCK'}
            </span>
          </button>

          {/* Rating */}
          {product.averageRating > 0 && (
            <div className="mt-3 flex items-center">
              <div className="flex items-center space-x-1">
                <svg className="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
                <span className="text-sm font-medium text-gray-900">
                  {product.averageRating?.toFixed(1) || '0.0'}
                </span>
                <span className="text-xs text-gray-500 ml-1">
                  ({product.numReviews || 0} reviews)
                </span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

// Updated PropTypes to include colors
ProductCard.propTypes = {
  product: PropTypes.shape({
    _id: PropTypes.string.isRequired,
    name: PropTypes.string.isRequired,
    description: PropTypes.string,
    price: PropTypes.number.isRequired,
    images: PropTypes.arrayOf(PropTypes.string),
    category: PropTypes.string,
    stock: PropTypes.number,
    featured: PropTypes.bool,
    averageRating: PropTypes.number,
    numReviews: PropTypes.number,
    colors: PropTypes.arrayOf(PropTypes.oneOfType([
      PropTypes.string,
      PropTypes.shape({
        name: PropTypes.string,
        value: PropTypes.string,
        className: PropTypes.string
      })
    ])),
    discount: PropTypes.shape({
      type: PropTypes.oneOf(['percentage', 'fixed']),
      value: PropTypes.number,
      startDate: PropTypes.string,
      endDate: PropTypes.string
    }),
    currentPrice: PropTypes.number,
    isDiscountActive: PropTypes.bool,
    discountPercentage: PropTypes.number,
    stockStatus: PropTypes.string,
    secureImages: PropTypes.arrayOf(PropTypes.string)
  }).isRequired,
  onDelete: PropTypes.func,
  showDelete: PropTypes.bool,
  isAdmin: PropTypes.bool
}

export default React.memo(ProductCard)