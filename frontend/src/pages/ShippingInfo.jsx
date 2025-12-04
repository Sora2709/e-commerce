import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const ShippingInfo = () => {
  const [trackingNumber, setTrackingNumber] = useState('');
  const [trackingResult, setTrackingResult] = useState(null);
  const [activeTab, setActiveTab] = useState('domestic');

  // Icon Components with premium styling
  const PackageIcon = () => (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
    </svg>
  );

  const TruckIcon = () => (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 17a2 2 0 11-4 0 2 2 0 014 0zM19 17a2 2 0 11-4 0 2 2 0 014 0z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h1m8-1a1 1 0 01-1 1H9m4-1V8a1 1 0 011-1h2.586a1 1 0 01.707.293l3.414 3.414a1 1 0 01.293.707V16a1 1 0 01-1 1h-1m-6-1a1 1 0 001 1h1M5 17a2 2 0 104 0m-4 0a2 2 0 114 0m6 0a2 2 0 104 0m-4 0a2 2 0 114 0" />
    </svg>
  );

  const PlaneIcon = () => (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
    </svg>
  );

  const ClockIcon = () => (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  );

  const CheckIcon = () => (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
    </svg>
  );

  const ChevronRight = () => (
    <svg className="w-4 h-4 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
    </svg>
  );

  const shippingMethods = [
    {
      id: 'standard',
      name: 'Standard',
      delivery: '5-7 Business Days',
      cost: 'Free over $50',
      icon: PackageIcon,
      description: 'Economical shipping for everyday orders',
      color: 'blue',
      features: ['Tracked', 'Signature optional', '3-5 day processing']
    },
    {
      id: 'express',
      name: 'Express',
      delivery: '2-3 Business Days',
      cost: '$9.99',
      icon: TruckIcon,
      description: 'Priority shipping for urgent needs',
      color: 'green',
      features: ['Priority processing', 'Full tracking', 'Signature required']
    },
    {
      id: 'overnight',
      name: 'Overnight',
      delivery: 'Next Business Day',
      cost: '$19.99',
      icon: PlaneIcon,
      description: 'Guaranteed next-day delivery',
      color: 'purple',
      features: ['Express processing', 'Real-time tracking', 'Insurance included']
    }
  ];

  const shippingZones = {
    domestic: {
      name: 'Domestic',
      countries: ['United States'],
      deliveryTime: '3-7 business days',
      cost: 'From $4.99',
      details: 'Free shipping on orders over $50',
      restrictions: 'No hazardous materials, 70 lbs max'
    },
    northAmerica: {
      name: 'North America',
      countries: ['Canada', 'Mexico'],
      deliveryTime: '5-10 business days',
      cost: 'From $9.99',
      details: 'Duties may apply, tracked shipping',
      restrictions: 'Customs documentation required'
    },
    europe: {
      name: 'Europe',
      countries: ['United Kingdom', 'Germany', 'France', 'Italy', 'Spain'],
      deliveryTime: '7-14 business days',
      cost: 'From $14.99',
      details: 'DDP (Duties Paid) available',
      restrictions: 'VAT included for most countries'
    },
    asia: {
      name: 'Asia Pacific',
      countries: ['Australia', 'Japan', 'South Korea', 'Singapore'],
      deliveryTime: '10-21 business days',
      cost: 'From $19.99',
      details: 'Express options available',
      restrictions: 'Some product restrictions apply'
    }
  };

  const faqs = [
    {
      q: "When will my order ship?",
      a: "Orders placed before 2 PM EST are processed same day. Weekend orders ship Monday."
    },
    {
      q: "Can I change my shipping address?",
      a: "Address changes must be made within 1 hour of ordering. Contact support immediately."
    },
    {
      q: "What if my package is lost?",
      a: "We file claims with carriers and provide replacements. Contact us within 30 days."
    },
    {
      q: "Do you ship internationally?",
      a: "Yes, we ship to 50+ countries. Duties and taxes are calculated at checkout."
    }
  ];

  const handleTrackOrder = (e) => {
    e.preventDefault();
    if (trackingNumber.trim()) {
      const mockResult = {
        status: 'in_transit',
        trackingNumber: trackingNumber,
        estimatedDelivery: 'January 15, 2024',
        location: 'Distribution Center, Chicago, IL',
        progress: 75,
        history: [
          { date: 'Jan 10, 09:30 AM', status: 'Order Processed', location: 'New York Facility' },
          { date: 'Jan 11, 02:15 PM', status: 'In Transit', location: 'Chicago Hub' },
          { date: 'Jan 12, 08:45 AM', status: 'Out for Delivery', location: 'Local Facility' }
        ]
      };
      setTrackingResult(mockResult);
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-gray-50 via-white to-blue-50/50" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16">
          <div className="text-center max-w-3xl mx-auto">
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-gradient-to-br from-blue-50 to-blue-100 mb-6 transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-blue-100">
              <TruckIcon />
            </div>
            <h1 className="text-5xl font-bold text-gray-900 tracking-tight mb-4">
              Shipping Information
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed">
              Premium shipping solutions with real-time tracking and worldwide delivery.
            </p>
          </div>
        </div>
      </div>

      {/* Tracking Section */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mb-24">
        <div className="bg-gradient-to-br from-white to-gray-50 rounded-2xl border border-gray-200 p-8 shadow-sm">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-2">Track Your Package</h2>
            <p className="text-gray-600">Enter your tracking number for real-time updates</p>
          </div>
          
          <form onSubmit={handleTrackOrder} className="mb-8">
            <div className="flex gap-3">
              <div className="flex-1 relative">
                <input
                  type="text"
                  value={trackingNumber}
                  onChange={(e) => setTrackingNumber(e.target.value)}
                  placeholder="Enter tracking number (e.g., 1Z999AA10123456789)"
                  className="w-full px-6 py-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all hover:border-gray-400"
                />
                <svg className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                </svg>
              </div>
              <button
                type="submit"
                className="group px-8 py-4 bg-gray-900 text-white font-medium rounded-xl hover:shadow-xl hover:shadow-gray-900/10 transition-all duration-300 flex items-center justify-center gap-2 hover:-translate-y-0.5"
                onMouseEnter={(e) => {
                  e.currentTarget.classList.remove('bg-gray-900');
                  e.currentTarget.classList.add('bg-gradient-to-r', 'from-gray-900', 'to-gray-800');
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.classList.add('bg-gray-900');
                  e.currentTarget.classList.remove('bg-gradient-to-r', 'from-gray-900', 'to-gray-800');
                }}
              >
                <span>Track Order</span>
                <ChevronRight />
              </button>
            </div>
          </form>

          {trackingResult && (
            <div className="bg-white rounded-xl border border-gray-200 p-6">
              <div className="flex justify-between items-start mb-6">
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                      <PackageIcon />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">Tracking #{trackingResult.trackingNumber}</h3>
                      <p className="text-sm text-gray-600">Estimated delivery: {trackingResult.estimatedDelivery}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <ClockIcon />
                    {trackingResult.location}
                  </div>
                </div>
                <div className="px-3 py-1 bg-blue-100 text-blue-800 text-sm font-medium rounded-full">
                  In Transit
                </div>
              </div>

              {/* Progress Bar */}
              <div className="mb-8">
                <div className="flex justify-between text-sm text-gray-600 mb-2">
                  <span>Order Placed</span>
                  <span>Out for Delivery</span>
                  <span>Delivered</span>
                </div>
                <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-gradient-to-r from-blue-500 to-blue-600 transition-all duration-1000"
                    style={{ width: `${trackingResult.progress}%` }}
                  />
                </div>
              </div>

              {/* Timeline */}
              <div className="space-y-4">
                <h4 className="font-semibold text-gray-900 mb-4">Delivery Timeline</h4>
                {trackingResult.history.map((event, index) => (
                  <div key={index} className="flex gap-4 group hover:bg-gray-50 p-3 rounded-lg transition-colors">
                    <div className="relative flex-shrink-0">
                      <div className={`w-3 h-3 rounded-full ${index === 0 ? 'bg-blue-600' : 'bg-gray-300'}`} />
                      {index < trackingResult.history.length - 1 && (
                        <div className="absolute top-3 left-1.5 w-0.5 h-10 bg-gray-200" />
                      )}
                    </div>
                    <div className="flex-1">
                      <p className="font-medium text-gray-900">{event.status}</p>
                      <div className="flex items-center gap-2 text-sm text-gray-500 mt-1">
                        <ClockIcon />
                        {event.date} • {event.location}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Shipping Methods */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-24">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Shipping Methods</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Choose from our premium shipping options tailored to your needs
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {shippingMethods.map((method) => {
            const Icon = method.icon;
            return (
              <div 
                key={method.id}
                className="group bg-white border border-gray-200 rounded-2xl p-6 hover:border-gray-300 hover:shadow-xl hover:shadow-gray-100 transition-all duration-300 hover:-translate-y-1"
              >
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${
                  method.color === 'blue' ? 'bg-blue-50 group-hover:bg-blue-100' :
                  method.color === 'green' ? 'bg-green-50 group-hover:bg-green-100' :
                  'bg-purple-50 group-hover:bg-purple-100'
                }`}>
                  <Icon className={
                    method.color === 'blue' ? 'text-blue-600' :
                    method.color === 'green' ? 'text-green-600' :
                    'text-purple-600'
                  } />
                </div>
                
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="font-semibold text-gray-900 text-lg mb-1">{method.name}</h3>
                    <p className="text-gray-600 text-sm">{method.description}</p>
                  </div>
                  <div className="text-right">
                    <div className="font-bold text-gray-900 text-lg">{method.cost}</div>
                    <div className="text-sm text-gray-500">{method.delivery}</div>
                  </div>
                </div>

                <div className="space-y-2 mt-6">
                  {method.features.map((feature, index) => (
                    <div key={index} className="flex items-center gap-2 text-sm text-gray-600">
                      <CheckIcon className="text-green-500" />
                      {feature}
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* International Shipping */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-24">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">International Shipping</h2>
          <p className="text-gray-600">Premium worldwide delivery to 50+ countries</p>
        </div>

        {/* Tabs */}
        <div className="flex space-x-1 mb-8 bg-gray-100 p-1 rounded-xl w-fit mx-auto">
          {Object.keys(shippingZones).map((zone) => (
            <button
              key={zone}
              onClick={() => setActiveTab(zone)}
              className={`px-6 py-3 text-sm font-medium rounded-lg transition-all duration-200 ${
                activeTab === zone
                  ? 'bg-white text-gray-900 shadow-md'
                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-200'
              }`}
            >
              {shippingZones[zone].name}
            </button>
          ))}
        </div>

        {/* Zone Details */}
        <div className="bg-gradient-to-br from-white to-gray-50 rounded-2xl border border-gray-200 p-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                {shippingZones[activeTab].name}
              </h3>
              
              <div className="space-y-6">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-900 mb-1">Countries</h4>
                    <div className="flex flex-wrap gap-2">
                      {shippingZones[activeTab].countries.map((country, index) => (
                        <span key={index} className="px-3 py-1 bg-gray-100 text-gray-700 text-sm rounded-full">
                          {country}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <ClockIcon />
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-900 mb-1">Delivery Time</h4>
                    <p className="text-gray-600">{shippingZones[activeTab].deliveryTime}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <svg className="w-4 h-4 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-900 mb-1">Shipping Cost</h4>
                    <p className="text-gray-600">{shippingZones[activeTab].cost}</p>
                    <p className="text-sm text-gray-500 mt-1">{shippingZones[activeTab].details}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gray-50 rounded-xl p-6">
              <h4 className="font-semibold text-gray-900 mb-4">Important Information</h4>
              <ul className="space-y-3">
                <li className="flex items-start gap-2">
                  <svg className="w-4 h-4 text-gray-400 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.998-.833-2.732 0L4.33 16.5c-.77.833.192 2.5 1.732 2.5z" />
                  </svg>
                  <span className="text-gray-600">Delivery times are estimates and may vary</span>
                </li>
                <li className="flex items-start gap-2">
                  <svg className="w-4 h-4 text-gray-400 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span className="text-gray-600">Tracking available for all shipments</span>
                </li>
                <li className="flex items-start gap-2">
                  <svg className="w-4 h-4 text-gray-400 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                  </svg>
                  <span className="text-gray-600">{shippingZones[activeTab].restrictions}</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* FAQ Section */}
      <div className="bg-gray-50 py-24">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Common Questions</h2>
            <p className="text-gray-600">Quick answers to frequent shipping inquiries</p>
          </div>
          
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div 
                key={index}
                className="group bg-white border border-gray-200 rounded-xl p-6 hover:border-gray-300 hover:shadow-md transition-all duration-200"
              >
                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 bg-blue-50 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:bg-blue-100 transition-colors">
                    <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-2 group-hover:text-gray-800 transition-colors">
                      {faq.q}
                    </h3>
                    <p className="text-gray-600">{faq.a}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-3xl p-12 text-center text-white">
          <h2 className="text-3xl font-bold mb-4">Need Help with Shipping?</h2>
          <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
            Our support team is available 24/7 to assist with any shipping questions or issues.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/contact"
              className="group px-8 py-4 bg-white text-gray-900 font-medium rounded-xl hover:shadow-xl transition-all duration-300 flex items-center justify-center gap-2 hover:-translate-y-0.5"
              onMouseEnter={(e) => {
                e.currentTarget.classList.add('shadow-lg', 'shadow-white/20');
              }}
              onMouseLeave={(e) => {
                e.currentTarget.classList.remove('shadow-lg', 'shadow-white/20');
              }}
            >
              <span>Contact Support</span>
              <ChevronRight className="text-gray-900" />
            </Link>
            <a
              href="mailto:support@example.com"
              className="px-8 py-4 border-2 border-white/30 text-white font-medium rounded-xl hover:bg-white/10 transition-all duration-300"
            >
              Email Us
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ShippingInfo;