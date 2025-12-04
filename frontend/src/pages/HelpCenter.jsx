import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { 
  Search, 
  HelpCircle, 
  Shield, 
  Package, 
  Truck, 
  RefreshCw,
  Monitor,
  CreditCard,
  BookOpen,
  MessageCircle,
  Phone,
  Mail,
  MapPin,
  ChevronRight,
  ChevronDown,
  ThumbsUp,
  ThumbsDown,
  Eye,
  Clock,
  Sparkles,
  Zap,
  Filter,
  X,
  ArrowRight,
  Star
} from 'lucide-react';

const HelpCenter = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [activeFAQ, setActiveFAQ] = useState(null);
  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
    priority: 'normal'
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [showSearchResults, setShowSearchResults] = useState(false);

  // Categories with Lucide icons
  const categories = [
    { 
      id: 'all', 
      name: 'All Topics', 
      icon: HelpCircle, 
      gradient: 'from-blue-500 to-cyan-500',
      count: 24
    },
    { 
      id: 'account', 
      name: 'Account & Security', 
      icon: Shield, 
      gradient: 'from-emerald-500 to-green-500',
      count: 8
    },
    { 
      id: 'orders', 
      name: 'Orders & Payments', 
      icon: Package, 
      gradient: 'from-purple-500 to-violet-500',
      count: 12
    },
    { 
      id: 'shipping', 
      name: 'Shipping & Delivery', 
      icon: Truck, 
      gradient: 'from-orange-500 to-amber-500',
      count: 10
    },
    { 
      id: 'returns', 
      name: 'Returns & Refunds', 
      icon: RefreshCw, 
      gradient: 'from-rose-500 to-pink-500',
      count: 6
    },
    { 
      id: 'products', 
      name: 'Products & Services', 
      icon: Monitor, 
      gradient: 'from-indigo-500 to-blue-500',
      count: 9
    },
    { 
      id: 'technical', 
      name: 'Technical Support', 
      icon: Zap, 
      gradient: 'from-slate-700 to-slate-800',
      count: 7
    },
    { 
      id: 'billing', 
      name: 'Billing & Pricing', 
      icon: CreditCard, 
      gradient: 'from-yellow-500 to-orange-500',
      count: 5
    },
  ];

  // Popular FAQs
  const popularFAQs = [
    {
      id: 1,
      question: 'How can I track my order?',
      answer: 'Track your order in real-time by logging into your account and visiting "My Orders". You\'ll also receive email notifications at each shipping milestone. For expedited orders, we provide live GPS tracking.',
      category: 'orders',
      views: 1542,
      helpful: 92
    },
    {
      id: 2,
      question: 'What is your return policy?',
      answer: 'We offer a 30-day return window for all products. Items must be in original condition with packaging. Returns are processed within 24 hours of receipt, and refunds are issued within 3-5 business days.',
      category: 'returns',
      views: 1328,
      helpful: 88
    },
    {
      id: 3,
      question: 'How do I reset my password?',
      answer: 'Navigate to the login page and click "Forgot Password". Enter your email to receive a secure reset link valid for 1 hour. For added security, we recommend enabling two-factor authentication.',
      category: 'account',
      views: 987,
      helpful: 95
    },
    {
      id: 4,
      question: 'What payment methods do you accept?',
      answer: 'We accept all major credit/debit cards, PayPal, Apple Pay, Google Pay, and cryptocurrency payments. All transactions are secured with 256-bit SSL encryption and PCI DSS compliance.',
      category: 'billing',
      views: 845,
      helpful: 91
    },
  ];

  // All FAQs organized by category
  const allFAQs = [
    // Account & Security
    {
      id: 101,
      question: 'How do I enable two-factor authentication?',
      answer: 'Go to Account Settings → Security → Two-Factor Authentication. You can choose between authenticator apps (Google Authenticator, Authy), SMS codes, or hardware security keys. We recommend using authenticator apps for maximum security.',
      category: 'account'
    },
    {
      id: 102,
      question: 'Can I manage multiple devices?',
      answer: 'Yes, you can manage up to 10 devices from your account settings. Each device shows last login time and location. You can remotely sign out of any device for enhanced security.',
      category: 'account'
    },

    // Orders & Payments
    {
      id: 201,
      question: 'How do I cancel an order?',
      answer: 'Orders can be cancelled within 60 minutes of placement from your order history. After processing begins, contact support immediately. We\'ll attempt to intercept the shipment for you.',
      category: 'orders'
    },
    {
      id: 202,
      question: 'What is your order verification process?',
      answer: 'For security, orders over $500 may require additional verification. You\'ll receive an email with verification steps, which may include a phone call confirmation or ID verification.',
      category: 'orders'
    },

    // Shipping & Delivery
    {
      id: 301,
      question: 'Do you offer same-day delivery?',
      answer: 'Same-day delivery is available in select metropolitan areas for orders placed before 2 PM local time. Availability is shown at checkout based on your delivery address.',
      category: 'shipping'
    },
    {
      id: 302,
      question: 'What happens if my package is lost?',
      answer: 'We initiate an investigation with the carrier within 24 hours. If not located within 5 business days, we\'ll ship a replacement immediately at no additional cost.',
      category: 'shipping'
    },

    // Returns & Refunds
    {
      id: 401,
      question: 'How long do refunds take to process?',
      answer: 'Refunds are processed within 1 business day of receiving your return. Credit card refunds take 3-5 business days, while PayPal refunds are usually instant.',
      category: 'returns'
    },
    {
      id: 402,
      question: 'Can I return a gift?',
      answer: 'Yes, use the gift return portal with the gift receipt number. Refunds are issued as store credit or can be transferred to the original payment method with the gifter\'s approval.',
      category: 'returns'
    },

    // Technical Support
    {
      id: 601,
      question: 'How do I schedule a technical consultation?',
      answer: 'Book a 1-on-1 consultation with our technical experts through your account dashboard. Choose between video call, phone call, or screen sharing sessions.',
      category: 'technical'
    },
  ];

  // Help articles
  const helpArticles = [
    {
      id: 1,
      title: 'Getting Started Guide',
      description: 'Complete setup guide for new customers',
      category: 'account',
      readTime: '5 min',
      difficulty: 'Beginner',
      link: '/guides/getting-started'
    },
    {
      id: 2,
      title: 'Advanced Security Settings',
      description: 'Enterprise-grade security configuration',
      category: 'account',
      readTime: '8 min',
      difficulty: 'Advanced',
      link: '/guides/security'
    },
    {
      id: 3,
      title: 'API Integration Guide',
      description: 'Developer documentation for API integration',
      category: 'technical',
      readTime: '15 min',
      difficulty: 'Expert',
      link: '/guides/api'
    },
    {
      id: 4,
      title: 'Shipping & Logistics',
      description: 'Complete guide to our shipping network',
      category: 'shipping',
      readTime: '6 min',
      difficulty: 'Intermediate',
      link: '/guides/shipping'
    },
    {
      id: 5,
      title: 'Return Process Walkthrough',
      description: 'Step-by-step visual guide for returns',
      category: 'returns',
      readTime: '7 min',
      difficulty: 'Beginner',
      link: '/guides/returns'
    },
    {
      id: 6,
      title: 'Payment Security FAQ',
      description: 'Understanding our security protocols',
      category: 'billing',
      readTime: '4 min',
      difficulty: 'Beginner',
      link: '/guides/payments'
    },
  ];

  // Quick actions
  const quickActions = [
    { 
      icon: Package, 
      label: 'Track Order', 
      description: 'Real-time order tracking',
      link: '/track-order', 
      color: 'from-blue-500 to-cyan-500' 
    },
    { 
      icon: RefreshCw, 
      label: 'Start Return', 
      description: 'Easy return process',
      link: '/returns', 
      color: 'from-emerald-500 to-green-500' 
    },
    { 
      icon: MessageCircle, 
      label: 'Live Chat', 
      description: '24/7 support',
      action: 'chat', 
      color: 'from-purple-500 to-violet-500' 
    },
    { 
      icon: Mail, 
      label: 'Email Support', 
      description: 'Response within 2h',
      link: '/contact', 
      color: 'from-orange-500 to-amber-500' 
    },
    { 
      icon: Phone, 
      label: 'Call Support', 
      description: '1-888-555-1234',
      action: 'call', 
      color: 'from-rose-500 to-pink-500' 
    },
    { 
      icon: MapPin, 
      label: 'Store Locator', 
      description: 'Find nearby stores',
      link: '/stores', 
      color: 'from-indigo-500 to-blue-500' 
    },
  ];

  // Filtered FAQs
  const filteredFAQs = useMemo(() => {
    return allFAQs.filter(faq => {
      const matchesCategory = selectedCategory === 'all' || faq.category === selectedCategory;
      const matchesSearch = !searchQuery || 
        faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
        faq.answer.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [searchQuery, selectedCategory]);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery) {
      setShowSearchResults(true);
    }
  };

  const toggleFAQ = (id) => {
    setActiveFAQ(activeFAQ === id ? null : id);
  };

  const handleQuickAction = (action) => {
    if (action === 'chat') {
      // Open chat widget
      console.log('Opening live chat...');
    } else if (action === 'call') {
      window.location.href = 'tel:+18885551234';
    }
  };

  const clearSearch = () => {
    setSearchQuery('');
    setShowSearchResults(false);
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <div className="relative overflow-hidden bg-gradient-to-br from-slate-900 to-slate-800">
        <div className="absolute inset-0 bg-grid-slate-100/10" />
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          <div className="text-center max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full text-sm font-medium text-white mb-6">
              <Sparkles className="w-4 h-4" />
              Help Center
            </div>
            
            <h1 className="text-4xl lg:text-5xl font-bold text-white mb-4">
              How can we help?
            </h1>
            <p className="text-lg text-slate-300 mb-8 max-w-2xl mx-auto">
              Get instant answers, browse documentation, or contact our support team.
            </p>
            
            {/* Search Bar */}
            <form onSubmit={handleSearch} className="max-w-2xl mx-auto">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search for answers, guides, or topics..."
                  className="w-full pl-12 pr-12 py-4 bg-white rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 shadow-lg transition-all duration-200"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={clearSearch}
                    className="absolute right-12 top-1/2 transform -translate-y-1/2 text-slate-400 hover:text-slate-600"
                  >
                    <X className="w-5 h-5" />
                  </button>
                )}
                <button
                  type="submit"
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 bg-gradient-to-r from-blue-500 to-indigo-500 text-white p-2 rounded-lg hover:opacity-90 transition-opacity"
                >
                  <Search className="w-5 h-5" />
                </button>
              </div>
              
              <div className="mt-4 flex flex-wrap justify-center gap-2">
                <span className="text-sm text-slate-400">Popular:</span>
                {['track order', 'return policy', 'password reset', 'shipping times'].map((term) => (
                  <button
                    key={term}
                    onClick={() => {
                      setSearchQuery(term);
                      setShowSearchResults(true);
                    }}
                    className="text-sm bg-white/10 hover:bg-white/20 text-white px-3 py-1 rounded-full transition-colors"
                  >
                    {term}
                  </button>
                ))}
              </div>
            </form>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Quick Actions */}
        <div className="mb-16">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold text-slate-900">Quick Actions</h2>
            <div className="flex items-center gap-2 text-sm text-slate-500">
              <Zap className="w-4 h-4" />
              Instant support
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {quickActions.map((action) => {
              const Icon = action.icon;
              return action.link ? (
                <Link
                  key={action.label}
                  to={action.link}
                  className="group bg-white rounded-xl border border-slate-200 p-6 hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
                >
                  <div className={`w-12 h-12 bg-gradient-to-r ${action.color} rounded-lg flex items-center justify-center text-white mb-4 group-hover:scale-110 transition-transform`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="font-semibold text-slate-900 mb-1">{action.label}</h3>
                  <p className="text-sm text-slate-500 mb-4">{action.description}</p>
                  <div className="flex items-center text-blue-500 text-sm font-medium">
                    Get started
                    <ChevronRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                  </div>
                </Link>
              ) : (
                <button
                  key={action.label}
                  onClick={() => handleQuickAction(action.action)}
                  className="group text-left bg-white rounded-xl border border-slate-200 p-6 hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
                >
                  <div className={`w-12 h-12 bg-gradient-to-r ${action.color} rounded-lg flex items-center justify-center text-white mb-4 group-hover:scale-110 transition-transform`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="font-semibold text-slate-900 mb-1">{action.label}</h3>
                  <p className="text-sm text-slate-500 mb-4">{action.description}</p>
                  <div className="flex items-center text-blue-500 text-sm font-medium">
                    Start now
                    <ChevronRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Categories */}
        <div className="mb-16">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold text-slate-900">Browse Categories</h2>
            <button 
              onClick={() => setSelectedCategory('all')}
              className="text-sm text-blue-500 hover:text-blue-600 font-medium flex items-center gap-1"
            >
              <Filter className="w-4 h-4" />
              Reset filter
            </button>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {categories.map((category) => {
              const Icon = category.icon;
              const isActive = selectedCategory === category.id;
              
              return (
                <button
                  key={category.id}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`group text-left rounded-xl p-4 border transition-all duration-300 ${
                    isActive 
                      ? 'border-blue-500 ring-2 ring-blue-500/20 bg-blue-50' 
                      : 'border-slate-200 hover:border-slate-300 hover:bg-slate-50'
                  }`}
                >
                  <div className={`w-10 h-10 bg-gradient-to-r ${category.gradient} rounded-lg flex items-center justify-center text-white mb-3 group-hover:scale-110 transition-transform`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-semibold text-slate-900 mb-1">{category.name}</h3>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-slate-500">{category.count} articles</span>
                    {isActive && (
                      <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse" />
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Popular FAQs */}
        <div className="mb-16">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold text-slate-900">Popular Questions</h2>
            <div className="flex items-center gap-2 text-sm text-slate-500">
              <Star className="w-4 h-4 text-yellow-500" />
              Most helpful answers
            </div>
          </div>
          
          <div className="space-y-4">
            {popularFAQs.map((faq) => {
              const category = categories.find(c => c.id === faq.category);
              const Icon = category?.icon;
              
              return (
                <div key={faq.id} className="group">
                  <button
                    onClick={() => toggleFAQ(faq.id)}
                    className="w-full bg-white rounded-xl border border-slate-200 p-6 text-left hover:bg-slate-50 transition-all duration-300 flex items-start justify-between group-hover:border-slate-300"
                  >
                    <div className="flex items-start gap-4">
                      {Icon && (
                        <div className={`w-10 h-10 bg-gradient-to-r ${category.gradient} rounded-lg flex items-center justify-center text-white flex-shrink-0 mt-1`}>
                          <Icon className="w-5 h-5" />
                        </div>
                      )}
                      <div>
                        <h3 className="font-semibold text-slate-900 mb-2">{faq.question}</h3>
                        <div className="flex items-center gap-4 text-sm text-slate-500">
                          <span className={`px-2 py-1 rounded-md bg-slate-100 text-slate-700 font-medium`}>
                            {category?.name}
                          </span>
                          <span className="flex items-center gap-1">
                            <Eye className="w-4 h-4" />
                            {faq.views.toLocaleString()}
                          </span>
                          <span className="flex items-center gap-1 text-green-600">
                            <ThumbsUp className="w-4 h-4" />
                            {faq.helpful}% helpful
                          </span>
                        </div>
                      </div>
                    </div>
                    <ChevronDown className={`w-5 h-5 text-slate-400 flex-shrink-0 mt-2 transition-transform duration-300 ${
                      activeFAQ === faq.id ? 'transform rotate-180' : ''
                    }`} />
                  </button>
                  
                  {activeFAQ === faq.id && (
                    <div className="mt-2 bg-white border border-slate-200 rounded-xl p-6 animate-in slide-in-from-top-5">
                      <div className="flex items-start gap-4">
                        <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                          <span className="text-green-600 font-bold text-sm">A</span>
                        </div>
                        <div className="flex-1">
                          <p className="text-slate-700 leading-relaxed">{faq.answer}</p>
                          <div className="mt-6 pt-6 border-t border-slate-100 flex items-center justify-between">
                            <div className="flex items-center gap-4">
                              <span className="text-sm font-medium text-slate-900">Was this helpful?</span>
                              <div className="flex items-center gap-2">
                                <button className="p-2 hover:bg-green-50 rounded-lg transition-colors">
                                  <ThumbsUp className="w-5 h-5 text-slate-500 hover:text-green-600" />
                                </button>
                                <button className="p-2 hover:bg-red-50 rounded-lg transition-colors">
                                  <ThumbsDown className="w-5 h-5 text-slate-500 hover:text-red-600" />
                                </button>
                              </div>
                            </div>
                            <button className="text-sm text-slate-500 hover:text-slate-700">
                              Report issue
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Help Articles */}
        <div className="mb-16">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold text-slate-900">Featured Guides</h2>
            <Link to="/guides" className="text-blue-500 hover:text-blue-600 font-medium flex items-center gap-1">
              View all guides
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {helpArticles.map((article) => {
              const category = categories.find(c => c.id === article.category);
              const difficultyColor = {
                'Beginner': 'bg-green-100 text-green-700',
                'Intermediate': 'bg-blue-100 text-blue-700',
                'Advanced': 'bg-purple-100 text-purple-700',
                'Expert': 'bg-rose-100 text-rose-700',
              }[article.difficulty];
              
              return (
                <Link
                  key={article.id}
                  to={article.link}
                  className="group bg-white rounded-xl border border-slate-200 p-6 hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
                >
                  <div className="flex items-start justify-between mb-4">
                    <span className={`px-2 py-1 text-xs font-medium rounded-md ${difficultyColor}`}>
                      {article.difficulty}
                    </span>
                    <span className="text-sm text-slate-500 flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      {article.readTime}
                    </span>
                  </div>
                  
                  <h3 className="font-semibold text-slate-900 mb-3">{article.title}</h3>
                  <p className="text-slate-600 text-sm mb-4">{article.description}</p>
                  
                  <div className="flex items-center justify-between">
                    <span className={`px-2 py-1 text-xs font-medium rounded-md bg-slate-100 text-slate-700`}>
                      {category?.name}
                    </span>
                    <div className="flex items-center text-blue-500 text-sm font-medium">
                      Read guide
                      <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>

        {/* All FAQs */}
        <div className="mb-16">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold text-slate-900">
              {selectedCategory === 'all' ? 'All Questions' : `${categories.find(c => c.id === selectedCategory)?.name}`}
            </h2>
            <div className="flex items-center gap-2 text-sm text-slate-500">
              <span className="px-3 py-1 bg-slate-100 rounded-full">
                {filteredFAQs.length} questions
              </span>
            </div>
          </div>
          
          {filteredFAQs.length === 0 ? (
            <div className="text-center py-16 bg-white rounded-xl border border-slate-200">
              <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Search className="w-8 h-8 text-slate-400" />
              </div>
              <h3 className="text-xl font-semibold text-slate-900 mb-2">No results found</h3>
              <p className="text-slate-600 max-w-md mx-auto mb-6">
                Try adjusting your search terms or browse different categories
              </p>
              <button
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('all');
                  setShowSearchResults(false);
                }}
                className="px-6 py-2.5 bg-gradient-to-r from-blue-500 to-indigo-500 text-white font-medium rounded-lg hover:opacity-90 transition-opacity"
              >
                View all questions
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {filteredFAQs.map((faq) => {
                const category = categories.find(c => c.id === faq.category);
                
                return (
                  <div key={faq.id} className="group">
                    <button
                      onClick={() => toggleFAQ(faq.id)}
                      className="w-full bg-white rounded-xl border border-slate-200 p-6 text-left hover:bg-slate-50 transition-all duration-300 flex items-start justify-between group-hover:border-slate-300"
                    >
                      <div>
                        <h3 className="font-semibold text-slate-900 mb-2">{faq.question}</h3>
                        <span className={`px-2 py-1 text-xs font-medium rounded-md bg-slate-100 text-slate-700`}>
                          {category?.name}
                        </span>
                      </div>
                      <ChevronDown className={`w-5 h-5 text-slate-400 flex-shrink-0 mt-2 transition-transform duration-300 ${
                        activeFAQ === faq.id ? 'transform rotate-180' : ''
                      }`} />
                    </button>
                    
                    {activeFAQ === faq.id && (
                      <div className="mt-2 bg-white border border-slate-200 rounded-xl p-6 animate-in slide-in-from-top-5">
                        <div className="flex items-start gap-4">
                          <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                            <span className="text-blue-600 font-bold text-sm">A</span>
                          </div>
                          <div className="flex-1">
                            <p className="text-slate-700 leading-relaxed">{faq.answer}</p>
                            <div className="mt-6 pt-6 border-t border-slate-100">
                              <div className="flex items-center gap-4">
                                <span className="text-sm font-medium text-slate-900">Was this answer helpful?</span>
                                <div className="flex items-center gap-2">
                                  <button className="p-2 hover:bg-green-50 rounded-lg transition-colors">
                                    <ThumbsUp className="w-5 h-5 text-slate-500 hover:text-green-600" />
                                  </button>
                                  <button className="p-2 hover:bg-red-50 rounded-lg transition-colors">
                                    <ThumbsDown className="w-5 h-5 text-slate-500 hover:text-red-600" />
                                  </button>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* CTA Section */}
        <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-2xl overflow-hidden">
          <div className="px-8 py-12 sm:p-16">
            <div className="text-center max-w-2xl mx-auto">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full text-sm font-medium text-white mb-6">
                <MessageCircle className="w-4 h-4" />
                Need more help?
              </div>
              
              <h2 className="text-3xl font-bold text-white mb-4">
                Can't find what you're looking for?
              </h2>
              <p className="text-slate-300 text-lg mb-8">
                Our support team is available 24/7 to help with any questions.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button
                  onClick={() => handleQuickAction('chat')}
                  className="px-8 py-3 bg-white text-slate-900 font-semibold rounded-xl hover:bg-slate-100 transition-all duration-300 flex items-center justify-center gap-2"
                >
                  <MessageCircle className="w-5 h-5" />
                  Start Live Chat
                </button>
                <Link
                  to="/contact"
                  className="px-8 py-3 bg-transparent border-2 border-white/30 text-white font-semibold rounded-xl hover:bg-white/10 transition-all duration-300 backdrop-blur-sm"
                >
                  Contact Support
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HelpCenter;