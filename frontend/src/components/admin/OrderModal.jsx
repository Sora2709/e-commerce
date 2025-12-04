import React, { useState, useEffect, useRef } from 'react'
import LoadingSpinner from './LoadingSpinner'

const OrderModal = ({ 
  order, 
  onClose, 
  getOrderStatus, 
  formatCurrency, 
  formatDate,
  onUpdateStatus 
}) => {
  const [updatingStatus, setUpdatingStatus] = useState(false)
  const [selectedStatus, setSelectedStatus] = useState('')
  const [isVisible, setIsVisible] = useState(false)
  const modalRef = useRef(null)

  useEffect(() => {
    setIsVisible(true)
    
    const handleEscape = (e) => {
      if (e.key === 'Escape') onClose()
    }

    document.addEventListener('keydown', handleEscape)
    
    // Focus the modal for accessibility
    setTimeout(() => {
      modalRef.current?.focus()
    }, 100)
    
    return () => document.removeEventListener('keydown', handleEscape)
  }, [onClose])

  const getStatusColor = (status) => {
    const colors = {
      pending: 'from-amber-500 to-yellow-500',
      confirmed: 'from-blue-500 to-cyan-500',
      processing: 'from-purple-500 to-violet-500',
      shipped: 'from-indigo-500 to-blue-500',
      delivered: 'from-emerald-500 to-green-500',
      cancelled: 'from-red-500 to-pink-500'
    }
    return colors[status] || 'from-gray-500 to-gray-600'
  }

  const getStatusBgColor = (status) => {
    const colors = {
      pending: 'bg-gradient-to-r from-amber-50 to-yellow-50 text-amber-700 border-amber-200',
      confirmed: 'bg-gradient-to-r from-blue-50 to-cyan-50 text-blue-700 border-blue-200',
      processing: 'bg-gradient-to-r from-purple-50 to-violet-50 text-purple-700 border-purple-200',
      shipped: 'bg-gradient-to-r from-indigo-50 to-blue-50 text-indigo-700 border-indigo-200',
      delivered: 'bg-gradient-to-r from-emerald-50 to-green-50 text-emerald-700 border-emerald-200',
      cancelled: 'bg-gradient-to-r from-red-50 to-pink-50 text-red-700 border-red-200'
    }
    return colors[status] || 'bg-gradient-to-r from-gray-50 to-gray-100 text-gray-700 border-gray-200'
  }

  const status = getOrderStatus(order)

  const statusOptions = [
    { value: 'pending', label: 'Pending', description: 'Order has been placed' },
    { value: 'confirmed', label: 'Confirmed', description: 'Payment confirmed' },
    { value: 'processing', label: 'Processing', description: 'Preparing for shipment' },
    { value: 'shipped', label: 'Shipped', description: 'Order is on the way' },
    { value: 'delivered', label: 'Delivered', description: 'Order delivered successfully' },
    { value: 'cancelled', label: 'Cancelled', description: 'Order has been cancelled' }
  ]

  const handleStatusUpdate = async () => {
    if (!selectedStatus || selectedStatus === status) return
    
    try {
      setUpdatingStatus(true)
      await onUpdateStatus(order._id, selectedStatus)
      setSelectedStatus('')
    } catch (error) {
      console.error('Failed to update status:', error)
    } finally {
      setUpdatingStatus(false)
    }
  }

  const customerName = order.customerInfo?.name || order.user?.name || 'N/A'
  const customerEmail = order.customerInfo?.email || order.user?.email || 'N/A'
  const itemsCount = order.orderItems?.length || 0

  return (
    <div 
      className={`fixed inset-0 z-[100] overflow-y-auto transition-all duration-300 ${
        isVisible ? 'opacity-100' : 'opacity-0'
      }`}
      role="dialog"
      aria-modal="true"
      aria-labelledby="order-modal-title"
      onClick={onClose}
    >
      {/* Backdrop with blur */}
      <div 
        className={`fixed inset-0 bg-black/60 backdrop-blur-sm transition-all duration-300 ${
          isVisible ? 'opacity-100' : 'opacity-0'
        }`}
      />
      
      {/* Modal Content */}
      <div className="flex min-h-screen items-center justify-center p-4 sm:p-6">
        <div 
          ref={modalRef}
          tabIndex="-1"
          className={`relative bg-white rounded-2xl shadow-2xl max-w-6xl w-full max-h-[90vh] overflow-hidden transform transition-all duration-300 ${
            isVisible 
              ? 'translate-y-0 opacity-100 scale-100' 
              : 'translate-y-4 opacity-0 scale-95'
          }`}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="sticky top-0 z-10 bg-gradient-to-r from-blue-600 to-purple-600 text-white p-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-white/20 rounded-xl backdrop-blur-sm">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h3.75M9 15h3.75M9 18h3.75m3 .75H18a2.25 2.25 0 002.25-2.25V6.108c0-1.135-.845-2.098-1.976-2.192a48.424 48.424 0 00-1.123-.08m-5.801 0c-.065.21-.1.433-.1.664 0 .414.336.75.75.75h4.5a.75.75 0 00.75-.75 2.25 2.25 0 00-.1-.664m-5.801 0A2.251 2.251 0 0113.5 2.25H15c1.012 0 1.867.668 2.15 1.586m-5.801 0c-.376.023-.75.05-1.124.08C9.095 4.01 8.25 4.973 8.25 6.108V8.25m0 0H4.875c-.621 0-1.125.504-1.125 1.125v11.25c0 .621.504 1.125 1.125 1.125h9.75c.621 0 1.125-.504 1.125-1.125V9.375c0-.621-.504-1.125-1.125-1.125H8.25z" />
                  </svg>
                </div>
                <div>
                  <h3 id="order-modal-title" className="text-2xl font-bold tracking-tight">
                    Order Details
                  </h3>
                  <p className="text-blue-100/80 mt-1 text-sm">
                    Order #{order._id?.slice(-8).toUpperCase()} • {itemsCount} item{itemsCount !== 1 ? 's' : ''}
                  </p>
                </div>
              </div>
              <button
                onClick={onClose}
                className="p-2 text-white/80 hover:text-white hover:bg-white/10 rounded-xl transition-all duration-200 group"
                aria-label="Close modal"
              >
                <svg className="w-6 h-6 group-hover:rotate-90 transition-transform duration-200" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
          </div>

          {/* Content */}
          <div className="p-6 overflow-y-auto max-h-[calc(90vh-80px)]">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Left Column */}
              <div className="lg:col-span-1 space-y-6">
                {/* Customer Card */}
                <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm hover:shadow-md transition-all duration-300 group">
                  <div className="flex items-center space-x-3 mb-6">
                    <div className="p-2 bg-gradient-to-r from-blue-50 to-blue-100 rounded-lg">
                      <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
                      </svg>
                    </div>
                    <h4 className="text-lg font-semibold text-gray-900">Customer Information</h4>
                  </div>
                  
                  <div className="space-y-5">
                    <div className="flex items-center space-x-3 group/item">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-white font-semibold group-hover/item:scale-105 transition-transform duration-200">
                        {customerName.charAt(0).toUpperCase()}
                      </div>
                      <div>
                        <p className="font-semibold text-gray-900 group-hover/item:text-blue-600 transition-colors duration-200">
                          {customerName}
                        </p>
                        <p className="text-sm text-gray-500">{customerEmail}</p>
                      </div>
                    </div>
                    
                    <div className="space-y-3">
                      <div className="flex items-center space-x-2">
                        <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
                        </svg>
                        <div>
                          <p className="text-sm font-medium text-gray-700">Phone</p>
                          <p className="font-semibold text-gray-900">
                            {order.customerInfo?.phone || 'Not provided'}
                          </p>
                        </div>
                      </div>
                      
                      <div className="flex items-center space-x-2">
                        <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5" />
                        </svg>
                        <div>
                          <p className="text-sm font-medium text-gray-700">Order Date</p>
                          <p className="font-semibold text-gray-900">
                            {formatDate ? formatDate(order.createdAt) : new Date(order.createdAt).toLocaleDateString()}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Status Card */}
                <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm hover:shadow-md transition-all duration-300">
                  <div className="flex items-center space-x-3 mb-6">
                    <div className="p-2 bg-gradient-to-r from-emerald-50 to-green-100 rounded-lg">
                      <svg className="w-5 h-5 text-emerald-600" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                    <h4 className="text-lg font-semibold text-gray-900">Order Status</h4>
                  </div>
                  
                  <div className="space-y-6">
                    {/* Current Status */}
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium text-gray-700">Current Status</span>
                        <span className="text-xs text-gray-500">
                          Since {formatDate ? formatDate(order.createdAt) : new Date(order.createdAt).toLocaleDateString()}
                        </span>
                      </div>
                      <div className="flex items-center space-x-2 group/status">
                        <div className={`w-2 h-2 rounded-full bg-gradient-to-r ${getStatusColor(status)} group-hover/status:scale-125 transition-transform duration-200`}></div>
                        <span className={`inline-flex items-center px-4 py-2 rounded-full font-semibold ${getStatusBgColor(status)} group-hover/status:shadow-sm transition-all duration-200`}>
                          {status.charAt(0).toUpperCase() + status.slice(1)}
                        </span>
                      </div>
                      {order.paidAt && (
                        <div className="flex items-center text-sm text-emerald-600 font-medium mt-2">
                          <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
                          </svg>
                          Paid on {formatDate ? formatDate(order.paidAt) : new Date(order.paidAt).toLocaleDateString()}
                        </div>
                      )}
                    </div>

                    {/* Status Update */}
                    <div className="space-y-3">
                      <label className="block text-sm font-semibold text-gray-700">
                        Update Status
                      </label>
                      <div className="space-y-3">
                        <select
                          value={selectedStatus}
                          onChange={(e) => setSelectedStatus(e.target.value)}
                          disabled={updatingStatus}
                          className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 hover:border-gray-400 transition-colors duration-200 disabled:opacity-50"
                        >
                          <option value="">Select new status</option>
                          {statusOptions.map(option => (
                            <option 
                              key={option.value} 
                              value={option.value}
                              disabled={option.value === status}
                            >
                              {option.label}
                            </option>
                          ))}
                        </select>
                        <button
                          onClick={handleStatusUpdate}
                          disabled={!selectedStatus || selectedStatus === status || updatingStatus}
                          className={`w-full py-2.5 px-4 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg font-medium transition-all duration-200 
                            hover:from-blue-700 hover:to-blue-800 hover:shadow-md 
                            disabled:opacity-50 disabled:cursor-not-allowed 
                            active:scale-95 flex items-center justify-center space-x-2`}
                        >
                          {updatingStatus ? (
                            <>
                              <LoadingSpinner size="xs" variant="light" />
                              <span>Updating...</span>
                            </>
                          ) : (
                            <>
                              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                              </svg>
                              <span>Update Status</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column */}
              <div className="lg:col-span-2 space-y-6">
                {/* Order Items */}
                <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                  <div className="bg-gradient-to-r from-gray-50 to-gray-100 px-6 py-4 border-b border-gray-100">
                    <div className="flex items-center justify-between">
                      <h4 className="text-lg font-semibold text-gray-900">Order Items</h4>
                      <span className="text-sm font-medium text-gray-500">{itemsCount} item{itemsCount !== 1 ? 's' : ''}</span>
                    </div>
                  </div>
                  
                  <div className="divide-y divide-gray-100">
                    {order.orderItems?.map((item, index) => (
                      <div key={index} className="p-6 flex items-center justify-between hover:bg-gray-50/50 transition-all duration-200 group">
                        <div className="flex items-center space-x-4">
                          <div className="relative">
                            <img
                              src={item.image || 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=80&h=80&fit=crop'}
                              alt={item.name}
                              className="w-16 h-16 object-cover rounded-xl bg-gray-100 group-hover:scale-105 transition-transform duration-200 shadow-sm"
                            />
                            <div className="absolute -top-2 -right-2 w-6 h-6 bg-gradient-to-r from-blue-500 to-purple-500 text-white text-xs rounded-full flex items-center justify-center font-bold shadow-md">
                              {item.quantity}
                            </div>
                          </div>
                          <div className="min-w-0">
                            <p className="font-semibold text-gray-900 truncate group-hover:text-blue-600 transition-colors duration-200">
                              {item.name}
                            </p>
                            <p className="text-sm text-gray-500 mt-1">SKU: {item.product || 'N/A'}</p>
                            <p className="text-xs text-gray-500 mt-0.5">Unit Price: {formatCurrency(item.price)}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="font-bold text-gray-900 text-lg group-hover:scale-105 transition-transform duration-200 inline-block">
                            {formatCurrency(item.price * item.quantity)}
                          </p>
                          <p className="text-sm text-gray-500">
                            {item.quantity} × {formatCurrency(item.price)}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Order Summary */}
                <div className="bg-gradient-to-r from-gray-50 to-white rounded-2xl border border-gray-100 p-6 shadow-sm">
                  <div className="flex items-center space-x-3 mb-6">
                    <div className="p-2 bg-gradient-to-r from-purple-50 to-pink-100 rounded-lg">
                      <svg className="w-5 h-5 text-purple-600" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 18.75a60.07 60.07 0 0115.797 2.101c.727.198 1.453-.342 1.453-1.096V18.75M3.75 4.5v.75A.75.75 0 013 6h-.75m0 0v-.375c0-.621.504-1.125 1.125-1.125H20.25M2.25 6v9m18-10.5v.75c0 .414.336.75.75.75h.75m-1.5-1.5h.375c.621 0 1.125.504 1.125 1.125v9.75c0 .621-.504 1.125-1.125 1.125h-.375m1.5-1.5H21a.75.75 0 00-.75.75v.75m0 0H3.75m0 0h-.375a1.125 1.125 0 01-1.125-1.125V15m1.5 1.5v-.75A.75.75 0 003 15h-.75M15 10.5a3 3 0 11-6 0 3 3 0 016 0zm3 0h.008v.008H18V10.5zm-12 0h.008v.008H6V10.5z" />
                      </svg>
                    </div>
                    <h4 className="text-lg font-semibold text-gray-900">Order Summary</h4>
                  </div>
                  
                  <div className="space-y-3">
                    <div className="flex justify-between items-center py-2 group/item">
                      <span className="text-gray-600 group-hover/item:text-gray-900 transition-colors duration-200">Subtotal</span>
                      <span className="font-medium text-gray-900">{formatCurrency(order.itemsPrice || 0)}</span>
                    </div>
                    
                    <div className="flex justify-between items-center py-2 group/item">
                      <span className="text-gray-600 group-hover/item:text-gray-900 transition-colors duration-200">Shipping</span>
                      <span className="font-medium text-gray-900">{formatCurrency(order.shippingPrice || 0)}</span>
                    </div>
                    
                    <div className="flex justify-between items-center py-2 group/item">
                      <span className="text-gray-600 group-hover/item:text-gray-900 transition-colors duration-200">Tax</span>
                      <span className="font-medium text-gray-900">{formatCurrency(order.taxPrice || 0)}</span>
                    </div>
                    
                    <div className="flex justify-between items-center py-2 border-t border-gray-200 pt-4 group/item">
                      <span className="text-gray-600 group-hover/item:text-gray-900 transition-colors duration-200">Discount</span>
                      <span className="font-medium text-red-600">-{formatCurrency(order.discount || 0)}</span>
                    </div>
                    
                    <div className="flex justify-between items-center py-2 border-t border-gray-200 pt-4 group/item">
                      <span className="text-lg font-bold text-gray-900">Total Amount</span>
                      <span className="text-2xl font-bold text-gray-900 group-hover/item:scale-105 transition-transform duration-200 inline-block">
                        {formatCurrency(order.totalPrice || 0)}
                      </span>
                    </div>
                  </div>

                  {/* Payment & Shipping */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6 pt-6 border-t border-gray-200">
                    {/* Payment Information */}
                    {order.paymentMethod && (
                      <div className="space-y-3">
                        <div className="flex items-center space-x-2">
                          <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 8.25h19.5M2.25 9h19.5m-16.5 5.25h6m-6 2.25h3m-3.75 3h15a2.25 2.25 0 002.25-2.25V6.75A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25v10.5A2.25 2.25 0 004.5 19.5z" />
                          </svg>
                          <span className="font-semibold text-gray-900">Payment Information</span>
                        </div>
                        <div className="bg-gradient-to-r from-gray-50 to-white rounded-lg p-4 border border-gray-100">
                          <p className="font-medium text-gray-900">{order.paymentMethod}</p>
                          <div className="flex items-center justify-between mt-2">
                            <span className="text-sm text-gray-500">Payment status</span>
                            <span className={`px-2.5 py-1 text-xs font-semibold rounded-full ${
                              order.isPaid 
                                ? 'bg-gradient-to-r from-emerald-50 to-green-50 text-emerald-700 border-emerald-200'
                                : 'bg-gradient-to-r from-amber-50 to-yellow-50 text-amber-700 border-amber-200'
                            } border`}>
                              {order.isPaid ? 'Paid' : 'Pending'}
                            </span>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Shipping Address */}
                    {order.shippingAddress && (
                      <div className="space-y-3">
                        <div className="flex items-center space-x-2">
                          <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                            <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                          </svg>
                          <span className="font-semibold text-gray-900">Shipping Address</span>
                        </div>
                        <div className="bg-gradient-to-r from-gray-50 to-white rounded-lg p-4 border border-gray-100">
                          <p className="font-medium text-gray-900">
                            {order.shippingAddress.address}, {order.shippingAddress.city}
                          </p>
                          <p className="text-gray-600 text-sm mt-1">
                            {order.shippingAddress.postalCode}, {order.shippingAddress.country}
                          </p>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Decorative Elements */}
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 to-purple-500" />
          <div className="absolute -top-12 -right-12 w-24 h-24 rounded-full bg-gradient-to-br from-blue-500/10 to-purple-500/10 blur-xl" />
          <div className="absolute -bottom-12 -left-12 w-24 h-24 rounded-full bg-gradient-to-br from-blue-500/10 to-purple-500/10 blur-xl" />
        </div>
      </div>
    </div>
  )
}

export default OrderModal