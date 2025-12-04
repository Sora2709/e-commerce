import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { useAuth } from '../context/AuthContext'
import { orderService } from '../services/orderService'
import toast from 'react-hot-toast'

// Import icons and images
import QRCodeImage from '../assets/qr-code.png'
import { 
  CreditCard, 
  QrCode, 
  Lock, 
  Shield, 
  Truck, 
  Package,
  CheckCircle,
  AlertCircle,
  ChevronRight,
  X,
  Sparkles,
  Clock,
  ShieldCheck,
  Globe,
  MapPin,
  Building,
  FileText,
  Smartphone
} from 'lucide-react'

const Checkout = () => {
  const { cart, getCartTotal, clearCart } = useCart()
  const { user } = useAuth()
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)
  const [paymentMethod, setPaymentMethod] = useState('card')
  const [shippingAddress, setShippingAddress] = useState({
    address: '',
    city: '',
    postalCode: '',
    country: '',
  })
  const [cardDetails, setCardDetails] = useState({
    cardNumber: '',
    expiryDate: '',
    cvv: '',
    nameOnCard: ''
  })
  const [activeStep, setActiveStep] = useState(1)

  const steps = [
    { id: 1, name: 'Information', description: 'Shipping details' },
    { id: 2, name: 'Payment', description: 'Payment method' },
    { id: 3, name: 'Review', description: 'Order review' }
  ]

  const formatCardNumber = (value) => {
    const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '')
    const matches = v.match(/\d{4,16}/g)
    const match = (matches && matches[0]) || ''
    const parts = []
    
    for (let i = 0; i < match.length; i += 4) {
      parts.push(match.substring(i, i + 4))
    }
    
    if (parts.length) {
      return parts.join(' ')
    }
    return value
  }

  const formatExpiryDate = (value) => {
    const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '')
    if (v.length >= 2) {
      return `${v.substring(0, 2)}/${v.substring(2, 4)}`
    }
    return v
  }

  const validateCardDetails = () => {
    if (!cardDetails.cardNumber || cardDetails.cardNumber.replace(/\s/g, '').length !== 16) {
      toast.error('Please enter a valid 16-digit card number')
      return false
    }
    
    if (!cardDetails.expiryDate || !cardDetails.expiryDate.includes('/')) {
      toast.error('Please enter a valid expiry date (MM/YY)')
      return false
    }
    
    if (!cardDetails.cvv || cardDetails.cvv.length !== 3) {
      toast.error('Please enter a valid 3-digit CVV')
      return false
    }
    
    if (!cardDetails.nameOnCard) {
      toast.error('Please enter the name on card')
      return false
    }
    
    return true
  }

  const processCardPayment = async () => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({ success: true, transactionId: 'TXN_' + Date.now() })
      }, 2000)
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (!shippingAddress.address || !shippingAddress.city || !shippingAddress.postalCode || !shippingAddress.country) {
      toast.error('Please fill in all shipping address fields')
      return
    }

    if (paymentMethod === 'card' && !validateCardDetails()) {
      return
    }

    setLoading(true)

    try {
      const orderItems = cart.items.map(item => ({
        product: item._id,
        name: item.name,
        image: item.image,
        price: item.price,
        quantity: item.quantity
      }))

      let paymentResult = null

      if (paymentMethod === 'card') {
        paymentResult = await processCardPayment()
        if (!paymentResult.success) {
          throw new Error('Card payment failed. Please try again.')
        }
      }

      const orderData = {
        orderItems,
        shippingAddress,
        paymentMethod,
        itemsPrice: getCartTotal(),
        taxPrice: getCartTotal() * 0.08,
        shippingPrice: getCartTotal() > 50 ? 0 : 5.99,
        totalPrice: getCartTotal() + (getCartTotal() > 50 ? getCartTotal() * 0.08 : getCartTotal() * 0.08 + 5.99),
        paymentResult: paymentMethod === 'card' ? paymentResult : undefined
      }

      const order = await orderService.createOrder(orderData, user.token)
      
      if (paymentMethod === 'qr') {
        toast.success('Order created! Please complete QR payment to confirm your order.')
        setTimeout(() => {
          clearCart()
          navigate('/order-success', { 
            state: { 
              orderId: order._id,
              paymentPending: true 
            }
          })
        }, 2000)
      } else {
        clearCart()
        toast.success('Order placed successfully!')
        navigate('/order-success', { 
          state: { 
            orderId: order._id,
            transactionId: paymentResult?.transactionId
          }
        })
      }
    } catch (error) {
      console.error('Order error:', error)
      toast.error(error.message || 'Failed to place order. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  if (cart.items.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-gray-50 via-white to-white pt-32 pb-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
          <div className="max-w-md mx-auto text-center">
            <div className="w-20 h-20 mx-auto mb-6 bg-gradient-to-br from-gray-100 to-gray-200 rounded-2xl flex items-center justify-center">
              <Package className="w-10 h-10 text-gray-600" />
            </div>
            <h2 className="text-3xl font-bold text-gray-900 mb-3">Your Cart is Empty</h2>
            <p className="text-gray-600 mb-8 text-lg">Add some amazing products to your cart before checkout.</p>
            <button
              onClick={() => navigate('/products')}
              className="group inline-flex items-center justify-center px-8 py-3.5 text-base font-medium text-white bg-gradient-to-r from-gray-900 to-gray-800 hover:from-gray-800 hover:to-gray-700 rounded-xl transition-all duration-300 hover:scale-[1.02] shadow-lg hover:shadow-xl"
            >
              Continue Shopping
              <ChevronRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 via-white to-white pt-32 pb-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        {/* Header */}
        <div className="mb-16">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-3">Checkout</h1>
              <p className="text-lg text-gray-600">Complete your purchase securely</p>
            </div>
            <button
              onClick={() => navigate(-1)}
              className="p-3 hover:bg-gray-100 rounded-2xl transition-colors"
            >
              <X className="w-5 h-5 text-gray-600" />
            </button>
          </div>

          {/* Progress Steps */}
          <div className="max-w-3xl">
            <div className="flex items-center justify-between mb-4">
              {steps.map((step, index) => (
                <React.Fragment key={step.id}>
                  <div className="flex flex-col items-center flex-1">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center mb-3 transition-all duration-300 ${
                      activeStep >= step.id 
                        ? 'bg-gradient-to-r from-gray-900 to-gray-800 text-white shadow-lg' 
                        : 'bg-gray-100 text-gray-400'
                    }`}>
                      {step.id}
                    </div>
                    <span className={`text-sm font-medium mb-1 ${
                      activeStep >= step.id ? 'text-gray-900' : 'text-gray-400'
                    }`}>
                      {step.name}
                    </span>
                    <span className="text-xs text-gray-500">{step.description}</span>
                  </div>
                  {index < steps.length - 1 && (
                    <div className={`flex-1 h-0.5 mx-4 ${
                      activeStep > step.id ? 'bg-gray-900' : 'bg-gray-200'
                    }`} />
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 sticky top-32">
              <h3 className="text-xl font-semibold text-gray-900 mb-6">Order Summary</h3>
              
              <div className="space-y-4 mb-8 max-h-80 overflow-y-auto pr-2">
                {cart.items.map((item) => (
                  <div key={item._id} className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-xl transition-colors">
                    <div className="flex items-center space-x-4">
                      <div className="relative">
                        <img
                          src={item.image || '/api/placeholder/60/60'}
                          alt={item.name}
                          className="w-16 h-16 object-cover rounded-xl border border-gray-200 bg-gray-100"
                          onError={(e) => {
                            e.target.src = '/api/placeholder/60/60'
                          }}
                        />
                        <div className="absolute -top-2 -right-2 bg-gradient-to-r from-gray-900 to-gray-800 text-white text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center shadow-sm">
                          {item.quantity}
                        </div>
                      </div>
                      <div>
                        <p className="font-medium text-gray-900 leading-tight">{item.name}</p>
                        <p className="text-gray-600 text-sm mt-1">${item.price.toFixed(2)} each</p>
                      </div>
                    </div>
                    <p className="font-semibold text-gray-900">
                      ${(item.price * item.quantity).toFixed(2)}
                    </p>
                  </div>
                ))}
              </div>

              {/* Price Breakdown */}
              <div className="space-y-3 border-t border-gray-200 pt-6">
                <div className="flex justify-between">
                  <span className="text-gray-600">Subtotal</span>
                  <span className="font-medium text-gray-900">${getCartTotal().toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Shipping</span>
                  <span className="font-medium text-gray-900">{getCartTotal() > 50 ? 'FREE' : '$5.99'}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Tax</span>
                  <span className="font-medium text-gray-900">${(getCartTotal() * 0.08).toFixed(2)}</span>
                </div>
                <div className="flex justify-between pt-4 border-t border-gray-200">
                  <span className="text-lg font-bold text-gray-900">Total</span>
                  <span className="text-lg font-bold text-gray-900">
                    $
                    {(
                      getCartTotal() + 
                      (getCartTotal() > 50 ? 0 : 5.99) + 
                      (getCartTotal() * 0.08)
                    ).toFixed(2)}
                  </span>
                </div>
              </div>

              {/* Security Badge */}
              <div className="mt-8 pt-6 border-t border-gray-200">
                <div className="flex items-center justify-center space-x-2">
                  <ShieldCheck className="w-4 h-4 text-green-600" />
                  <span className="text-sm text-gray-600">Secure checkout with 256-bit encryption</span>
                </div>
              </div>
            </div>
          </div>

          {/* Main Content - Forms */}
          <div className="lg:col-span-2">
            <div className="space-y-8">
              {/* Shipping Information */}
              <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-8">
                <div className="flex items-center mb-8">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl flex items-center justify-center mr-4">
                    <Truck className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-semibold text-gray-900">Shipping Information</h2>
                    <p className="text-gray-600 mt-1">Where should we deliver your order?</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-900 mb-2.5">
                      Address
                    </label>
                    <div className="relative">
                      <MapPin className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <input
                        type="text"
                        name="address"
                        value={shippingAddress.address}
                        onChange={(e) => setShippingAddress(prev => ({ ...prev, address: e.target.value }))}
                        required
                        className="w-full pl-12 pr-4 py-3.5 bg-white border border-gray-300 rounded-xl focus:ring-2 focus:ring-gray-900 focus:border-transparent transition-all placeholder:text-gray-400"
                        placeholder="Enter your complete address"
                      />
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-900 mb-2.5">
                      City
                    </label>
                    <div className="relative">
                      <Building className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <input
                        type="text"
                        name="city"
                        value={shippingAddress.city}
                        onChange={(e) => setShippingAddress(prev => ({ ...prev, city: e.target.value }))}
                        required
                        className="w-full pl-12 pr-4 py-3.5 bg-white border border-gray-300 rounded-xl focus:ring-2 focus:ring-gray-900 focus:border-transparent transition-all placeholder:text-gray-400"
                        placeholder="City"
                      />
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-900 mb-2.5">
                      Postal Code
                    </label>
                    <div className="relative">
                      <FileText className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <input
                        type="text"
                        name="postalCode"
                        value={shippingAddress.postalCode}
                        onChange={(e) => setShippingAddress(prev => ({ ...prev, postalCode: e.target.value }))}
                        required
                        className="w-full pl-12 pr-4 py-3.5 bg-white border border-gray-300 rounded-xl focus:ring-2 focus:ring-gray-900 focus:border-transparent transition-all placeholder:text-gray-400"
                        placeholder="Postal Code"
                      />
                    </div>
                  </div>
                  
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-900 mb-2.5">
                      Country
                    </label>
                    <div className="relative">
                      <Globe className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <input
                        type="text"
                        name="country"
                        value={shippingAddress.country}
                        onChange={(e) => setShippingAddress(prev => ({ ...prev, country: e.target.value }))}
                        required
                        className="w-full pl-12 pr-4 py-3.5 bg-white border border-gray-300 rounded-xl focus:ring-2 focus:ring-gray-900 focus:border-transparent transition-all placeholder:text-gray-400"
                        placeholder="Country"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Payment Method */}
              <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-8">
                <div className="flex items-center mb-8">
                  <div className="w-12 h-12 bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl flex items-center justify-center mr-4">
                    <CreditCard className="w-6 h-6 text-purple-600" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-semibold text-gray-900">Payment Method</h2>
                    <p className="text-gray-600 mt-1">Choose how you'd like to pay</p>
                  </div>
                </div>

                {/* Payment Options */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
                  <button
                    onClick={() => setPaymentMethod('card')}
                    className={`p-5 rounded-xl border-2 transition-all duration-300 ${
                      paymentMethod === 'card' 
                        ? 'border-gray-900 bg-gray-50 shadow-sm' 
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center">
                        <div className="w-10 h-10 bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg flex items-center justify-center mr-3">
                          <CreditCard className="w-5 h-5 text-blue-600" />
                        </div>
                        <span className="font-semibold text-gray-900">Card</span>
                      </div>
                      {paymentMethod === 'card' && (
                        <div className="w-6 h-6 bg-gray-900 rounded-full flex items-center justify-center">
                          <div className="w-2 h-2 bg-white rounded-full" />
                        </div>
                      )}
                    </div>
                    <p className="text-sm text-gray-600 text-left">Pay with credit or debit card</p>
                  </button>

                  <button
                    onClick={() => setPaymentMethod('qr')}
                    className={`p-5 rounded-xl border-2 transition-all duration-300 ${
                      paymentMethod === 'qr' 
                        ? 'border-gray-900 bg-gray-50 shadow-sm' 
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center">
                        <div className="w-10 h-10 bg-gradient-to-br from-green-50 to-green-100 rounded-lg flex items-center justify-center mr-3">
                          <QrCode className="w-5 h-5 text-green-600" />
                        </div>
                        <span className="font-semibold text-gray-900">QR Code</span>
                      </div>
                      {paymentMethod === 'qr' && (
                        <div className="w-6 h-6 bg-gray-900 rounded-full flex items-center justify-center">
                          <div className="w-2 h-2 bg-white rounded-full" />
                        </div>
                      )}
                    </div>
                    <p className="text-sm text-gray-600 text-left">Scan & pay via UPI or mobile banking</p>
                  </button>
                </div>

                {/* Card Details Form */}
                {paymentMethod === 'card' && (
                  <div className="border-t border-gray-200 pt-8">
                    <h3 className="text-lg font-semibold text-gray-900 mb-6">Card Details</h3>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-gray-900 mb-2.5">
                          Name on Card
                        </label>
                        <div className="relative">
                          <FileText className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                          <input
                            type="text"
                            name="nameOnCard"
                            value={cardDetails.nameOnCard}
                            onChange={(e) => setCardDetails(prev => ({ ...prev, nameOnCard: e.target.value }))}
                            required
                            className="w-full pl-12 pr-4 py-3.5 bg-white border border-gray-300 rounded-xl focus:ring-2 focus:ring-gray-900 focus:border-transparent transition-all placeholder:text-gray-400"
                            placeholder="John Doe"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-900 mb-2.5">
                          Card Number
                        </label>
                        <div className="relative">
                          <CreditCard className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                          <input
                            type="text"
                            name="cardNumber"
                            value={cardDetails.cardNumber}
                            onChange={(e) => {
                              const formatted = formatCardNumber(e.target.value)
                              setCardDetails(prev => ({ ...prev, cardNumber: formatted }))
                            }}
                            required
                            maxLength={19}
                            className="w-full pl-12 pr-4 py-3.5 bg-white border border-gray-300 rounded-xl focus:ring-2 focus:ring-gray-900 focus:border-transparent transition-all placeholder:text-gray-400"
                            placeholder="1234 5678 9012 3456"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-900 mb-2.5">
                          Expiry Date
                        </label>
                        <div className="relative">
                          <Clock className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                          <input
                            type="text"
                            name="expiryDate"
                            value={cardDetails.expiryDate}
                            onChange={(e) => {
                              const formatted = formatExpiryDate(e.target.value)
                              setCardDetails(prev => ({ ...prev, expiryDate: formatted }))
                            }}
                            required
                            maxLength={5}
                            className="w-full pl-12 pr-4 py-3.5 bg-white border border-gray-300 rounded-xl focus:ring-2 focus:ring-gray-900 focus:border-transparent transition-all placeholder:text-gray-400"
                            placeholder="MM/YY"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-900 mb-2.5">
                          CVV
                        </label>
                        <div className="relative">
                          <Lock className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                          <input
                            type="text"
                            name="cvv"
                            value={cardDetails.cvv}
                            onChange={(e) => setCardDetails(prev => ({ ...prev, cvv: e.target.value }))}
                            required
                            maxLength={3}
                            className="w-full pl-12 pr-4 py-3.5 bg-white border border-gray-300 rounded-xl focus:ring-2 focus:ring-gray-900 focus:border-transparent transition-all placeholder:text-gray-400"
                            placeholder="123"
                          />
                        </div>
                      </div>
                    </div>

                    {/* Security Notice */}
                    <div className="mt-8 bg-gradient-to-r from-green-50 to-emerald-50 border border-green-100 rounded-2xl p-6">
                      <div className="flex items-start">
                        <Shield className="w-6 h-6 text-green-600 mr-3 flex-shrink-0 mt-0.5" />
                        <div>
                          <p className="font-medium text-green-900">Your payment is secure</p>
                          <p className="text-sm text-green-700 mt-2">
                            We use bank-level encryption (256-bit SSL) to protect your payment information. 
                            Your full card details are never stored on our servers.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* QR Code Display */}
                {paymentMethod === 'qr' && (
                  <div className="border-t border-gray-200 pt-8">
                    <div className="text-center">
                      <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-green-50 to-green-100 rounded-2xl mb-6">
                        <QrCode className="w-8 h-8 text-green-600" />
                      </div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-3">Scan to Pay</h3>
                      <p className="text-gray-600 mb-8 max-w-md mx-auto">
                        Scan this QR code with your UPI or mobile banking app to complete payment
                      </p>

                      <div className="max-w-sm mx-auto bg-white border-2 border-gray-200 rounded-2xl p-8 mb-8">
                        <img 
                          src={QRCodeImage} 
                          alt="Payment QR Code"
                          className="w-full h-auto"
                        />
                      </div>

                      <div className="max-w-md mx-auto">
                        <div className="flex items-center justify-between mb-4 p-4 bg-gray-50 rounded-xl">
                          <span className="text-gray-600">Amount to Pay:</span>
                          <span className="text-xl font-bold text-gray-900">${getCartTotal().toFixed(2)}</span>
                        </div>
                        
                        <div className="bg-yellow-50 border border-yellow-100 rounded-2xl p-6">
                          <div className="flex items-start">
                            <AlertCircle className="w-6 h-6 text-yellow-600 mr-3 flex-shrink-0 mt-0.5" />
                            <div>
                              <p className="font-medium text-yellow-900">Important Notice</p>
                              <p className="text-sm text-yellow-700 mt-2">
                                Please click "Complete Purchase" after making the payment. 
                                Payment verification may take 2-3 minutes.
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Complete Purchase Button */}
              <div className="sticky bottom-0 bg-white border-t border-gray-200 py-6 -mx-8 px-8 mt-8">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600">Total Amount</p>
                    <p className="text-2xl font-bold text-gray-900">
                      $
                      {(
                        getCartTotal() + 
                        (getCartTotal() > 50 ? 0 : 5.99) + 
                        (getCartTotal() * 0.08)
                      ).toFixed(2)}
                    </p>
                  </div>
                  
                  <button
                    onClick={handleSubmit}
                    disabled={loading}
                    className="group relative px-10 py-4 text-base font-medium text-white bg-gradient-to-r from-gray-900 to-gray-800 hover:from-gray-800 hover:to-gray-700 rounded-xl transition-all duration-300 hover:scale-[1.02] shadow-lg hover:shadow-xl disabled:from-gray-400 disabled:to-gray-500 disabled:hover:scale-100 disabled:cursor-not-allowed"
                  >
                    {loading ? (
                      <div className="flex items-center">
                        <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        Processing Payment...
                      </div>
                    ) : (
                      <div className="flex items-center">
                        <Lock className="w-5 h-5 mr-3" />
                        Complete Purchase
                        <ChevronRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                      </div>
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Trust Indicators */}
        <div className="mt-16 pt-8 border-t border-gray-200">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
            <div className="text-center">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-3">
                <Shield className="w-6 h-6 text-blue-600" />
              </div>
              <p className="text-sm font-medium text-gray-900">256-bit SSL</p>
              <p className="text-xs text-gray-500 mt-1">Bank-level security</p>
            </div>
            
            <div className="text-center">
              <div className="w-12 h-12 bg-gradient-to-br from-green-50 to-green-100 rounded-2xl flex items-center justify-center mx-auto mb-3">
                <ShieldCheck className="w-6 h-6 text-green-600" />
              </div>
              <p className="text-sm font-medium text-gray-900">PCI DSS</p>
              <p className="text-xs text-gray-500 mt-1">Compliant</p>
            </div>
            
            <div className="text-center">
              <div className="w-12 h-12 bg-gradient-to-br from-purple-50 to-purple-100 rounded-2xl flex items-center justify-center mx-auto mb-3">
                <Lock className="w-6 h-6 text-purple-600" />
              </div>
              <p className="text-sm font-medium text-gray-900">Secure Checkout</p>
              <p className="text-xs text-gray-500 mt-1">No data stored</p>
            </div>
            
            <div className="text-center">
              <div className="w-12 h-12 bg-gradient-to-br from-amber-50 to-amber-100 rounded-2xl flex items-center justify-center mx-auto mb-3">
                <CheckCircle className="w-6 h-6 text-amber-600" />
              </div>
              <p className="text-sm font-medium text-gray-900">Money Back</p>
              <p className="text-xs text-gray-500 mt-1">30-day guarantee</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Checkout