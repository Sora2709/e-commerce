import React, { useMemo, useCallback, useState, useEffect } from 'react'
import PropTypes from 'prop-types'
import { Link } from 'react-router-dom'
import { useCart } from '../../context/CartContext'
import toast from 'react-hot-toast'

const ProductCard = ({ product, onDelete, showDelete = false, isAdmin = false }) => {
  const { addToCart } = useCart()
  const [imageSrc, setImageSrc] = useState('')

  // ========== IMAGE URL HANDLING ==========
  
  useEffect(() => {
    const processImageUrl = (url) => {
      if (!url || typeof url !== 'string') {
        return '/images/default-product.jpg'
      }

      // If it's already a full HTTPS URL, use it
      if (url.startsWith('https://')) {
        return url
      }

      // Convert HTTP to HTTPS
      if (url.startsWith('http://')) {
        return url.replace('http://', 'https://')
      }

      // Handle relative paths
      if (url.startsWith('/uploads/')) {
        const baseUrl = import.meta.env.VITE_API_URL || 'https://e-commerce-backend-sehq.onrender.com'
        return `${baseUrl}${url}`
      }

      // If it's just a filename, construct full URL
      if (!url.includes('/')) {
        const uploadsUrl = import.meta.env.VITE_UPLOADS_URL || 'https://e-commerce-backend-sehq.onrender.com/uploads'
        return `${uploadsUrl}/${url}`
      }

      return url
    }

    const mainImage = product.images?.[0]
    setImageSrc(processImageUrl(mainImage))
  }, [product.images])

  const handleImageError = useCallback((e) => {
    e.target.src = '/images/default-product.jpg'
    setImageSrc('/images/default-product.jpg')
  }, [])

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
  const productInfo = useMemo(() => {
    // Calculate discount if active
    const isDiscountActive = product.discount?.active || false
    let discountPercentage = 0
    let currentPrice = product.price
    
    if (isDiscountActive && product.discount?.value > 0) {
      discountPercentage = product.discount.type === 'percentage' 
        ? product.discount.value 
        : Math.round((product.discount.value / product.price) * 100)
      
      currentPrice = product.discount.type === 'percentage'
        ? product.price - (product.price * product.discount.value / 100)
        : product.price - product.discount.value
    }

    return {
      currentPrice: currentPrice > 0 ? currentPrice : product.price,
      isDiscountActive,
      discountPercentage,
      // Use stock info
      isOutOfStock: stockInfo.isOutOfStock,
      isLowStock: stockInfo.isLowStock,
      badgeColor: stockInfo.badgeColor,
      badgeText: stockInfo.badgeText
    }
  }, [product, stockInfo])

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

  // ========== EVENT HANDLERS ==========
  
  const handleAddToCart = useCallback((e) => {
    e.preventDefault()
    e.stopPropagation()
    
    if (isOutOfStock) {
      toast.error('This product is out of stock')
      return
    }

    try {
      addToCart(product)
      toast.success('Added to cart successfully!')
    } catch (error) {
      toast.error('Failed to add product to cart')
    }
  }, [isOutOfStock, addToCart, product])

  const handleDelete = useCallback((e) => {
    e.preventDefault()
    e.stopPropagation()
    
    if (window.confirm(`Are you sure you want to delete "${product.name}"? This action cannot be undone.`)) {
      onDelete(product._id)
    }
  }, [product._id, product.name, onDelete])

  // ========== RENDER ==========
  
  return (
    <div className="group bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 flex flex-col h-full border border-gray-100 relative">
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
      <div className="relative overflow-hidden bg-gray-50">
        <Link to={`/product/${product._id}`} className="block">
          <img
            src={imageSrc}
            alt={product.name}
            className="w-full h-56 object-cover group-hover:scale-110 transition-transform duration-500"
            onError={handleImageError}
            loading="lazy"
          />
        </Link>

        {/* Top Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-2">
          {/* Featured Badge */}
          {product.featured && (
            <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-3 py-1.5 rounded-full text-xs font-bold shadow-lg flex items-center space-x-1.5">
              <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
              <span>Featured</span>
            </div>
          )}

          {/* Discount Badge */}
          {isDiscountActive && discountPercentage > 0 && (
            <div className="bg-gradient-to-r from-red-500 to-pink-500 text-white px-3 py-1.5 rounded-full text-xs font-bold shadow-lg flex items-center space-x-1.5">
              <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M12.395 2.553a1 1 0 00-1.45-.385c-.345.23-.614.558-.822.88-.214.33-.403.713-.57 1.116-.334.804-.614 1.768-.84 2.734a31.365 31.365 0 00-.613 3.58 2.64 2.64 0 01-.945-1.067c-.328-.68-.398-1.534-.398-2.654A1 1 0 005.05 6.05 6.981 6.981 0 003 11a7 7 0 1011.95-4.95c-.592-.591-.98-.985-1.348-1.467-.363-.476-.724-1.063-1.207-2.03zM12.12 15.12A3 3 0 017 13s.879.5 2.5.5c0-1 .5-4 1.25-4.5.5 1 .786 1.293 1.371 1.879A2.99 2.99 0 0113 13a2.99 2.99 0 01-.879 2.121z" clipRule="evenodd" />
              </svg>
              <span>{discountPercentage}% OFF</span>
            </div>
          )}
        </div>

        {/* Stock Badge */}
        <div className={`absolute top-3 ${isAdmin ? 'right-16' : 'right-3'}`}>
          <span className={`px-3 py-1.5 rounded-full text-xs font-semibold ${badgeColor} shadow-sm flex items-center gap-1`}>
            {isLowStock && !isOutOfStock && (
              <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
              </svg>
            )}
            {badgeText}
          </span>
        </div>
      </div>

      {/* Product Info */}
      <div className="p-5 flex flex-col flex-grow">
        {/* Category */}
        <div className="mb-2">
          <span className="text-xs font-medium text-blue-600 bg-blue-50 px-2 py-1 rounded-full">
            {formattedCategory}
          </span>
        </div>

        {/* Product Name */}
        <Link to={`/product/${product._id}`} className="flex-grow-0 mb-2">
          <h3 className="text-lg font-bold text-gray-900 hover:text-blue-600 transition-colors line-clamp-2 group-hover:text-blue-600">
            {product.name}
          </h3>
        </Link>

        {/* Description */}
        <p className="text-gray-600 text-sm mb-4 line-clamp-2 flex-grow">
          {product.description}
        </p>

        {/* Price Section */}
        <div className="mb-5">
          {isDiscountActive && discountPercentage > 0 ? (
            <div className="space-y-2">
              <div className="flex items-baseline gap-2">
                <span className="text-2xl font-bold text-gray-900">
                  ${currentPrice.toFixed(2)}
                </span>
                <span className="text-lg text-gray-500 line-through">
                  ${product.price.toFixed(2)}
                </span>
                <span className="ml-auto text-sm text-red-600 font-semibold">
                  Save {discountPercentage}%
                </span>
              </div>
            </div>
          ) : (
            <div className="flex items-center justify-between">
              <span className="text-2xl font-bold text-gray-900">
                ${product.price.toFixed(2)}
              </span>
              {product.averageRating > 0 && (
                <div className="flex items-center space-x-1 bg-gray-50 px-2 py-1 rounded-lg">
                  <svg className="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                  <span className="text-sm font-medium text-gray-900">
                    {product.averageRating?.toFixed(1) || '0.0'}
                  </span>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Action Button */}
        <div className="mt-auto">
          <button
            onClick={handleAddToCart}
            disabled={isOutOfStock}
            className={`w-full py-3 px-4 rounded-lg font-medium transition-all flex items-center justify-center space-x-2 ${
              !isOutOfStock
                ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white hover:from-blue-700 hover:to-indigo-700 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2'
                : 'bg-gray-200 text-gray-500 cursor-not-allowed'
            }`}
            aria-label={isOutOfStock ? 'Out of stock' : `Add ${product.name} to cart`}
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
            <span className="font-semibold">
              {!isOutOfStock ? 'Add to Cart' : 'Out of Stock'}
            </span>
          </button>

          {/* Rating for discounted products */}
          {isDiscountActive && product.averageRating > 0 && (
            <div className="mt-3 flex items-center justify-center">
              <div className="flex items-center space-x-1 bg-gray-50 px-3 py-1.5 rounded-lg">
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

// PropTypes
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
    discount: PropTypes.shape({
      active: PropTypes.bool,
      type: PropTypes.oneOf(['percentage', 'fixed']),
      value: PropTypes.number,
      startDate: PropTypes.string,
      endDate: PropTypes.string
    })
  }).isRequired,
  onDelete: PropTypes.func,
  showDelete: PropTypes.bool,
  isAdmin: PropTypes.bool
}

export default React.memo(ProductCard)