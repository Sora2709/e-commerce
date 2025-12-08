import React, { useMemo, useCallback, useState } from 'react'
import PropTypes from 'prop-types'
import { Link } from 'react-router-dom'
import { useCart } from '../../context/CartContext'
import toast from 'react-hot-toast'

const ProductCard = ({ product, onDelete, showDelete = false, isAdmin = false }) => {
  const { addToCart } = useCart()
  const [isHovered, setIsHovered] = useState(false)
  const [currentImageIndex, setCurrentImageIndex] = useState(0)

  // ========== MEMOIZED VALUES ==========
  
  // Stock information
  const stockInfo = useMemo(() => {
    const isOutOfStock = product.stock === 0
    const isLowStock = product.stock > 0 && product.stock <= 5

    return {
      isOutOfStock,
      isLowStock,
      badgeColor: isOutOfStock 
        ? 'bg-red-500/10 text-red-600' 
        : isLowStock 
          ? 'bg-amber-500/10 text-amber-600' 
          : 'bg-emerald-500/10 text-emerald-600',
      badgeText: isOutOfStock 
        ? 'Out of Stock' 
        : isLowStock 
          ? `Low Stock` 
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
    badgeColor,
    badgeText 
  } = productInfo

  // Price formatting
  const formattedPrice = useMemo(() => {
    return currentPrice.toLocaleString('en-US', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    })
  }, [currentPrice])

  const formattedOriginalPrice = useMemo(() => {
    return product.price.toLocaleString('en-US', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    })
  }, [product.price])

  // Category formatting
  const formattedCategory = useMemo(() => {
    if (!product.category) return ''
    return product.category.charAt(0).toUpperCase() + product.category.slice(1)
  }, [product.category])

  // Description truncation
  const truncatedDescription = useMemo(() => {
    if (!product.description) return "This is the best product you can buy at this price point."
    
    const maxLength = 80
    if (product.description.length <= maxLength) return product.description
    
    return product.description.substring(0, maxLength).trim() + "..."
  }, [product.description])

  // Get images array with fallback
  const productImages = useMemo(() => {
    if (product.images && product.images.length > 0) {
      return product.images
    }
    return ['/api/placeholder/400/300']
  }, [product.images])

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
      toast.success('Added to cart successfully!', {
        icon: '🛒',
        style: {
          borderRadius: '10px',
          background: '#333',
          color: '#fff',
        },
      })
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

  const handleNextImage = useCallback((e) => {
    e.preventDefault()
    e.stopPropagation()
    setCurrentImageIndex((prev) => (prev + 1) % productImages.length)
  }, [productImages.length])

  const handlePrevImage = useCallback((e) => {
    e.preventDefault()
    e.stopPropagation()
    setCurrentImageIndex((prev) => (prev - 1 + productImages.length) % productImages.length)
  }, [productImages.length])

  // ========== RENDER ==========
  
  return (
    <div 
      className="group relative bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col h-full border border-gray-200"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Admin Edit/Delete Overlay */}
      {isAdmin && (
        <div className="absolute top-4 right-4 z-20 flex gap-2">
          <Link
            to={`/admin/products/edit/${product._id}`}
            className="bg-white/90 backdrop-blur-sm text-gray-700 p-2 rounded-full shadow-lg hover:bg-white hover:scale-110 transition-all duration-200"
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
              className="bg-white/90 backdrop-blur-sm text-red-600 p-2 rounded-full shadow-lg hover:bg-white hover:scale-110 transition-all duration-200"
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
      <div className="relative overflow-hidden bg-gradient-to-b from-gray-50 to-white p-6">
        <Link to={`/product/${product._id}`} className="block relative">
          {/* Image indicators */}
          {productImages.length > 1 && (
            <div className="absolute bottom-3 left-1/2 transform -translate-x-1/2 z-10 flex gap-1">
              {productImages.map((_, index) => (
                <div 
                  key={index}
                  className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${
                    index === currentImageIndex 
                      ? 'bg-gray-900 w-4' 
                      : 'bg-gray-400'
                  }`}
                />
              ))}
            </div>
          )}
          
          <img
            src={productImages[currentImageIndex]}
            alt={product.name}
            className="w-full h-56 object-contain group-hover:scale-[1.02] transition-transform duration-500"
            onError={handleImageError}
            loading="lazy"
          />
          
          {/* Image Navigation Arrows */}
          {productImages.length > 1 && isHovered && (
            <>
              <button
                onClick={handlePrevImage}
                className="absolute left-2 top-1/2 -translate-y-1/2 bg-white/80 backdrop-blur-sm p-2 rounded-full shadow-lg hover:bg-white hover:scale-110 transition-all duration-200"
                aria-label="Previous image"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              <button
                onClick={handleNextImage}
                className="absolute right-2 top-1/2 -translate-y-1/2 bg-white/80 backdrop-blur-sm p-2 rounded-full shadow-lg hover:bg-white hover:scale-110 transition-all duration-200"
                aria-label="Next image"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </>
          )}
        </Link>

        {/* Stock Badge */}
        {!isDiscountActive && !isOutOfStock && (
          <div className="absolute top-4 left-4">
            <span className={`px-3 py-1.5 rounded-full text-xs font-semibold ${badgeColor} backdrop-blur-sm`}>
              {badgeText}
            </span>
          </div>
        )}

        {/* Discount Badge */}
        {isDiscountActive && (
          <div className="absolute top-4 left-4">
            <span className="px-3 py-1.5 rounded-full text-xs font-semibold bg-gradient-to-r from-red-500 to-pink-500 text-white shadow-lg">
              -{discountPercentage}%
            </span>
          </div>
        )}

        {/* Quick View Button */}
        <div className={`absolute bottom-4 right-4 transition-all duration-300 ${
          isHovered ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'
        }`}>
          <Link
            to={`/product/${product._id}`}
            className="bg-white/90 backdrop-blur-sm text-gray-700 px-3 py-2 rounded-lg shadow-lg hover:bg-white hover:shadow-xl transition-all duration-200 flex items-center gap-1 text-sm font-medium"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
            </svg>
            Quick View
          </Link>
        </div>
      </div>

      {/* Product Info */}
      <div className="p-5 flex flex-col flex-grow">
        {/* Category and Rating */}
        <div className="flex justify-between items-start mb-2">
          {formattedCategory && (
            <span className="text-xs font-medium text-gray-500 uppercase tracking-wider">
              {formattedCategory}
            </span>
          )}
          
          {product.averageRating > 0 && (
            <div className="flex items-center gap-1">
              <svg className="w-4 h-4 text-amber-400" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
              <span className="text-sm font-medium text-gray-900">
                {product.averageRating?.toFixed(1)}
              </span>
              <span className="text-xs text-gray-500">
                ({product.numReviews || 0})
              </span>
            </div>
          )}
        </div>

        {/* Product Name */}
        <Link to={`/product/${product._id}`} className="mb-2">
          <h3 className="text-lg font-bold text-gray-900 hover:text-gray-700 transition-colors line-clamp-2 leading-tight">
            {product.name}
          </h3>
        </Link>

        {/* Description */}
        <p className="text-gray-600 text-sm mb-4 line-clamp-2 flex-grow">
          {truncatedDescription}
        </p>

        {/* Price Section */}
        <div className="mt-auto space-y-3">
          <div>
            {isDiscountActive ? (
              <div className="space-y-1">
                <div className="flex items-baseline gap-2">
                  <span className="text-2xl font-bold text-gray-900">
                    ${formattedPrice}
                  </span>
                  <span className="text-base text-gray-400 line-through">
                    ${formattedOriginalPrice}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-medium text-red-600 bg-red-50 px-2 py-1 rounded">
                    Save ${(product.price - currentPrice).toFixed(2)}
                  </span>
                  {isOutOfStock && (
                    <span className="text-xs font-medium px-2 py-1 rounded bg-red-500/10 text-red-600">
                      Out of Stock
                    </span>
                  )}
                </div>
              </div>
            ) : (
              <div className="space-y-1">
                <span className="text-2xl font-bold text-gray-900">
                  ${formattedPrice}
                </span>
                {isOutOfStock && (
                  <div className="text-xs font-medium px-2 py-1 rounded bg-red-500/10 text-red-600 inline-block">
                    Out of Stock
                  </div>
                )}
              </div>
            )}
          </div>

          {/* ADD TO CART Button */}
          <button
            onClick={handleAddToCart}
            disabled={isOutOfStock}
            className={`w-full py-3 rounded-xl font-medium transition-all duration-300 ${
              !isOutOfStock
                ? 'bg-gradient-to-r from-gray-900 to-gray-700 text-white hover:from-gray-800 hover:to-gray-600 hover:shadow-lg transform hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-gray-900 focus:ring-offset-2'
                : 'bg-gray-100 text-gray-400 cursor-not-allowed'
            }`}
            aria-label={isOutOfStock ? 'Out of stock' : `Add ${product.name} to cart`}
          >
            <span className="font-semibold flex items-center justify-center gap-2">
              {!isOutOfStock ? (
                <>
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                  </svg>
                  ADD TO CART
                </>
              ) : (
                'OUT OF STOCK'
              )}
            </span>
          </button>

          {/* Wishlist button - inspired by Figma design */}
          <div className="flex justify-center">
            <button
              className="text-gray-400 hover:text-red-500 transition-colors duration-200 text-sm font-medium flex items-center gap-1"
              aria-label="Add to wishlist"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
              Add to Wishlist
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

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
    currentPrice: PropTypes.number,
    isDiscountActive: PropTypes.bool,
    discountPercentage: PropTypes.number,
  }).isRequired,
  onDelete: PropTypes.func,
  showDelete: PropTypes.bool,
  isAdmin: PropTypes.bool
}

export default React.memo(ProductCard)