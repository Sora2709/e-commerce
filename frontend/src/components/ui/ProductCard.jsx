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
    currentPrice: product.currentPrice || product.price,
    isDiscountActive: product.isDiscountActive || false,
    discountPercentage: product.discountPercentage || 0,
    isOutOfStock: stockInfo.isOutOfStock,
    isLowStock: stockInfo.isLowStock,
    badgeColor: stockInfo.badgeColor,
    badgeText: stockInfo.badgeText
  }), [product, stockInfo])

  const { 
    currentPrice, 
    isDiscountActive, 
    discountPercentage,
    isOutOfStock,
    badgeText 
  } = productInfo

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
    <div className="group bg-white rounded-lg overflow-hidden hover:shadow-lg transition-shadow duration-300 flex flex-col h-full border border-gray-200">
      {/* Admin Edit/Delete Overlay */}
      {isAdmin && (
        <div className="absolute top-3 right-3 z-10 flex gap-2">
          <Link
            to={`/admin/products/edit/${product._id}`}
            className="bg-blue-600 text-white p-2 rounded-full shadow hover:bg-blue-700 transition-colors"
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
              className="bg-red-600 text-white p-2 rounded-full shadow hover:bg-red-700 transition-colors"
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
      <div className="relative overflow-hidden bg-gray-100">
        <Link to={`/product/${product._id}`} className="block aspect-square">
          <img
            src={product.images?.[0] || '/api/placeholder/400/400'}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            onError={handleImageError}
            loading="lazy"
          />
        </Link>

        {/* Discount Badge */}
        {isDiscountActive && (
          <div className="absolute top-3 right-3">
            <span className="bg-red-500 text-white px-2 py-1 rounded text-xs font-bold shadow">
              -{discountPercentage}%
            </span>
          </div>
        )}

        {/* Stock Badge - Positioned at bottom left like in the image */}
        <div className="absolute bottom-3 left-3">
          <span className="bg-white bg-opacity-90 px-2 py-1 rounded text-xs font-medium text-gray-700 shadow-sm">
            {badgeText}
          </span>
        </div>
      </div>

      {/* Product Info */}
      <div className="p-4 flex flex-col flex-grow">
        {/* Product Name - Centered like in the image */}
        <div className="text-center mb-3">
          <Link to={`/product/${product._id}`} className="inline-block">
            <h3 className="text-lg font-medium text-gray-800 hover:text-blue-600 transition-colors">
              {product.name}
            </h3>
          </Link>
        </div>

        {/* Price Section - Centered */}
        <div className="text-center mb-4">
          {isDiscountActive ? (
            <div className="space-y-1">
              <div className="text-gray-500 text-sm line-through">
                ${product.price.toFixed(2)}
              </div>
              <div className="text-xl font-bold text-gray-900">
                ${currentPrice.toFixed(2)}
              </div>
            </div>
          ) : (
            <div className="text-xl font-bold text-gray-900">
              ${product.price.toFixed(2)}
            </div>
          )}
        </div>

        {/* Action Button - Matches the image design */}
        <div className="mt-auto">
          <button
            onClick={handleAddToCart}
            disabled={isOutOfStock}
            className={`w-full py-2 px-4 rounded font-medium transition-all flex items-center justify-center space-x-2 ${
              !isOutOfStock
                ? 'bg-blue-600 text-white hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-1'
                : 'bg-gray-200 text-gray-500 cursor-not-allowed'
            }`}
            aria-label={isOutOfStock ? 'Out of stock' : `Add ${product.name} to cart`}
          >
            {!isOutOfStock ? (
              <>
                <span className="font-medium">ADD TO CART</span>
              </>
            ) : (
              <span className="font-medium">Out of Stock</span>
            )}
          </button>
        </div>
      </div>
    </div>
  )
}

// PropTypes (unchanged from your original)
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