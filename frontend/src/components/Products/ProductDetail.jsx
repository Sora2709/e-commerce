import React, { useState, useEffect } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { useCart } from '../../context/CartContext'
import { productService } from '../../services/productService'
import toast from 'react-hot-toast'

const ProductDetail = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const { addToCart } = useCart()
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [selectedImage, setSelectedImage] = useState(0)
  const [quantity, setQuantity] = useState(1)
  const [relatedProducts, setRelatedProducts] = useState([])

  useEffect(() => {
    fetchProduct()
    fetchRelatedProducts()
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

  const fetchRelatedProducts = async () => {
    try {
      const products = await productService.getRelatedProducts(id)
      setRelatedProducts(products.slice(0, 4))
    } catch (error) {
      console.error('Error fetching related products:', error)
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

  const isDiscountActive = () => {
    if (!product?.discount?.active) return false

    const now = new Date()
    const startDate = product.discount.startDate ? new Date(product.discount.startDate) : null
    const endDate = product.discount.endDate ? new Date(product.discount.endDate) : null

    if (startDate && endDate) {
      return now >= startDate && now <= endDate
    }

    return true
  }

  const handleQuantityChange = (newQuantity) => {
    if (!product) return
    
    const maxQuantity = Math.min(product.stock, 99)
    const validatedQuantity = Math.max(1, Math.min(newQuantity, maxQuantity))
    setQuantity(validatedQuantity)
  }

  const handleQuantityIncrement = () => {
    if (product?.stock === 0) return
    const maxQuantity = Math.min(product.stock, 99)
    if (quantity < maxQuantity) {
      setQuantity(prev => Math.min(prev + 1, maxQuantity))
    }
  }

  const handleQuantityDecrement = () => {
    if (product?.stock === 0) return
    if (quantity > 1) {
      setQuantity(prev => Math.max(1, prev - 1))
    }
  }

  const handleQuantityInputChange = (e) => {
    if (!product) return
    
    const value = e.target.value.replace(/[^0-9]/g, '')
    if (value === '') {
      setQuantity(1)
      return
    }
    
    const numValue = parseInt(value, 10)
    const maxQuantity = Math.min(product.stock, 99)
    
    if (numValue > maxQuantity) {
      toast.error(`Maximum available quantity is ${maxQuantity}`)
      setQuantity(maxQuantity)
    } else if (numValue < 1) {
      setQuantity(1)
    } else {
      setQuantity(numValue)
    }
  }

  const handleQuantityBlur = (e) => {
    if (!product) return
    
    const value = e.target.value
    if (value === '' || parseInt(value, 10) < 1) {
      setQuantity(1)
    }
  }

  const handleAddToCart = () => {
    if (!product) return
    
    for (let i = 0; i < quantity; i++) {
      addToCart(product)
    }
    toast.success(`Added ${quantity} ${quantity === 1 ? 'item' : 'items'} to cart!`)
  }

  const handleBuyNow = () => {
    handleAddToCart()
    navigate('/cart')
  }

  const renderStars = (rating) => {
    return (
      <div className="flex items-center">
        {[1, 2, 3, 4, 5].map((star) => (
          <svg
            key={star}
            className={`w-4 h-4 ${star <= rating ? 'text-yellow-400' : 'text-gray-300'}`}
            fill="currentColor"
            viewBox="0 0 20 20"
          >
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
        ))}
        <span className="ml-2 text-sm text-gray-600">{rating.toFixed(1)}</span>
      </div>
    )
  }

  const renderFeatures = () => {
    if (!product.features || product.features.length === 0) return null
    
    return (
      <div className="mt-8">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Key Features</h3>
        <ul className="space-y-2">
          {product.features.map((feature, index) => (
            <li key={index} className="flex items-start">
              <svg className="w-5 h-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              <span className="text-gray-700">{feature}</span>
            </li>
          ))}
        </ul>
      </div>
    )
  }

  const renderSpecifications = () => {
    if (!product.specifications || Object.keys(product.specifications).length === 0) return null
    
    return (
      <div className="mt-8">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Specifications</h3>
        <div className="bg-gray-50 rounded-lg p-4">
          <div className="space-y-3">
            {Object.entries(product.specifications).map(([key, value]) => (
              <div key={key} className="flex justify-between items-center border-b border-gray-200 pb-2 last:border-0 last:pb-0">
                <span className="text-gray-600">{key}:</span>
                <span className="font-medium text-gray-900">{value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    )
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 pt-20">
        <div className="container mx-auto px-4">
          <div className="animate-pulse">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="space-y-4">
                <div className="bg-gray-200 h-96 rounded-lg"></div>
                <div className="flex space-x-2">
                  {[1, 2, 3, 4].map(i => (
                    <div key={i} className="w-20 h-20 bg-gray-200 rounded"></div>
                  ))}
                </div>
              </div>
              <div className="space-y-4">
                <div className="h-8 bg-gray-200 rounded w-3/4"></div>
                <div className="h-4 bg-gray-200 rounded w-full"></div>
                <div className="h-4 bg-gray-200 rounded w-2/3"></div>
                <div className="h-12 bg-gray-200 rounded w-1/4"></div>
                <div className="h-16 bg-gray-200 rounded w-full"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Product Not Found</h2>
          <button
            onClick={() => navigate('/products')}
            className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
          >
            Browse Products
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 pt-20">
      {/* Breadcrumb */}
      <div className="bg-white border-b">
        <div className="container mx-auto px-4 py-3">
          <nav className="flex text-sm">
            <Link to="/" className="text-gray-500 hover:text-gray-700">Home</Link>
            <span className="mx-2">/</span>
            <Link to="/products" className="text-gray-500 hover:text-gray-700">Products</Link>
            <span className="mx-2">/</span>
            <Link to={`/products?category=${product.category}`} className="text-gray-500 hover:text-gray-700 capitalize">
              {product.category}
            </Link>
            <span className="mx-2">/</span>
            <span className="text-gray-900 font-medium truncate">{product.name}</span>
          </nav>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Product Images */}
            <div>
              <div className="sticky top-28">
                {/* Main Image */}
                <div className="bg-white rounded-xl shadow-sm border p-4 mb-4">
                  <div className="relative aspect-square">
                    <img
                      src={product.images?.[selectedImage] || '/api/placeholder/800/800'}
                      alt={product.name}
                      className="w-full h-full object-contain rounded-lg"
                      onError={(e) => {
                        e.target.src = '/api/placeholder/800/800'
                      }}
                    />
                    {isDiscountActive() && (
                      <div className="absolute top-4 left-4 bg-red-600 text-white px-3 py-1.5 rounded-lg text-sm font-bold shadow-lg">
                        -{discountPercentage}% OFF
                      </div>
                    )}
                    {product.featured && (
                      <div className="absolute top-4 right-4 bg-blue-600 text-white px-3 py-1.5 rounded-lg text-sm font-bold shadow-lg">
                        Featured
                      </div>
                    )}
                  </div>
                </div>

                {/* Thumbnails */}
                {product.images && product.images.length > 1 && (
                  <div className="flex space-x-3 overflow-x-auto py-2">
                    {product.images.map((image, index) => (
                      <button
                        key={index}
                        onClick={() => setSelectedImage(index)}
                        className={`flex-shrink-0 w-20 h-20 border-2 rounded-lg overflow-hidden transition-all ${
                          selectedImage === index 
                            ? 'border-blue-600 ring-2 ring-blue-100' 
                            : 'border-gray-200 hover:border-gray-300'
                        }`}
                      >
                        <img
                          src={image}
                          alt={`${product.name} ${index + 1}`}
                          className="w-full h-full object-cover"
                        />
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Product Info */}
            <div>
              {/* Header */}
              <div className="mb-6">
                <div className="flex justify-between items-start">
                  <div>
                    <h1 className="text-3xl font-bold text-gray-900 mb-2">{product.name}</h1>
                    <div className="flex items-center space-x-4 mb-4">
                      <div className="flex items-center">
                        {renderStars(product.averageRating || 0)}
                        <span className="ml-3 text-sm text-gray-500">
                          ({product.reviewCount || 0} reviews)
                        </span>
                      </div>
                      <div className="text-sm text-gray-500">SKU: {product.sku || 'N/A'}</div>
                    </div>
                  </div>
                </div>

                {/* Brand */}
                {product.brand && (
                  <div className="mb-4">
                    <span className="text-gray-600">Brand: </span>
                    <span className="font-medium text-gray-900">{product.brand}</span>
                  </div>
                )}

                {/* Description */}
                <p className="text-gray-700 mb-6 leading-relaxed">{product.description}</p>
              </div>

              {/* Price Section */}
              <div className="bg-gray-50 rounded-xl p-6 mb-8">
                <div className="flex items-center space-x-4 mb-4">
                  <span className="text-4xl font-bold text-gray-900">
                    ${currentPrice.toFixed(2)}
                  </span>
                  {hasActiveDiscount && (
                    <>
                      <span className="text-2xl text-gray-400 line-through">
                        ${product.price.toFixed(2)}
                      </span>
                      <span className="bg-red-100 text-red-700 px-3 py-1 rounded-full text-sm font-semibold">
                        Save ${(product.price - currentPrice).toFixed(2)}
                      </span>
                    </>
                  )}
                </div>

                {/* Stock Status */}
                <div className="mb-6">
                  <div className={`inline-flex items-center px-4 py-2 rounded-lg text-sm font-medium ${
                    product.stock > 0
                      ? 'bg-green-50 text-green-700 border border-green-200'
                      : 'bg-red-50 text-red-700 border border-red-200'
                  }`}>
                    <div className={`w-2 h-2 rounded-full mr-2 ${product.stock > 0 ? 'bg-green-500' : 'bg-red-500'}`}></div>
                    {product.stock > 0 ? (
                      <>
                        <span>In Stock</span>
                        <span className="mx-2">•</span>
                        <span>{product.stock} units available</span>
                      </>
                    ) : (
                      <span>Out of Stock</span>
                    )}
                  </div>
                </div>

                {/* Quantity Selector */}
                <div className="mb-8">
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center border rounded-lg overflow-hidden">
                      <button
                        onClick={handleQuantityDecrement}
                        disabled={product.stock === 0 || quantity <= 1}
                        className={`w-12 h-12 flex items-center justify-center ${
                          product.stock === 0 || quantity <= 1
                            ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                            : 'bg-white text-gray-700 hover:bg-gray-50'
                        }`}
                      >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18 12H6" />
                        </svg>
                      </button>
                      
                      <input
                        type="text"
                        value={quantity}
                        onChange={handleQuantityInputChange}
                        onBlur={handleQuantityBlur}
                        disabled={product.stock === 0}
                        className="w-16 h-12 text-center border-x border-gray-300 text-gray-900 font-medium text-lg focus:outline-none disabled:bg-gray-100"
                      />
                      
                      <button
                        onClick={handleQuantityIncrement}
                        disabled={product.stock === 0 || quantity >= Math.min(product.stock, 99)}
                        className={`w-12 h-12 flex items-center justify-center ${
                          product.stock === 0 || quantity >= Math.min(product.stock, 99)
                            ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                            : 'bg-white text-gray-700 hover:bg-gray-50'
                        }`}
                      >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                        </svg>
                      </button>
                    </div>

                    {/* Add to Cart Button */}
                    <button
                      onClick={handleAddToCart}
                      disabled={product.stock === 0}
                      className={`flex-1 h-12 px-6 rounded-lg font-semibold transition-colors flex items-center justify-center space-x-2 ${
                        product.stock > 0
                          ? 'bg-blue-600 text-white hover:bg-blue-700'
                          : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                      }`}
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                      </svg>
                      <span>Add to Cart</span>
                    </button>
                  </div>

                  {/* Buy Now Button */}
                  <button
                    onClick={handleBuyNow}
                    disabled={product.stock === 0}
                    className={`w-full mt-4 h-12 px-6 rounded-lg font-semibold transition-colors ${
                      product.stock > 0
                        ? 'bg-gray-900 text-white hover:bg-black border border-gray-900'
                        : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                    }`}
                  >
                    Buy Now
                  </button>
                </div>

                {/* Shipping Info */}
                <div className="space-y-3">
                  <div className="flex items-center text-gray-600">
                    <svg className="w-5 h-5 mr-2 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>Free shipping on orders over $50</span>
                  </div>
                  <div className="flex items-center text-gray-600">
                    <svg className="w-5 h-5 mr-2 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>30-day return policy</span>
                  </div>
                  <div className="flex items-center text-gray-600">
                    <svg className="w-5 h-5 mr-2 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>Secure SSL encryption</span>
                  </div>
                </div>
              </div>

              {/* Features & Specifications */}
              {renderFeatures()}
              {renderSpecifications()}

              {/* Category & Tags */}
              <div className="mt-8">
                <div className="flex flex-wrap gap-2">
                  <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm">
                    {product.category}
                  </span>
                  {product.tags?.map((tag, index) => (
                    <span key={index} className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Related Products */}
          {relatedProducts.length > 0 && (
            <div className="mt-16 pt-8 border-t">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Related Products</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {relatedProducts.map((relatedProduct) => (
                  <Link
                    key={relatedProduct.id}
                    to={`/product/${relatedProduct.id}`}
                    className="group bg-white rounded-xl shadow-sm border p-4 hover:shadow-md transition-shadow"
                  >
                    <div className="aspect-square mb-4 overflow-hidden rounded-lg">
                      <img
                        src={relatedProduct.images?.[0] || '/api/placeholder/400/400'}
                        alt={relatedProduct.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <h3 className="font-medium text-gray-900 mb-2 line-clamp-1">{relatedProduct.name}</h3>
                    <div className="flex items-center justify-between">
                      <div>
                        <span className="text-lg font-bold text-gray-900">${relatedProduct.price.toFixed(2)}</span>
                        {relatedProduct.originalPrice && (
                          <span className="ml-2 text-sm text-gray-400 line-through">${relatedProduct.originalPrice.toFixed(2)}</span>
                        )}
                      </div>
                      <div className="flex items-center">
                        {renderStars(relatedProduct.averageRating || 0)}
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default ProductDetail