import React, { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useCart } from '../../context/CartContext'
import { productService } from '../../services/productService'
import toast from 'react-hot-toast'

const ProductDetail = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const { addToCart } = useCart()
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [quantity, setQuantity] = useState(1)

  useEffect(() => {
    fetchProduct()
  }, [id])

  const fetchProduct = async () => {
    try {
      setLoading(true)
      const productData = await productService.getProduct(id)
      setProduct(productData)
    } catch (error) {
      console.error('Error fetching product:', error)
      toast.error('Product not found')
      navigate('/products')
    } finally {
      setLoading(false)
    }
  }

  const calculateCurrentPrice = () => {
    if (!product?.discount?.active) return product?.price || 0

    const now = new Date()
    const startDate = product.discount.startDate ? new Date(product.discount.startDate) : null
    const endDate = product.discount.endDate ? new Date(product.discount.endDate) : null

    if (startDate && endDate) {
      const isActive = now >= startDate && now <= endDate
      if (!isActive) return product.price
    }

    if (product.discount.type === 'percentage') {
      return product.price * (1 - product.discount.value / 100)
    } else {
      return Math.max(0, product.price - product.discount.value)
    }
  }

  const currentPrice = calculateCurrentPrice()
  const hasActiveDiscount = currentPrice < product?.price
  const discountPercentage = hasActiveDiscount 
    ? Math.round((1 - currentPrice / product.price) * 100)
    : 0

  const handleQuantityIncrement = () => {
    if (product?.stock === 0) return
    if (quantity < product.stock) {
      setQuantity(prev => prev + 1)
    }
  }

  const handleQuantityDecrement = () => {
    if (product?.stock === 0) return
    if (quantity > 1) {
      setQuantity(prev => prev - 1)
    }
  }

  const handleAddToCart = () => {
    if (!product) return
    
    for (let i = 0; i < quantity; i++) {
      addToCart(product)
    }
    toast.success(`Added ${quantity} ${quantity === 1 ? 'item' : 'items'} to cart!`)
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex justify-center items-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
        <div className="text-center">
          <h2 className="text-2xl font-medium text-gray-800 mb-4">Product Not Found</h2>
          <button
            onClick={() => navigate('/products')}
            className="px-6 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors"
          >
            Back to Products
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Breadcrumb */}
          <div className="mb-6">
            <button
              onClick={() => navigate(-1)}
              className="text-gray-600 hover:text-gray-900 transition-colors"
            >
              ← Back
            </button>
          </div>

          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Left Column - Product Image */}
              <div>
                <div className="bg-gray-100 rounded-lg overflow-hidden mb-4">
                  <img
                    src={product.images?.[0] || '/api/placeholder/600/600'}
                    alt={product.name}
                    className="w-full h-auto object-cover"
                    onError={(e) => {
                      e.target.src = '/api/placeholder/600/600'
                    }}
                  />
                </div>
              </div>

              {/* Right Column - Product Information */}
              <div className="space-y-6">
                {/* Product Name */}
                <h1 className="text-3xl font-bold text-gray-900">
                  {product.name}
                </h1>
                
                {/* Category */}
                <div>
                  <span className="text-sm text-gray-500 uppercase tracking-wider">
                    {product.category || 'Uncategorized'}
                  </span>
                </div>

                {/* Product Description */}
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">Description</h3>
                  <p className="text-gray-700 leading-relaxed whitespace-pre-line">
                    {product.description || 'No description available.'}
                  </p>
                </div>

                {/* Quantity and Stock Section */}
                <div className="grid grid-cols-2 gap-8">
                  {/* Quantity */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Quantity
                    </label>
                    <div className="flex items-center">
                      <button
                        onClick={handleQuantityDecrement}
                        disabled={product.stock === 0 || quantity <= 1}
                        className={`w-10 h-10 flex items-center justify-center border border-gray-300 rounded-l ${
                          product.stock === 0 || quantity <= 1
                            ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                            : 'bg-white text-gray-700 hover:bg-gray-50'
                        }`}
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18 12H6" />
                        </svg>
                      </button>
                      
                      <div className="w-12 h-10 flex items-center justify-center border-y border-gray-300 text-gray-900 font-medium">
                        {quantity}
                      </div>
                      
                      <button
                        onClick={handleQuantityIncrement}
                        disabled={product.stock === 0 || quantity >= product.stock}
                        className={`w-10 h-10 flex items-center justify-center border border-gray-300 rounded-r ${
                          product.stock === 0 || quantity >= product.stock
                            ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                            : 'bg-white text-gray-700 hover:bg-gray-50'
                        }`}
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                        </svg>
                      </button>
                    </div>
                  </div>

                  {/* Stock */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Stock
                    </label>
                    <div className={`inline-flex items-center px-3 py-1.5 rounded text-sm font-medium ${
                      product.stock > 0
                        ? 'bg-green-100 text-green-800'
                        : 'bg-red-100 text-red-800'
                    }`}>
                      {product.stock > 0 ? `${product.stock} available` : 'Out of Stock'}
                    </div>
                  </div>
                </div>

                {/* Price Section - Show both prices */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Price
                  </label>
                  <div className="flex items-baseline gap-4">
                    {/* Current Price (Discount Price) */}
                    <span className="text-3xl font-bold text-gray-900">
                      ${currentPrice.toFixed(2)}
                    </span>
                    
                    {/* Original Price (with line-through if discount) */}
                    {hasActiveDiscount ? (
                      <>
                        <span className="text-xl text-gray-400 line-through">
                          ${product.price.toFixed(2)}
                        </span>
                        <span className="bg-red-100 text-red-700 text-sm font-semibold px-2 py-1 rounded">
                          Save {discountPercentage}%
                        </span>
                      </>
                    ) : (
                      <span className="text-xl text-gray-900">
                        ${product.price.toFixed(2)}
                      </span>
                    )}
                  </div>
                  
                  {/* Discount Info */}
                  {hasActiveDiscount && (
                    <div className="mt-2">
                      <span className="text-sm text-red-600 font-medium">
                        You save ${(product.price - currentPrice).toFixed(2)}
                      </span>
                    </div>
                  )}
                </div>

                {/* Add to Cart Button */}
                <div>
                  <button
                    onClick={handleAddToCart}
                    disabled={product.stock === 0}
                    className={`w-full py-3 px-6 text-lg font-medium rounded transition-colors ${
                      product.stock > 0
                        ? 'bg-blue-600 text-white hover:bg-blue-700'
                        : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                    }`}
                  >
                    {product.stock > 0 ? 'Add to Cart' : 'Out of Stock'}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProductDetail