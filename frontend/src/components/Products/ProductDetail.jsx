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
  const { addToWishlist, isInWishlist, removeFromWishlist } = useWishlist()
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [selectedImage, setSelectedImage] = useState(0)
  const [quantity, setQuantity] = useState(1)
  const [selectedSize, setSelectedSize] = useState('8')
  const [selectedColor, setSelectedColor] = useState('Black')
  const [activeTab, setActiveTab] = useState('details')

  // Sample sizes and colors
  const sizes = ['8', '10', '12', '14', '16', '18', '20', '22']
  const colors = [
    { name: 'Black', value: '#000000' },
    { name: 'Grey', value: '#808080' },
    { name: 'Navy', value: '#000080' }
  ]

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
    return 200.00 // Discounted price from image
  }

  const originalPrice = 215.00 // Original price from image
  const currentPrice = calculateCurrentPrice()
  const discountPercentage = Math.round(((originalPrice - currentPrice) / originalPrice) * 100)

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
        <span className="ml-2 text-gray-600">4.5 (212 reviews)</span>
      </div>
    )
  }

  const handleAddToCart = () => {
    if (!product) return
    
    const cartItem = {
      ...product,
      selectedSize,
      selectedColor,
      quantity,
      price: currentPrice
    }
    
    addToCart(cartItem)
    toast.success(`Added ${quantity} ${quantity === 1 ? 'item' : 'items'} to cart!`)
  }

  const handleBuyNow = () => {
    handleAddToCart()
    navigate('/cart')
  }

  const handleWishlistToggle = () => {
    if (!product) return
    
    if (isInWishlist(product.id)) {
      removeFromWishlist(product.id)
      toast.success('Removed from wishlist')
    } else {
      addToWishlist(product)
      toast.success('Added to wishlist')
    }
  }

  const isInWishlistStatus = product ? isInWishlist(product.id) : false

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
            <Link to="/products/clothing" className="hover:text-gray-900">Clothing</Link>
            <span className="mx-2">/</span>
            <Link to="/products/clothing/pants" className="hover:text-gray-900">Pants</Link>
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
                  src={product.images?.[selectedImage] || '/api/placeholder/800/800'}
                  alt={product.name}
                  className="w-full h-auto object-contain"
                  style={{ maxHeight: '600px' }}
                  onError={(e) => {
                    e.target.src = '/api/placeholder/800/800'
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
              <div className="mb-4">
                <h1 className="text-3xl font-bold text-gray-900 mb-2">{product.name || "Grey Acid Wash Wide Leg Jogger"}</h1>
                <div className="flex items-center mb-4">
                  {renderStars(4.5)}
                </div>
              </div>

              {/* Price Display with Discount */}
              <div className="mb-6">
                <div className="flex items-center space-x-3 mb-2">
                  <span className="text-3xl font-bold text-gray-900">
                    $ {currentPrice.toFixed(2)}
                  </span>
                  <span className="text-xl text-gray-400 line-through">
                    $ {originalPrice.toFixed(2)}
                  </span>
                  <span className="bg-red-100 text-red-700 px-2 py-1 rounded text-sm font-medium">
                    Save {discountPercentage}%
                  </span>
                </div>
                
                {/* Add to Wishlist Button */}
                <button
                  onClick={handleWishlistToggle}
                  className="text-gray-600 hover:text-red-500 transition-colors flex items-center text-sm mb-6"
                >
                  {isInWishlistStatus ? (
                    <>
                      <svg className="w-5 h-5 text-red-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd" />
                      </svg>
                      Remove from Wish List
                    </>
                  ) : (
                    <>
                      <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                      </svg>
                      Add to Wish List
                    </>
                  )}
                </button>
              </div>

              {/* Color Selection */}
              <div className="mb-6">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-lg font-semibold text-gray-900">Color: {selectedColor}</h3>
                </div>
                <div className="flex flex-wrap gap-3">
                  {colors.map((color) => (
                    <button
                      key={color.value}
                      onClick={() => setSelectedColor(color.name)}
                      className={`w-10 h-10 rounded-full border-2 transition-all ${
                        selectedColor === color.name
                          ? 'border-black ring-2 ring-offset-2 ring-black'
                          : 'border-gray-300 hover:border-gray-400'
                      }`}
                      style={{ backgroundColor: color.value }}
                      title={color.name}
                    />
                  ))}
                </div>
              </div>

              {/* Size Selection */}
              <div className="mb-8">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-lg font-semibold text-gray-900">Size: {selectedSize}</h3>
                  <button className="text-sm text-gray-600 hover:text-gray-900 underline">
                    View size guide
                  </button>
                </div>
                <div className="flex flex-wrap gap-3">
                  {sizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`w-12 h-12 flex items-center justify-center border rounded text-sm font-medium transition-all ${
                        selectedSize === size
                          ? 'border-black bg-black text-white'
                          : 'border-gray-300 text-gray-700 hover:border-gray-400 hover:bg-gray-50'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              {/* Quantity and Add to Cart */}
              <div className="mb-8">
                <div className="flex items-center space-x-4 mb-4">
                  {/* Quantity Selector */}
                  <div className="flex items-center border border-gray-300 rounded">
                    <button
                      onClick={() => setQuantity(prev => Math.max(1, prev - 1))}
                      disabled={quantity <= 1}
                      className={`w-12 h-12 flex items-center justify-center ${
                        quantity <= 1
                          ? 'text-gray-400 cursor-not-allowed'
                          : 'text-gray-700 hover:bg-gray-50'
                      }`}
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18 12H6" />
                      </svg>
                    </button>
                    
                    <span className="w-12 h-12 flex items-center justify-center border-x border-gray-300 text-gray-900 font-medium">
                      {quantity}
                    </span>
                    
                    <button
                      onClick={() => setQuantity(prev => prev + 1)}
                      className="w-12 h-12 flex items-center justify-center text-gray-700 hover:bg-gray-50"
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                      </svg>
                    </button>
                  </div>

                  {/* Add to Cart Button */}
                  <button
                    onClick={handleAddToCart}
                    className="flex-1 h-12 px-8 rounded font-medium text-lg bg-black text-white hover:bg-gray-800 transition-colors"
                  >
                    Add to Cart
                  </button>
                </div>

                {/* Find in Store Button */}
                <button className="w-full h-12 mb-6 px-8 rounded font-medium text-lg border border-black text-black hover:bg-gray-50 transition-colors">
                  Find in store
                </button>

                {/* Shipping Info */}
                <div className="bg-blue-50 border border-blue-100 rounded-lg p-4 mb-4">
                  <p className="text-blue-800 font-medium">
                    Enjoy FREE express & Free Returns on orders over £35!
                  </p>
                  <p className="text-blue-700 text-sm mt-1">
                    Kindly place your order by 6pm on December 22nd for expedited processing
                  </p>
                </div>

                {/* Payment Methods */}
                <div className="mb-6">
                  <h4 className="font-medium text-gray-900 mb-3">Payment method</h4>
                  <div className="flex items-center space-x-4">
                    <div className="bg-gray-100 px-4 py-2 rounded">
                      <span className="font-semibold text-gray-700">VISA</span>
                    </div>
                    <button className="text-sm text-gray-600 hover:text-gray-900 underline">
                      Learn more
                    </button>
                  </div>
                </div>
              </div>

              {/* Product Tabs */}
              <div className="border-t pt-8">
                <div className="flex border-b mb-6">
                  <button
                    onClick={() => setActiveTab('details')}
                    className={`px-4 py-2 font-medium ${activeTab === 'details' ? 'text-black border-b-2 border-black' : 'text-gray-600 hover:text-gray-900'}`}
                  >
                    Product Details
                  </button>
                  <button
                    onClick={() => setActiveTab('care')}
                    className={`px-4 py-2 font-medium ${activeTab === 'care' ? 'text-black border-b-2 border-black' : 'text-gray-600 hover:text-gray-900'}`}
                  >
                    Care Guide
                  </button>
                  <button
                    onClick={() => setActiveTab('reviews')}
                    className={`px-4 py-2 font-medium ${activeTab === 'reviews' ? 'text-black border-b-2 border-black' : 'text-gray-600 hover:text-gray-900'}`}
                  >
                    Reviews
                  </button>
                </div>

                {/* Tab Content */}
                {activeTab === 'details' && (
                  <div className="text-gray-700 leading-relaxed">
                    <p className="mb-4">
                      Step into a realm of unparalleled off-duty style with these grey acid wash joggers that effortlessly marry fashion with comfort. Crafted for those committed to style even on their days off, these joggers feature a chic drawstring waist and a wide leg cut. The distinctive acid wash adds a touch of urban edge, making these joggers a versatile choice for leisurely pursuits and relaxed outings.
                    </p>
                    <p>
                      Elevate your casual wardrobe with the perfect blend of fashion-forward design and comfort-driven details, redefining off-duty elegance with every step.
                    </p>
                  </div>
                )}

                {activeTab === 'care' && (
                  <div className="text-gray-700">
                    <p>Care instructions will appear here.</p>
                  </div>
                )}

                {activeTab === 'reviews' && (
                  <div className="text-gray-700">
                    <p>Customer reviews will appear here.</p>
                  </div>
                )}
              </div>

              {/* Features */}
              <div className="mt-8 pt-8 border-t">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="flex items-start space-x-3">
                    <div className="text-gray-900 mt-0.5">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-medium text-gray-900">Free Shipping</h4>
                      <p className="text-sm text-gray-600 mt-1">On orders over $50</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-3">
                    <div className="text-gray-900 mt-0.5">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-medium text-gray-900">30-Day Returns</h4>
                      <p className="text-sm text-gray-600 mt-1">Easy return policy</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-3">
                    <div className="text-gray-900 mt-0.5">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-medium text-gray-900">Secure Payment</h4>
                      <p className="text-sm text-gray-600 mt-1">100% secure transactions</p>
                    </div>
                  </div>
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