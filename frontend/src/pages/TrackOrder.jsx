import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const TrackOrder = () => {
  const [trackingNumber, setTrackingNumber] = useState('');
  const [email, setEmail] = useState('');
  const [orderNumber, setOrderNumber] = useState('');
  const [trackingResult, setTrackingResult] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [recentOrders, setRecentOrders] = useState([]);
  const [activeTab, setActiveTab] = useState('track');
  const [hoveredOrder, setHoveredOrder] = useState(null);

  // Mock data for recent orders
  useEffect(() => {
    const mockOrders = [
      {
        id: 'ORD-20240115-001',
        date: '2024-01-15',
        status: 'delivered',
        total: '$129.99',
        items: 2,
        tracking: '9405503699300099141234'
      },
      {
        id: 'ORD-20240114-002',
        date: '2024-01-14',
        status: 'in_transit',
        total: '$89.99',
        items: 1,
        tracking: '9405503699300099141235'
      },
      {
        id: 'ORD-20240113-003',
        date: '2024-01-13',
        status: 'processing',
        total: '$249.99',
        items: 3,
        tracking: null
      }
    ];
    setRecentOrders(mockOrders);
  }, []);

  // SVG Icon Components with premium styling
  const PackageIcon = ({ className = "w-5 h-5", stroke = "currentColor" }) => (
    <svg className={className} fill="none" stroke={stroke} strokeWidth="1.5" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
    </svg>
  );

  const SearchIcon = () => (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
    </svg>
  );

  const ClockIcon = () => (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  );

  const MapPinIcon = () => (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
  );

  const TruckIcon = () => (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 17a2 2 0 11-4 0 2 2 0 014 0zM19 17a2 2 0 11-4 0 2 2 0 014 0z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h1m8-1a1 1 0 01-1 1H9m4-1V8a1 1 0 011-1h2.586a1 1 0 01.707.293l3.414 3.414a1 1 0 01.293.707V16a1 1 0 01-1 1h-1m-6-1a1 1 0 001 1h1M5 17a2 2 0 104 0m-4 0a2 2 0 114 0m6 0a2 2 0 104 0m-4 0a2 2 0 114 0" />
    </svg>
  );

  const CheckCircleIcon = () => (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
    </svg>
  );

  const ChevronRight = () => (
    <svg className="w-4 h-4 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
    </svg>
  );

  const CopyIcon = () => (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
    </svg>
  );

  const getStatusColor = (status) => {
    switch(status) {
      case 'delivered': return { text: 'text-emerald-600', bg: 'bg-emerald-50', border: 'border-emerald-200' };
      case 'in_transit': return { text: 'text-blue-600', bg: 'bg-blue-50', border: 'border-blue-200' };
      case 'processing': return { text: 'text-amber-600', bg: 'bg-amber-50', border: 'border-amber-200' };
      case 'pending': return { text: 'text-gray-600', bg: 'bg-gray-50', border: 'border-gray-200' };
      case 'cancelled': return { text: 'text-rose-600', bg: 'bg-rose-50', border: 'border-rose-200' };
      default: return { text: 'text-gray-600', bg: 'bg-gray-50', border: 'border-gray-200' };
    }
  };

  const getStatusText = (status) => {
    return status.replace('_', ' ').toUpperCase();
  };

  const mockTrackingData = {
    '9405503699300099141234': {
      orderNumber: 'ORD-20240115-001',
      status: 'delivered',
      estimatedDelivery: '2024-01-15',
      deliveredAt: '2024-01-15 14:30',
      carrier: 'USPS',
      service: 'Priority Mail',
      weight: '2.5 lbs',
      dimensions: '12 x 8 x 4 in',
      from: {
        name: 'TechStore Warehouse',
        address: '123 Commerce St, New York, NY 10001'
      },
      to: {
        name: 'John Doe',
        address: '456 Main St, Chicago, IL 60601'
      },
      history: [
        { timestamp: '2024-01-15 14:30', status: 'Delivered', location: 'Chicago, IL', description: 'Delivered to mailbox' },
        { timestamp: '2024-01-15 08:15', status: 'Out for Delivery', location: 'Chicago, IL', description: 'Package is out for delivery' },
        { timestamp: '2024-01-14 22:45', status: 'Arrived at Facility', location: 'Chicago Distribution Center', description: 'Arrived at destination facility' },
        { timestamp: '2024-01-14 15:20', status: 'In Transit', location: 'Indianapolis, IN', description: 'Departed from Indianapolis facility' },
        { timestamp: '2024-01-13 10:30', status: 'Shipped', location: 'New York, NY', description: 'Package accepted by carrier' },
        { timestamp: '2024-01-12 16:45', status: 'Label Created', location: 'New York, NY', description: 'Shipping label created' }
      ],
      progress: 100
    },
    '9405503699300099141235': {
      orderNumber: 'ORD-20240114-002',
      status: 'in_transit',
      estimatedDelivery: '2024-01-17',
      carrier: 'FedEx',
      service: 'Ground',
      weight: '1.2 lbs',
      dimensions: '8 x 6 x 2 in',
      from: {
        name: 'FashionHub Warehouse',
        address: '789 Fashion Ave, Los Angeles, CA 90001'
      },
      to: {
        name: 'Jane Smith',
        address: '321 Oak St, Miami, FL 33101'
      },
      history: [
        { timestamp: '2024-01-15 10:30', status: 'In Transit', location: 'Atlanta, GA', description: 'Departed from Atlanta facility' },
        { timestamp: '2024-01-14 18:15', status: 'Arrived at Facility', location: 'Atlanta, GA', description: 'Arrived at regional facility' },
        { timestamp: '2024-01-14 09:45', status: 'In Transit', location: 'Memphis, TN', description: 'Departed from Memphis hub' },
        { timestamp: '2024-01-13 22:30', status: 'Shipped', location: 'Los Angeles, CA', description: 'Package accepted by carrier' },
        { timestamp: '2024-01-13 14:20', status: 'Label Created', location: 'Los Angeles, CA', description: 'Shipping label created' }
      ],
      progress: 75
    }
  };

  const handleTrackByNumber = (e) => {
    e.preventDefault();
    if (trackingNumber.trim()) {
      setIsLoading(true);
      
      setTimeout(() => {
        const result = mockTrackingData[trackingNumber];
        if (result) {
          setTrackingResult(result);
        } else {
          setTrackingResult({
            error: true,
            message: 'Tracking number not found. Please check and try again.'
          });
        }
        setIsLoading(false);
      }, 1000);
    }
  };

  const handleTrackByOrder = (e) => {
    e.preventDefault();
    if (orderNumber.trim() && email.trim()) {
      setIsLoading(true);
      
      setTimeout(() => {
        const order = recentOrders.find(o => o.id === orderNumber);
        if (order && order.tracking) {
          const result = mockTrackingData[order.tracking];
          if (result) {
            setTrackingResult(result);
          } else {
            setTrackingResult({
              error: true,
              message: 'Tracking information not available yet.'
            });
          }
        } else {
          setTrackingResult({
            error: true,
            message: 'Order not found or tracking not available.'
          });
        }
        setIsLoading(false);
      }, 1000);
    }
  };

  const copyTrackingNumber = () => {
    if (trackingResult && !trackingResult.error) {
      navigator.clipboard.writeText(trackingNumber);
      alert('Tracking number copied to clipboard!');
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const formatTime = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-gray-50 via-white to-blue-50/50" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16">
          <div className="text-center max-w-3xl mx-auto">
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-blue-600 mb-6 transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-blue-100">
              <PackageIcon className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-5xl font-bold text-gray-900 tracking-tight mb-4">
              Track Your Order
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed">
              Real-time tracking and delivery updates for your packages
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Main Content */}
          <div className="lg:col-span-2">
            {/* Tabs */}
            <div className="mb-8">
              <div className="flex space-x-1 bg-gray-100 p-1 rounded-xl w-fit">
                {[
                  { id: 'track', label: 'Track by Number', icon: SearchIcon },
                  { id: 'order', label: 'Track by Order', icon: PackageIcon }
                ].map((tab) => {
                  const Icon = tab.icon;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      onMouseEnter={(e) => {
                        if (activeTab !== tab.id) {
                          e.currentTarget.classList.add('bg-gray-200', 'text-gray-800');
                        }
                      }}
                      onMouseLeave={(e) => {
                        if (activeTab !== tab.id) {
                          e.currentTarget.classList.remove('bg-gray-200', 'text-gray-800');
                        }
                      }}
                      className={`flex items-center gap-2 px-6 py-3 text-sm font-medium rounded-lg transition-all duration-200 ${
                        activeTab === tab.id
                          ? 'bg-white text-gray-900 shadow-md hover:shadow-lg'
                          : 'text-gray-600 hover:text-gray-900'
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                      {tab.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Tracking Form */}
            <div className="bg-gradient-to-br from-white to-gray-50 rounded-2xl border border-gray-200 p-8 mb-8 shadow-sm">
              {activeTab === 'track' ? (
                <form onSubmit={handleTrackByNumber}>
                  <div className="mb-6">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Tracking Number
                    </label>
                    <div className="relative">
                      <input
                        type="text"
                        value={trackingNumber}
                        onChange={(e) => setTrackingNumber(e.target.value)}
                        placeholder="Enter tracking number (e.g., 9405503699300099141234)"
                        className="w-full px-4 py-3 pl-12 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all hover:border-gray-400"
                        required
                      />
                      <div className="absolute left-4 top-1/2 transform -translate-y-1/2">
                        <PackageIcon className="w-5 h-5 text-gray-400" />
                      </div>
                    </div>
                    <p className="text-sm text-gray-500 mt-2">
                      Find your tracking number in your order confirmation email
                    </p>
                  </div>
                  
                  <button
                    type="submit"
                    disabled={isLoading}
                    onMouseEnter={(e) => {
                      e.currentTarget.classList.remove('bg-gray-900');
                      e.currentTarget.classList.add('bg-gradient-to-r', 'from-gray-900', 'to-gray-800', 'shadow-lg');
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.classList.add('bg-gray-900');
                      e.currentTarget.classList.remove('bg-gradient-to-r', 'from-gray-900', 'to-gray-800', 'shadow-lg');
                    }}
                    className="group w-full py-3 bg-gray-900 text-white font-medium rounded-xl hover:shadow-xl hover:shadow-gray-900/10 transition-all duration-300 flex items-center justify-center gap-2 hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isLoading ? (
                      <>
                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                        Tracking...
                      </>
                    ) : (
                      <>
                        <SearchIcon />
                        Track Package
                      </>
                    )}
                  </button>
                </form>
              ) : (
                <form onSubmit={handleTrackByOrder}>
                  <div className="space-y-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Order Number
                      </label>
                      <input
                        type="text"
                        value={orderNumber}
                        onChange={(e) => setOrderNumber(e.target.value)}
                        placeholder="Enter order number (e.g., ORD-20240115-001)"
                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all hover:border-gray-400"
                        required
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Email Address
                      </label>
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Enter the email used for the order"
                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all hover:border-gray-400"
                        required
                      />
                    </div>
                    
                    <button
                      type="submit"
                      disabled={isLoading}
                      onMouseEnter={(e) => {
                        e.currentTarget.classList.remove('bg-gray-900');
                        e.currentTarget.classList.add('bg-gradient-to-r', 'from-gray-900', 'to-gray-800', 'shadow-lg');
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.classList.add('bg-gray-900');
                        e.currentTarget.classList.remove('bg-gradient-to-r', 'from-gray-900', 'to-gray-800', 'shadow-lg');
                      }}
                      className="group w-full py-3 bg-gray-900 text-white font-medium rounded-xl hover:shadow-xl hover:shadow-gray-900/10 transition-all duration-300 flex items-center justify-center gap-2 hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {isLoading ? (
                        <>
                          <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                          Searching...
                        </>
                      ) : (
                        <>
                          <SearchIcon />
                          Find Order
                        </>
                      )}
                    </button>
                  </div>
                </form>
              )}
            </div>

            {/* Tracking Results */}
            {trackingResult && (
              <div className="bg-white rounded-2xl border border-gray-200 shadow-sm">
                {trackingResult.error ? (
                  <div className="p-8">
                    <div className="flex items-center gap-3 mb-6">
                      <div className="w-10 h-10 bg-rose-50 rounded-xl flex items-center justify-center group hover:scale-105 transition-transform">
                        <svg className="w-6 h-6 text-rose-600" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.998-.833-2.732 0L4.33 16.5c-.77.833.192 2.5 1.732 2.5z" />
                        </svg>
                      </div>
                      <div>
                        <h2 className="text-xl font-semibold text-gray-900">Tracking Not Found</h2>
                        <p className="text-gray-600">{trackingResult.message}</p>
                      </div>
                    </div>
                  </div>
                ) : (
                  <>
                    {/* Tracking Header */}
                    <div className="p-8 border-b border-gray-200">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                        <div className="space-y-4">
                          <div className="flex items-center gap-3">
                            <div className={`w-12 h-12 ${getStatusColor(trackingResult.status).bg} rounded-xl flex items-center justify-center`}>
                              {trackingResult.status === 'delivered' ? (
                                <CheckCircleIcon />
                              ) : (
                                <TruckIcon />
                              )}
                            </div>
                            <div>
                              <h2 className="text-xl font-semibold text-gray-900">Package Tracking</h2>
                              <div className="flex items-center gap-2">
                                <span className={`px-3 py-1 ${getStatusColor(trackingResult.status).bg} ${getStatusColor(trackingResult.status).text} text-sm font-medium rounded-full border ${getStatusColor(trackingResult.status).border}`}>
                                  {getStatusText(trackingResult.status)}
                                </span>
                                {trackingResult.status === 'delivered' && (
                                  <span className="text-sm text-gray-600">
                                    Delivered on {formatDate(trackingResult.deliveredAt)}
                                  </span>
                                )}
                              </div>
                            </div>
                          </div>
                          
                          <div className="flex flex-wrap items-center gap-6">
                            <div>
                              <p className="text-sm text-gray-600">Tracking Number</p>
                              <div className="flex items-center gap-2 mt-1">
                                <p className="font-mono font-medium text-gray-900">{trackingNumber}</p>
                                <button
                                  onClick={copyTrackingNumber}
                                  className="p-1 hover:bg-gray-100 rounded-lg transition-colors"
                                  title="Copy tracking number"
                                >
                                  <CopyIcon />
                                </button>
                              </div>
                            </div>
                            <div>
                              <p className="text-sm text-gray-600">Carrier</p>
                              <p className="font-medium text-gray-900 mt-1">{trackingResult.carrier}</p>
                            </div>
                            <div>
                              <p className="text-sm text-gray-600">Service</p>
                              <p className="font-medium text-gray-900 mt-1">{trackingResult.service}</p>
                            </div>
                          </div>
                        </div>
                        
                        <div className="text-right">
                          <p className="text-sm text-gray-600">Estimated Delivery</p>
                          <p className="text-lg font-bold text-gray-900 mt-1">
                            {formatDate(trackingResult.estimatedDelivery)}
                          </p>
                          <p className="text-sm text-gray-600 mt-1">
                            Order: {trackingResult.orderNumber}
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Progress Bar */}
                    <div className="px-8 pt-8">
                      <div className="flex justify-between text-sm text-gray-600 mb-2">
                        <span>Label Created</span>
                        <span>Out for Delivery</span>
                        <span>Delivered</span>
                      </div>
                      <div className="h-1.5 bg-gray-200 rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-gradient-to-r from-blue-500 to-blue-600 transition-all duration-1000"
                          style={{ width: `${trackingResult.progress}%` }}
                        />
                      </div>
                    </div>

                    {/* Tracking Timeline */}
                    <div className="p-8">
                      <h3 className="text-lg font-semibold text-gray-900 mb-6 flex items-center gap-2">
                        <ClockIcon />
                        Tracking History
                      </h3>
                      
                      <div className="space-y-6">
                        {trackingResult.history.map((event, index) => (
                          <div key={index} className="group flex items-start gap-4 p-4 rounded-xl hover:bg-gray-50 transition-colors">
                            <div className="relative">
                              <div className={`w-3 h-3 rounded-full ${index === 0 ? 'bg-blue-600' : 'bg-gray-300'}`} />
                              {index < trackingResult.history.length - 1 && (
                                <div className="absolute top-3 left-1.5 w-0.5 h-10 bg-gray-200" />
                              )}
                            </div>
                            
                            <div className="flex-1">
                              <div className="flex justify-between items-start mb-2">
                                <div>
                                  <h4 className="font-medium text-gray-900 group-hover:text-gray-800 transition-colors">
                                    {event.status}
                                  </h4>
                                  <p className="text-sm text-gray-600 mt-1">{event.description}</p>
                                </div>
                                <div className="text-right">
                                  <p className="text-sm font-medium text-gray-900">
                                    {formatDate(event.timestamp)}
                                  </p>
                                  <p className="text-sm text-gray-600">
                                    {formatTime(event.timestamp)}
                                  </p>
                                </div>
                              </div>
                              
                              <div className="flex items-center gap-2 text-sm text-gray-600">
                                <MapPinIcon />
                                <span>{event.location}</span>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Package Details */}
                    <div className="border-t border-gray-200 p-8">
                      <h3 className="text-lg font-semibold text-gray-900 mb-6">Package Details</h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                        <div>
                          <h4 className="font-medium text-gray-900 mb-3">Shipping From</h4>
                          <div className="bg-gray-50 rounded-xl p-4">
                            <p className="font-medium text-gray-900">{trackingResult.from.name}</p>
                            <p className="text-gray-600 text-sm mt-1">{trackingResult.from.address}</p>
                          </div>
                        </div>
                        
                        <div>
                          <h4 className="font-medium text-gray-900 mb-3">Shipping To</h4>
                          <div className="bg-gray-50 rounded-xl p-4">
                            <p className="font-medium text-gray-900">{trackingResult.to.name}</p>
                            <p className="text-gray-600 text-sm mt-1">{trackingResult.to.address}</p>
                          </div>
                        </div>
                      </div>
                      
                      <div className="grid grid-cols-3 gap-4">
                        <div className="bg-gray-50 rounded-xl p-4">
                          <p className="text-sm text-gray-600">Weight</p>
                          <p className="font-medium text-gray-900 mt-1">{trackingResult.weight}</p>
                        </div>
                        <div className="bg-gray-50 rounded-xl p-4">
                          <p className="text-sm text-gray-600">Dimensions</p>
                          <p className="font-medium text-gray-900 mt-1">{trackingResult.dimensions}</p>
                        </div>
                        <div className="bg-gray-50 rounded-xl p-4">
                          <p className="text-sm text-gray-600">Service</p>
                          <p className="font-medium text-gray-900 mt-1">{trackingResult.service}</p>
                        </div>
                      </div>
                    </div>
                  </>
                )}
              </div>
            )}
          </div>

          {/* Right Column - Sidebar */}
          <div className="space-y-8">
            {/* Recent Orders */}
            <div className="bg-white rounded-2xl border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <PackageIcon className="w-5 h-5" />
                Recent Orders
              </h3>
              
              <div className="space-y-4">
                {recentOrders.map((order) => {
                  const colors = getStatusColor(order.status);
                  return (
                    <div 
                      key={order.id}
                      className={`group border ${colors.border} rounded-xl p-4 transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5 ${
                        hoveredOrder === order.id ? 'bg-gray-50' : 'bg-white'
                      }`}
                      onMouseEnter={() => setHoveredOrder(order.id)}
                      onMouseLeave={() => setHoveredOrder(null)}
                    >
                      <div className="flex justify-between items-start mb-3">
                        <div>
                          <p className="font-medium text-gray-900 group-hover:text-gray-800 transition-colors">
                            {order.id}
                          </p>
                          <p className="text-sm text-gray-600 mt-1">{order.date}</p>
                        </div>
                        <span className={`px-2 py-1 ${colors.bg} ${colors.text} text-xs font-medium rounded-full border ${colors.border}`}>
                          {getStatusText(order.status)}
                        </span>
                      </div>
                      
                      <div className="flex justify-between items-center text-sm text-gray-600 mb-4">
                        <span>{order.items} item{order.items !== 1 ? 's' : ''}</span>
                        <span className="font-medium text-gray-900">{order.total}</span>
                      </div>
                      
                      {order.tracking ? (
                        <button
                          onClick={() => {
                            setTrackingNumber(order.tracking);
                            setActiveTab('track');
                            handleTrackByNumber({ preventDefault: () => {} });
                          }}
                          className="group/btn w-full py-2 text-sm bg-gray-900 text-white font-medium rounded-lg hover:shadow-lg transition-all duration-300 flex items-center justify-center gap-2 hover:-translate-y-0.5"
                          onMouseEnter={(e) => {
                            e.currentTarget.classList.remove('bg-gray-900');
                            e.currentTarget.classList.add('bg-gradient-to-r', 'from-gray-900', 'to-gray-800');
                          }}
                          onMouseLeave={(e) => {
                            e.currentTarget.classList.add('bg-gray-900');
                            e.currentTarget.classList.remove('bg-gradient-to-r', 'from-gray-900', 'to-gray-800');
                          }}
                        >
                          Track This Order
                          <ChevronRight />
                        </button>
                      ) : (
                        <button
                          disabled
                          className="w-full py-2 text-sm bg-gray-100 text-gray-500 font-medium rounded-lg cursor-not-allowed"
                        >
                          Tracking Not Available
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>
              
              <Link
                to="/orders"
                className="group mt-6 block text-center py-3 text-gray-700 font-medium hover:text-gray-900 transition-colors border-t border-gray-200 pt-4"
              >
                <span className="flex items-center justify-center gap-2">
                  View All Orders
                  <ChevronRight />
                </span>
              </Link>
            </div>

            {/* Help Section */}
            <div className="bg-gradient-to-br from-gray-50 to-white rounded-2xl border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Need Help?</h3>
              
              <div className="space-y-4">
                <div className="p-4 bg-white rounded-xl border border-gray-200">
                  <h4 className="font-medium text-gray-900 mb-2">Can't find tracking number?</h4>
                  <p className="text-sm text-gray-600">
                    Check your order confirmation email or log into your account
                  </p>
                </div>
                
                <div className="p-4 bg-white rounded-xl border border-gray-200">
                  <h4 className="font-medium text-gray-900 mb-2">Delivery delayed?</h4>
                  <p className="text-sm text-gray-600">
                    Weather, holidays, or high volumes may cause delays
                  </p>
                </div>
                
                <div className="p-4 bg-white rounded-xl border border-gray-200">
                  <h4 className="font-medium text-gray-900 mb-2">Need to change delivery?</h4>
                  <p className="text-sm text-gray-600">
                    Contact the carrier directly for delivery instructions
                  </p>
                </div>
              </div>
              
              <div className="mt-6 space-y-3">
                <Link
                  to="/contact"
                  className="group block py-3 px-4 bg-gray-900 text-white text-sm font-medium rounded-lg hover:shadow-lg transition-all duration-300 text-center hover:-translate-y-0.5"
                  onMouseEnter={(e) => {
                    e.currentTarget.classList.remove('bg-gray-900');
                    e.currentTarget.classList.add('bg-gradient-to-r', 'from-gray-900', 'to-gray-800');
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.classList.add('bg-gray-900');
                    e.currentTarget.classList.remove('bg-gradient-to-r', 'from-gray-900', 'to-gray-800');
                  }}
                >
                  Contact Support
                </Link>
                <Link
                  to="/shipping"
                  className="block py-3 px-4 bg-white text-gray-700 text-sm font-medium rounded-lg border border-gray-300 hover:bg-gray-50 transition-colors text-center"
                >
                  Shipping Information
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TrackOrder;