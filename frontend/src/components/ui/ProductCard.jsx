import React, { useMemo, useCallback } from 'react'
import PropTypes from 'prop-types'
import { Link } from 'react-router-dom'
import { useCart } from '../../context/CartContext'
import toast from 'react-hot-toast'

const ProductCard = ({ product, onDelete, showDelete = false, isAdmin = false }) => {
  const { addToCart } = useCart()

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

  // Format price with commas
  const formattedPrice = useMemo(() => {
    return currentPrice.toLocaleString('en-US', {
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    })
  }, [currentPrice])

  // Format original price with commas
  const formattedOriginalPrice = useMemo(() => {
    return product.price.toLocaleString('en-US', {
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    })
  }, [product.price])

  // Format category name
  const formattedCategory = useMemo(() => {
    if (!product.category) return ''
    return product.category.charAt(0).toUpperCase() + product.category.slice(1)
  }, [product.category])

  // Truncate description
  const truncatedDescription = useMemo(() => {
    if (!product.description) return "This is the best product you can buy at this price point."
    
    const maxLength = 120
    if (product.description.length <= maxLength) return product.description
    
    return product.description.substring(0, maxLength).trim() + "..."
  }, [product.description])

  // ========== EVENT HANDLERS ==========
  
  const handleAddToCart = useCallback(async (e) => {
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
    <div className="group bg-white rounded-xl shadow-sm hover:shadow-md transition-all duration-300 overflow-hidden flex flex-col h-full border border-gray-100 relative">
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
      <div className="relative overflow-hidden bg-gray-50 p-4">
        <Link to={`/product/${product._id}`} className="block">
          <img
            src={product.images?.[0] || '/api/placeholder/400/300'}
            alt={product.name}
            className="w-full h-48 object-contain group-hover:scale-105 transition-transform duration-500"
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

        {/* Discount Badge */}
        {isDiscountActive && (
          <div className="absolute top-3 left-3">
            <span className="px-3 py-1.5 rounded-full text-xs font-semibold bg-red-600 text-white">
              {discountPercentage}% OFF
            </span>
          </div>
        )}
      </div>

      {/* Product Info */}
      <div className="p-5 flex flex-col flex-grow">
        {/* Category */}
        {formattedCategory && (
          <div className="mb-1">
            <span className="text-xs font-medium text-gray-500 uppercase tracking-wider">
              {formattedCategory}
            </span>
          </div>
        )}

        {/* Product Name */}
        <Link to={`/product/${product._id}`} className="mb-2">
          <h3 className="text-xl font-bold text-gray-900 hover:text-blue-600 transition-colors line-clamp-1">
            {product.name}
          </h3>
        </Link>

        {/* Description */}
        <p className="text-gray-600 text-sm mb-4 line-clamp-3 flex-grow">
          {truncatedDescription}
        </p>

        {/* Price Section */}
        <div className="mt-auto">
          <div className="flex items-end justify-between mb-4">
            <div>
              {isDiscountActive ? (
                <div className="space-y-1">
                  <div className="flex items-baseline gap-2">
                    <span className="text-2xl font-bold text-gray-900">
                      ${formattedPrice}
                    </span>
                    <span className="text-base text-gray-500 line-through">
                      ${formattedOriginalPrice}
                    </span>
                  </div>
                  <span className="text-sm font-medium text-red-600">
                    Save ${(product.price - currentPrice).toLocaleString('en-US')}
                  </span>
                </div>
              ) : (
                <div>
                  <span className="text-2xl font-bold text-gray-900">
                    ${formattedPrice}
                  </span>
                  {product.averageRating > 0 && (
                    <div className="flex items-center space-x-1 mt-1">
                      <svg className="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                      <span className="text-sm text-gray-700">
                        {product.averageRating?.toFixed(1) || '0.0'}
                      </span>
                      <span className="text-xs text-gray-500">
                        ({product.numReviews || 0})
                      </span>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Quick view/action button */}
            <button
              onClick={handleAddToCart}
              disabled={isOutOfStock}
              className="p-2 rounded-full bg-gray-100 text-gray-700 hover:bg-gray-200 transition-colors"
              aria-label={isOutOfStock ? 'Out of stock' : `Quick add ${product.name} to cart`}
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
              </svg>
            </button>
          </div>

          {/* Main Action Button */}
          <button
            onClick={handleAddToCart}
            disabled={isOutOfStock}
            className={`w-full py-3 rounded-lg font-medium transition-all ${
              !isOutOfStock
                ? 'bg-gray-900 text-white hover:bg-gray-800 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-gray-900 focus:ring-offset-2'
                : 'bg-gray-200 text-gray-500 cursor-not-allowed'
            }`}
            aria-label={isOutOfStock ? 'Out of stock' : `Add ${product.name} to cart`}
          >
            <span className="font-semibold">
              {!isOutOfStock ? 'ADD TO CART' : 'OUT OF STOCK'}
            </span>
          </button>

          {/* Rating for discounted products */}
          {isDiscountActive && product.averageRating > 0 && (
            <div className="mt-3 flex items-center justify-center">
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

// PropTypes remain the same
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