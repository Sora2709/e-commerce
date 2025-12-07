import React, { useState, useEffect } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { useCart } from '../../context/CartContext'
import { useWishlist } from '../../context/WishlistContext'
import { productService } from '../../services/productService'
import toast from 'react-hot-toast'

const ProductDetail = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const { addToCart } = useCart()
  const { addToWishlist, isInWishlist } = useWishlist()
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [selectedImage, setSelectedImage] = useState(0)
  const [quantity, setQuantity] = useState(1)
  const [selectedSize, setSelectedSize] = useState('8')
  const [activeTab, setActiveTab] = useState('details')

  const sizes = ['6', '8', '10', '12', '14', '16', '18', '20', '22']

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
  const originalPrice = product?.price || 0
  const discountAmount = originalPrice - currentPrice

  const renderStars = (rating) => {
    return (
      <div className="flex items-center">
        {[1, 2, 3, 4, 5].map((star) => (
          <svg
            key={star}
            className={`w-5 h-5 ${star <= rating ? 'text-yellow-400' : 'text-gray-300'}`}
            fill="currentColor"
            viewBox="0 0 20 20"
          >
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
        ))}
        <span className="ml-2 text-gray-600">{rating.toFixed(1)} ({product?.reviewCount || 0} reviews)</span>
      </div>
    )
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

  const handleAddToCart = () => {
    if (!product) return
    
    const cartItem = {
      ...product,
      selectedSize,
      quantity
    }
    
    addToCart(cartItem)
    toast.success(`Added ${quantity} ${quantity === 1 ? 'item' : 'items'} to cart!`)
  }

  const handleAddToWishlist = () => {
    if (!product) return
    
    addToWishlist(product)
    toast.success('Added to wish list!')
  }

  const handleBuyNow = () => {
    handleAddToCart()
    navigate('/cart')
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-white">
        <div className="flex justify-center items-center h-96">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-black"></div>
        </div>
      </div>
    )
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Product Not Found</h2>
          <button
            onClick={() => navigate('/products')}
            className="bg-black text-white px-6 py-3 rounded hover:bg-gray-800 transition-colors"
          >
            Browse Products
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Breadcrumb */}
      <div className="border-b">
        <div className="container mx-auto px-4 py-4">
          <nav className="flex items-center text-sm text-gray-600">
            <Link to="/" className="hover:text-gray-900">Home</Link>
            <span className="mx-2">/</span>
            <Link to="/products" className="hover:text-gray-900">Products</Link>
            <span className="mx-2">/</span>
            <Link to={`/products?category=${product.category}`} className="hover:text-gray-900 capitalize">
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
            {/* Left Column - Product Images */}
            <div>
              {/* Main Image */}
              <div className="bg-gray-50 rounded-lg mb-4 overflow-hidden">
                <img
                  src={product.images?.[selectedImage] || '/api/placeholder/800/1000'}
                  alt={product.name}
                  className="w-full h-auto object-contain"
                  style={{ maxHeight: '700px' }}
                  onError={(e) => {
                    e.target.src = '/api/placeholder/800/1000'
                  }}
                />
              </div>

              {/* Thumbnails */}
              {product.images && product.images.length > 1 && (
                <div className="flex space-x-4 overflow-x-auto pb-2">
                  {product.images.map((image, index) => (
                    <button
                      key={index}
                      onClick={() => setSelectedImage(index)}
                      className={`flex-shrink-0 w-20 h-20 border rounded overflow-hidden transition-all ${
                        selectedImage === index 
                          ? 'border-black ring-1 ring-black' 
                          : 'border-gray-200 hover:border-gray-400'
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

            {/* Right Column - Product Details */}
            <div>
              {/* Product Title and Rating */}
              <div className="mb-6">
                <h1 className="text-3xl font-bold text-gray-900 mb-4">{product.name}</h1>
                <div className="flex items-center mb-4">
                  {renderStars(product.averageRating || 4.5)}
                </div>
              </div>

              {/* Price with Discount */}
              <div className="mb-8">
                <div className="flex items-center space-x-3 mb-2">
                  {hasActiveDiscount ? (
                    <>
                      <span className="text-3xl font-bold text-red-600">
                        ${currentPrice.toFixed(2)}
                      </span>
                      <span className="text-xl text-gray-400 line-through">
                        ${originalPrice.toFixed(2)}
                      </span>
                      <span className="text-sm font-medium text-red-600">
                        Save ${discountAmount.toFixed(2)}
                      </span>
                    </>
                  ) : (
                    <span className="text-3xl font-bold text-gray-900">
                      ${currentPrice.toFixed(2)}
                    </span>
                  )}
                </div>
                
                {/* Wishlist Button */}
                <button
                  onClick={handleAddToWishlist}
                  className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 transition-colors"
                >
                  {isInWishlist(product.id) ? (
                    <>
                      <svg className="w-5 h-5 text-red-500" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd" />
                      </svg>
                      <span>Added to Wish List</span>
                    </>
                  ) : (
                    <>
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                      </svg>
                      <span>Add to Wish List</span>
                    </>
                  )}
                </button>
              </div>

              {/* Color Selection */}
              <div className="mb-8">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Color: <span className="font-normal">Black</span></h3>
                <div className="flex space-x-3">
                  <div className="w-10 h-10 rounded-full bg-black border-2 border-black"></div>
                  <div className="w-10 h-10 rounded-full bg-gray-400 border-2 border-gray-300"></div>
                  <div className="w-10 h-10 rounded-full bg-blue-900 border-2 border-gray-300"></div>
                </div>
              </div>

              {/* Size Selection */}
              <div className="mb-8">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-lg font-semibold text-gray-900">
                    Size: <span className="font-normal">{selectedSize}</span>
                  </h3>
                  <button className="text-sm text-gray-600 hover:text-gray-900 underline">
                    View size guide
                  </button>
                </div>
                <div className="flex flex-wrap gap-3">
                  {sizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`w-14 h-14 flex items-center justify-center border rounded text-sm font-medium transition-all ${
                        selectedSize === size
                          ? 'border-black bg-black text-white'
                          : 'border-gray-300 text-gray-700 hover:border-gray-400'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              {/* Quantity and Add to Cart */}
              <div className="mb-8 space-y-4">
                {/* Add to Cart Button */}
                <button
                  onClick={handleAddToCart}
                  className="w-full h-14 px-8 bg-black text-white rounded font-medium text-lg hover:bg-gray-800 transition-colors"
                >
                  Add to Cart
                </button>

                {/* Find in Store Button */}
                <button className="w-full h-14 px-8 border-2 border-black text-black rounded font-medium text-lg hover:bg-gray-50 transition-colors">
                  Find in store
                </button>
              </div>

              {/* Shipping Info */}
              <div className="mb-8 p-4 bg-gray-50 rounded-lg">
                <p className="font-medium text-gray-900 mb-2">
                  Enjoy FREE express & Free Returns on orders over $35!
                </p>
                <p className="text-gray-600">
                  Kindly place your order by 6pm on December 22nd for expedited processing
                </p>
              </div>

              {/* Payment Methods */}
              <div className="mb-8">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Payment method</h3>
                <div className="flex items-center space-x-4">
                  <div className="px-4 py-2 bg-gray-100 rounded">
                    <span className="font-bold text-blue-900">VISA</span>
                  </div>
                  <div className="px-4 py-2 bg-gray-100 rounded">
                    <span className="font-bold text-blue-500">MasterCard</span>
                  </div>
                  <div className="px-4 py-2 bg-gray-100 rounded">
                    <span className="font-bold text-yellow-500">PayPal</span>
                  </div>
                </div>
                <button className="mt-2 text-sm text-gray-600 hover:text-gray-900 underline">
                  Learn more
                </button>
              </div>
            </div>
          </div>

          {/* Product Tabs */}
          <div className="mt-12 border-t pt-8">
            <div className="flex space-x-8 mb-8">
              <button
                onClick={() => setActiveTab('details')}
                className={`text-lg font-medium pb-2 ${
                  activeTab === 'details'
                    ? 'text-black border-b-2 border-black'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                Product Details
              </button>
              <button
                onClick={() => setActiveTab('care')}
                className={`text-lg font-medium pb-2 ${
                  activeTab === 'care'
                    ? 'text-black border-b-2 border-black'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                Care Guide
              </button>
              <button
                onClick={() => setActiveTab('reviews')}
                className={`text-lg font-medium pb-2 ${
                  activeTab === 'reviews'
                    ? 'text-black border-b-2 border-black'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                Reviews ({product.reviewCount || 0})
              </button>
            </div>

            {/* Tab Content */}
            <div className="prose max-w-none">
              {activeTab === 'details' && (
                <div className="space-y-6">
                  <p className="text-gray-700 leading-relaxed">
                    Step into a realm of unparalleled off-duty style with these grey acid wash joggers that effortlessly marry fashion with comfort. Crafted for those committed to style even on their days off, these joggers feature a chic drawstring waist and a wide leg cut. The distinctive acid wash adds a touch of urban edge, making these joggers a versatile choice for leisurely pursuits and relaxed outings. Elevate your casual wardrobe with the perfect blend of fashion-forward design and comfort-driven details, redefining off-duty elegance with every step.
                  </p>
                  <p className="text-gray-700 leading-relaxed">
                    Step into a realm of unparalleled off-duty style with these grey acid wash joggers that effortlessly marry fashion with comfort. Crafted for those committed to style even on their days off, these joggers feature a chic drawstring waist and a wide leg cut. The distinctive acid wash adds a touch of urban edge, making these joggers a versatile choice for leisurely pursuits and relaxed outings. Elevate your casual wardrobe with the perfect blend of fashion-forward design and comfort-driven details, redefining off-duty elegance with every step.
                  </p>
                </div>
              )}

              {activeTab === 'care' && (
                <div className="space-y-4">
                  <h3 className="text-xl font-semibold text-gray-900">Care Instructions</h3>
                  <ul className="list-disc pl-5 text-gray-700 space-y-2">
                    <li>Machine wash cold with like colors</li>
                    <li>Use mild detergent</li>
                    <li>Tumble dry low</li>
                    <li>Do not bleach</li>
                    <li>Iron on low heat if needed</li>
                  </ul>
                </div>
              )}

              {activeTab === 'reviews' && (
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">Customer Reviews</h3>
                  <div className="space-y-4">
                    {/* Sample Review */}
                    <div className="border-b pb-4">
                      <div className="flex items-center mb-2">
                        <div className="flex">
                          {[1, 2, 3, 4, 5].map((star) => (
                            <svg
                              key={star}
                              className="w-4 h-4 text-yellow-400"
                              fill="currentColor"
                              viewBox="0 0 20 20"
                            >
                              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                            </svg>
                          ))}
                        </div>
                        <span className="ml-2 font-medium">John D.</span>
                      </div>
                      <p className="text-gray-700">Perfect fit and very comfortable! Love the material.</p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProductDetail