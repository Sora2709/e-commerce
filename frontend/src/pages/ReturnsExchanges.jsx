import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const ReturnsExchanges = () => {
  const [activeTab, setActiveTab] = useState('returns');
  const [showReturnForm, setShowReturnForm] = useState(false);
  const [orderNumber, setOrderNumber] = useState('');
  const [email, setEmail] = useState('');
  const [hoveredCard, setHoveredCard] = useState(null);

  // Icon Components
  const ReturnBoxIcon = () => (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M16 15v-1a4 4 0 00-4-4H8m0 0l3 3m-3-3l3-3m9 14V5a2 2 0 00-2-2H6a2 2 0 00-2 2v16l4-2 4 2 4-2 4 2z" />
    </svg>
  );

  const ExchangeIcon = () => (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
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

  const CloseIcon = () => (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
    </svg>
  );

  const ChevronRight = () => (
    <svg className="w-4 h-4 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
    </svg>
  );

  const PolicyPoints = [
    {
      title: "30-Day Return Window",
      description: "Items must be returned within 30 days of delivery",
      icon: ClockIcon,
    },
    {
      title: "Original Condition",
      description: "Unused, with original packaging and tags",
      icon: CheckIcon,
    },
    {
      title: "Free Returns",
      description: "Free return shipping for domestic orders",
      icon: CheckIcon,
    },
    {
      title: "Quick Refunds",
      description: "Refunds processed within 3-5 business days",
      icon: CheckIcon,
    }
  ];

  const ReturnSteps = [
    {
      step: "01",
      title: "Initiate Return",
      description: "Start return process in your account",
    },
    {
      step: "02",
      title: "Print Label",
      description: "Download prepaid return shipping label",
    },
    {
      step: "03",
      title: "Ship Package",
      description: "Drop off at any carrier location",
    },
    {
      step: "04",
      title: "Receive Refund",
      description: "Refund issued within 3-5 business days",
    }
  ];

  const NonReturnableItems = [
    "Personalized or custom-made products",
    "Digital products & software",
    "Gift cards and vouchers",
    "Intimate apparel & swimwear",
    "Items marked 'Final Sale'",
    "Products damaged due to misuse"
  ];

  const FAQs = [
    {
      q: "What if I received a damaged item?",
      a: "Contact us within 48 hours for a free replacement. We'll arrange expedited shipping at no extra cost."
    },
    {
      q: "Can I return a gift?",
      a: "Yes, gift returns are accepted within 30 days. You'll receive store credit for the item's value."
    },
    {
      q: "How long do refunds take?",
      a: "Refunds are processed within 3-5 business days after we receive your return. Credit card refunds may take 5-10 business days to appear."
    },
    {
      q: "What if I miss the return window?",
      a: "Contact our support team. We may offer store credit on a case-by-case basis."
    }
  ];

  const handleStartReturn = (e) => {
    e.preventDefault();
    if (orderNumber && email) {
      // In real app, this would validate and start return process
      alert(`Return process started for order ${orderNumber}. Instructions sent to ${email}`);
      setShowReturnForm(false);
      setOrderNumber('');
      setEmail('');
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-gray-50 via-white to-gray-50/50" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16">
          <div className="text-center max-w-3xl mx-auto">
            <div 
              className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-gradient-to-br from-blue-50 to-blue-100 mb-6 transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-blue-100 cursor-pointer"
              onMouseEnter={() => setHoveredCard('headerIcon')}
              onMouseLeave={() => setHoveredCard(null)}
            >
              <ReturnBoxIcon />
            </div>
            <h1 className="text-5xl font-bold text-gray-900 tracking-tight mb-4 hover:text-gray-800 transition-colors duration-300 cursor-default">
              Returns & Exchanges
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed hover:text-gray-700 transition-colors duration-300">
              Shop with confidence. Our premium return policy ensures satisfaction with every purchase.
            </p>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <button
            onClick={() => setShowReturnForm(true)}
            onMouseEnter={(e) => {
              e.currentTarget.classList.remove('bg-gray-900');
              e.currentTarget.classList.add('bg-gradient-to-r', 'from-gray-900', 'to-gray-800');
            }}
            onMouseLeave={(e) => {
              e.currentTarget.classList.add('bg-gray-900');
              e.currentTarget.classList.remove('bg-gradient-to-r', 'from-gray-900', 'to-gray-800');
            }}
            className="group relative px-6 py-3 bg-gray-900 text-white font-medium rounded-lg hover:shadow-xl hover:shadow-gray-900/10 transition-all duration-300 flex items-center justify-center gap-2 hover:-translate-y-0.5"
          >
            <span>Start a Return</span>
            <ChevronRight />
          </button>
          <Link
            to="/contact"
            className="group relative px-6 py-3 border border-gray-300 text-gray-700 font-medium rounded-lg hover:border-gray-400 hover:bg-gray-50 transition-all duration-300 flex items-center justify-center gap-2 hover:-translate-y-0.5"
            onMouseEnter={(e) => {
              e.currentTarget.classList.add('shadow-lg', 'shadow-gray-200');
            }}
            onMouseLeave={(e) => {
              e.currentTarget.classList.remove('shadow-lg', 'shadow-gray-200');
            }}
          >
            <span>Contact Support</span>
            <svg 
              className="w-4 h-4 transition-transform group-hover:translate-x-1" 
              fill="none" 
              stroke="currentColor" 
              strokeWidth="2" 
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </div>
      </div>

      {/* Return Form Modal */}
      {showReturnForm && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-in fade-in">
          <div 
            className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-8 animate-in slide-in-from-bottom-4 border border-gray-200"
            onMouseEnter={(e) => e.currentTarget.classList.add('shadow-2xl', 'shadow-gray-900/20')}
            onMouseLeave={(e) => e.currentTarget.classList.remove('shadow-2xl', 'shadow-gray-900/20')}
          >
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 hover:text-gray-800 transition-colors duration-300">Start a Return</h2>
              <button
                onClick={() => setShowReturnForm(false)}
                className="text-gray-400 hover:text-gray-600 hover:bg-gray-100 p-1 rounded-full transition-all duration-200"
                onMouseEnter={(e) => e.currentTarget.classList.add('scale-110')}
                onMouseLeave={(e) => e.currentTarget.classList.remove('scale-110')}
              >
                <CloseIcon />
              </button>
            </div>
            
            <form onSubmit={handleStartReturn} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2 hover:text-gray-800 transition-colors duration-200">
                  Order Number
                </label>
                <input
                  type="text"
                  value={orderNumber}
                  onChange={(e) => setOrderNumber(e.target.value)}
                  placeholder="ORD-20240001"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all hover:border-gray-400"
                  required
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2 hover:text-gray-800 transition-colors duration-200">
                  Email Address
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your@email.com"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all hover:border-gray-400"
                  required
                />
              </div>
              
              <button
                type="submit"
                onMouseEnter={(e) => {
                  e.currentTarget.classList.remove('bg-gray-900');
                  e.currentTarget.classList.add('bg-gradient-to-r', 'from-gray-900', 'to-gray-800', 'shadow-lg');
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.classList.add('bg-gray-900');
                  e.currentTarget.classList.remove('bg-gradient-to-r', 'from-gray-900', 'to-gray-800', 'shadow-lg');
                }}
                className="w-full py-3 bg-gray-900 text-white font-medium rounded-lg hover:-translate-y-0.5 transition-all duration-300"
              >
                Continue
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Policy Highlights */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-24">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {PolicyPoints.map((point, index) => {
            const Icon = point.icon;
            return (
              <div 
                key={index}
                className="group p-6 bg-white border border-gray-200 rounded-xl hover:border-gray-300 hover:shadow-xl hover:shadow-gray-100 transition-all duration-300 hover:-translate-y-1 cursor-pointer"
                onMouseEnter={() => setHoveredCard(`policy-${index}`)}
                onMouseLeave={() => setHoveredCard(null)}
              >
                <div 
                  className={`w-10 h-10 rounded-lg flex items-center justify-center mb-4 transition-all duration-300 group-hover:scale-110 ${
                    hoveredCard === `policy-${index}` 
                      ? 'bg-gradient-to-br from-blue-100 to-blue-200 shadow-lg shadow-blue-100' 
                      : 'bg-blue-50'
                  }`}
                >
                  <Icon className={`transition-colors duration-300 ${
                    hoveredCard === `policy-${index}` ? 'text-blue-700' : 'text-blue-600'
                  }`} />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2 group-hover:text-gray-800 transition-colors duration-300">
                  {point.title}
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed group-hover:text-gray-700 transition-colors duration-300">
                  {point.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-24">
        {/* Tabs */}
        <div className="flex space-x-1 mb-12 bg-gray-100 p-1 rounded-xl w-fit mx-auto">
          {['returns', 'exchanges', 'policy'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              onMouseEnter={(e) => {
                if (activeTab !== tab) {
                  e.currentTarget.classList.add('bg-gray-200', 'text-gray-800');
                }
              }}
              onMouseLeave={(e) => {
                if (activeTab !== tab) {
                  e.currentTarget.classList.remove('bg-gray-200', 'text-gray-800');
                }
              }}
              className={`px-6 py-3 text-sm font-medium rounded-lg transition-all duration-200 ${
                activeTab === tab
                  ? 'bg-white text-gray-900 shadow-md hover:shadow-lg'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </div>

        {/* Returns Content */}
        {activeTab === 'returns' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <div>
              <h2 
                className="text-3xl font-bold text-gray-900 mb-8 hover:text-gray-800 transition-colors duration-300 cursor-default"
                onMouseEnter={(e) => e.currentTarget.classList.add('scale-105')}
                onMouseLeave={(e) => e.currentTarget.classList.remove('scale-105')}
                style={{ transformOrigin: 'left center' }}
              >
                Return Process
              </h2>
              <div className="space-y-8">
                {ReturnSteps.map((step) => (
                  <div 
                    key={step.step} 
                    className="group flex items-start gap-4 p-4 rounded-xl hover:bg-gray-50 transition-all duration-300 cursor-pointer"
                    onMouseEnter={() => setHoveredCard(`step-${step.step}`)}
                    onMouseLeave={() => setHoveredCard(null)}
                  >
                    <div 
                      className={`flex-shrink-0 w-12 h-12 rounded-lg flex items-center justify-center transition-all duration-300 ${
                        hoveredCard === `step-${step.step}`
                          ? 'bg-gradient-to-br from-gray-900 to-gray-800 scale-110 shadow-lg'
                          : 'bg-gray-100 group-hover:bg-gray-200'
                      }`}
                    >
                      <span className={`font-semibold transition-colors duration-300 ${
                        hoveredCard === `step-${step.step}` ? 'text-white' : 'text-gray-700'
                      }`}>
                        {step.step}
                      </span>
                    </div>
                    <div className="transition-all duration-300 group-hover:translate-x-2">
                      <h3 className="font-semibold text-gray-900 mb-2 group-hover:text-gray-800">
                        {step.title}
                      </h3>
                      <p className="text-gray-600 group-hover:text-gray-700">
                        {step.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            <div>
              <h2 
                className="text-3xl font-bold text-gray-900 mb-8 hover:text-gray-800 transition-colors duration-300 cursor-default"
                onMouseEnter={(e) => e.currentTarget.classList.add('scale-105')}
                onMouseLeave={(e) => e.currentTarget.classList.remove('scale-105')}
                style={{ transformOrigin: 'left center' }}
              >
                Refund Timeline
              </h2>
              <div className="space-y-2">
                {[
                  { label: "Package Received", time: "1-2 business days" },
                  { label: "Inspection & Approval", time: "1 business day" },
                  { label: "Refund Processed", time: "1 business day" },
                  { label: "Funds Available", time: "3-10 business days" }
                ].map((item, index) => (
                  <div 
                    key={index}
                    className="group flex items-center justify-between py-4 px-4 border-b border-gray-200 hover:bg-gray-50 hover:rounded-lg transition-all duration-200 cursor-pointer"
                    onMouseEnter={() => setHoveredCard(`timeline-${index}`)}
                    onMouseLeave={() => setHoveredCard(null)}
                  >
                    <span className={`font-medium transition-colors duration-300 ${
                      hoveredCard === `timeline-${index}` ? 'text-gray-900' : 'text-gray-700'
                    }`}>
                      {item.label}
                    </span>
                    <span className={`text-sm transition-all duration-300 ${
                      hoveredCard === `timeline-${index}` 
                        ? 'text-gray-900 font-medium scale-105' 
                        : 'text-gray-500'
                    }`}>
                      {item.time}
                    </span>
                  </div>
                ))}
              </div>
              
              <div 
                className="mt-12 p-6 bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl border border-blue-200 hover:shadow-lg hover:shadow-blue-100 transition-all duration-300 cursor-pointer hover:-translate-y-0.5"
                onMouseEnter={() => setHoveredCard('note')}
                onMouseLeave={() => setHoveredCard(null)}
              >
                <p className={`text-sm transition-colors duration-300 ${
                  hoveredCard === 'note' ? 'text-blue-900' : 'text-blue-800'
                }`}>
                  <strong>Note:</strong> International returns may take 10-21 business days due to customs processing.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Exchanges Content */}
        {activeTab === 'exchanges' && (
          <div className="space-y-12">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              <div>
                <h2 className="text-3xl font-bold text-gray-900 mb-8 hover:text-gray-800 transition-colors duration-300 cursor-default">
                  Exchange Options
                </h2>
                <div className="space-y-6">
                  <div 
                    className="group p-6 border border-gray-200 rounded-xl hover:border-gray-300 hover:shadow-xl hover:shadow-gray-100 transition-all duration-300 hover:-translate-y-1 cursor-pointer"
                    onMouseEnter={() => setHoveredCard('sizeExchange')}
                    onMouseLeave={() => setHoveredCard(null)}
                  >
                    <h3 className="font-semibold text-gray-900 mb-3 group-hover:text-gray-800 transition-colors duration-300">
                      Size/Color Exchange
                    </h3>
                    <p className="text-gray-600 mb-4 group-hover:text-gray-700 transition-colors duration-300">
                      Exchange for the same item in a different size or color.
                    </p>
                    <div className={`flex items-center gap-2 text-sm transition-all duration-300 ${
                      hoveredCard === 'sizeExchange' 
                        ? 'text-green-700 font-medium scale-105' 
                        : 'text-green-600'
                    }`}>
                      <CheckIcon />
                      Free exchange shipping both ways
                    </div>
                  </div>
                  
                  <div 
                    className="group p-6 border border-gray-200 rounded-xl hover:border-gray-300 hover:shadow-xl hover:shadow-gray-100 transition-all duration-300 hover:-translate-y-1 cursor-pointer"
                    onMouseEnter={() => setHoveredCard('itemExchange')}
                    onMouseLeave={() => setHoveredCard(null)}
                  >
                    <h3 className="font-semibold text-gray-900 mb-3 group-hover:text-gray-800 transition-colors duration-300">
                      Different Item Exchange
                    </h3>
                    <p className="text-gray-600 mb-4 group-hover:text-gray-700 transition-colors duration-300">
                      Exchange for a completely different item.
                    </p>
                    <div className="space-y-2 text-sm text-gray-600">
                      <div className={`flex items-center gap-2 transition-all duration-300 ${
                        hoveredCard === 'itemExchange' ? 'translate-x-1' : ''
                      }`}>
                        <CheckIcon className={`transition-colors duration-300 ${
                          hoveredCard === 'itemExchange' ? 'text-blue-600' : 'text-blue-500'
                        }`} />
                        <span className={`transition-colors duration-300 ${
                          hoveredCard === 'itemExchange' ? 'text-gray-800' : ''
                        }`}>
                          Price differences applied automatically
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
              <div>
                <h2 className="text-3xl font-bold text-gray-900 mb-8 hover:text-gray-800 transition-colors duration-300 cursor-default">
                  Exchange Timeline
                </h2>
                <div 
                  className="group p-8 bg-gradient-to-br from-gray-50 to-white rounded-2xl border border-gray-200 hover:shadow-xl hover:shadow-gray-100 transition-all duration-300 cursor-pointer"
                  onMouseEnter={() => setHoveredCard('timeline')}
                  onMouseLeave={() => setHoveredCard(null)}
                >
                  <div className="space-y-6">
                    {[
                      { label: "Exchange Request", time: "Same day" },
                      { label: "Return Shipment", time: "2-5 business days" },
                      { label: "Exchange Shipment", time: "Expedited shipping" }
                    ].map((item, index) => (
                      <div 
                        key={index}
                        className="group/item flex items-center justify-between py-2 hover:px-2 hover:rounded transition-all duration-200"
                      >
                        <span className={`font-medium transition-colors duration-300 ${
                          hoveredCard === 'timeline' ? 'text-gray-900' : 'text-gray-700'
                        }`}>
                          {item.label}
                        </span>
                        <span className={`text-sm transition-all duration-300 ${
                          hoveredCard === 'timeline' 
                            ? 'text-gray-900 font-medium scale-105' 
                            : 'text-gray-500'
                        }`}>
                          {item.time}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Policy Content */}
        {activeTab === 'policy' && (
          <div className="space-y-12">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-8 hover:text-gray-800 transition-colors duration-300 cursor-default">
                Non-Returnable Items
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {NonReturnableItems.map((item, index) => (
                  <div 
                    key={index}
                    className="group flex items-start gap-3 p-4 bg-gray-50 rounded-lg hover:bg-gray-100 hover:shadow-md hover:-translate-y-0.5 transition-all duration-300 cursor-pointer"
                    onMouseEnter={() => setHoveredCard(`nonReturn-${index}`)}
                    onMouseLeave={() => setHoveredCard(null)}
                  >
                    <CloseIcon className={`w-4 h-4 mt-0.5 flex-shrink-0 transition-colors duration-300 ${
                      hoveredCard === `nonReturn-${index}` ? 'text-red-500' : 'text-gray-400'
                    }`} />
                    <span className={`transition-colors duration-300 ${
                      hoveredCard === `nonReturn-${index}` ? 'text-gray-900' : 'text-gray-700'
                    }`}>
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* FAQ Section */}
      <div className="bg-gradient-to-b from-gray-50 to-white py-24">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-12 hover:text-gray-800 transition-colors duration-300 cursor-default">
            Common Questions
          </h2>
          <div className="space-y-4">
            {FAQs.map((faq, index) => (
              <div 
                key={index}
                className="group bg-white border border-gray-200 rounded-xl p-6 hover:border-gray-300 hover:shadow-xl hover:shadow-gray-100 transition-all duration-300 hover:-translate-y-1 cursor-pointer"
                onMouseEnter={() => setHoveredCard(`faq-${index}`)}
                onMouseLeave={() => setHoveredCard(null)}
              >
                <h3 className="font-semibold text-gray-900 mb-3 group-hover:text-gray-800 transition-colors duration-300">
                  {faq.q}
                </h3>
                <p className="text-gray-600 group-hover:text-gray-700 transition-colors duration-300">
                  {faq.a}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-6 hover:text-gray-800 transition-colors duration-300 cursor-default">
            Need Help?
          </h2>
          <p className="text-gray-600 mb-8 max-w-2xl mx-auto hover:text-gray-700 transition-colors duration-300">
            Our support team is available to assist with any return or exchange questions.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/contact"
              onMouseEnter={(e) => {
                e.currentTarget.classList.remove('bg-gray-900');
                e.currentTarget.classList.add('bg-gradient-to-r', 'from-gray-900', 'to-gray-800', 'shadow-lg');
              }}
              onMouseLeave={(e) => {
                e.currentTarget.classList.add('bg-gray-900');
                e.currentTarget.classList.remove('bg-gradient-to-r', 'from-gray-900', 'to-gray-800', 'shadow-lg');
              }}
              className="px-8 py-3 bg-gray-900 text-white font-medium rounded-lg hover:-translate-y-0.5 transition-all duration-300"
            >
              Contact Support
            </Link>
            <a
              href="mailto:support@example.com"
              onMouseEnter={(e) => {
                e.currentTarget.classList.add('border-gray-400', 'bg-gray-50', 'shadow-md');
              }}
              onMouseLeave={(e) => {
                e.currentTarget.classList.remove('border-gray-400', 'bg-gray-50', 'shadow-md');
              }}
              className="px-8 py-3 border border-gray-300 text-gray-700 font-medium rounded-lg hover:-translate-y-0.5 transition-all duration-300"
            >
              Email Us
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReturnsExchanges;