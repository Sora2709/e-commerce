import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';

// Import Lucide React icons for a more consistent icon system
import { 
  ShoppingBag, 
  Truck, 
  RefreshCw, 
  Shield, 
  Package,
  ChevronDown,
  ChevronUp,
  Search,
  Mail,
  Phone,
  MessageCircle,
  HelpCircle,
  Globe,
  Clock,
  CreditCard,
  ShieldCheck,
  Package2,
  Users,
  Zap
} from 'lucide-react';

const FAQ = () => {
  const [openSections, setOpenSections] = useState({});
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const toggleSection = (sectionId) => {
    setOpenSections(prev => ({
      ...prev,
      [sectionId]: !prev[sectionId]
    }));
  };

  const faqCategories = [
    { id: 'ordering', name: 'Ordering & Payments', icon: ShoppingBag, color: 'from-blue-500 to-cyan-500' },
    { id: 'shipping', name: 'Shipping & Delivery', icon: Truck, color: 'from-emerald-500 to-green-500' },
    { id: 'returns', name: 'Returns & Refunds', icon: RefreshCw, color: 'from-purple-500 to-violet-500' },
    { id: 'account', name: 'Account & Security', icon: Shield, color: 'from-rose-500 to-pink-500' },
    { id: 'products', name: 'Products & Services', icon: Package, color: 'from-amber-500 to-orange-500' },
  ];

  const faqData = {
    ordering: [
      {
        id: 'order-1',
        question: 'How do I place an order?',
        answer: 'Browse our curated collection, select items you love, add them to your cart, and proceed to checkout. Create an account or log in, enter your shipping details, and complete your secure payment. You\'ll receive a confirmation email immediately.'
      },
      {
        id: 'order-2',
        question: 'What payment methods do you accept?',
        answer: 'We accept all major credit/debit cards (Visa, MasterCard, American Express), PayPal, Apple Pay, Google Pay, and cryptocurrency. All payments are processed through Stripe with bank-level security encryption.'
      },
      {
        id: 'order-3',
        question: 'Is it safe to use my credit card on your website?',
        answer: 'Absolutely. We use Stripe for payment processing, which is PCI-DSS Level 1 certified. Your card details are encrypted and never stored on our servers. We also offer 3D Secure authentication for added protection.'
      },
      {
        id: 'order-4',
        question: 'Can I modify or cancel my order?',
        answer: 'You can modify or cancel your order within 60 minutes of placement via your account dashboard. After this window, please contact our support team immediately—we\'ll do our best to accommodate your request.'
      }
    ],
    shipping: [
      {
        id: 'ship-1',
        question: 'What are your shipping options and costs?',
        answer: 'We offer Standard (5-7 business days, $4.99), Express (2-3 business days, $9.99), and Premium (next business day, $19.99) shipping. Orders over $75 qualify for complimentary standard shipping. All packages include tracking and insurance.'
      },
      {
        id: 'ship-2',
        question: 'How can I track my order?',
        answer: 'Once your order ships, you\'ll receive a tracking link via email and SMS. You can also track orders in real-time by logging into your account and visiting the "Order History" section.'
      },
      {
        id: 'ship-3',
        question: 'Do you ship internationally?',
        answer: 'Yes, we deliver to 60+ countries worldwide. International shipping rates and delivery estimates are calculated at checkout. Duties and taxes are included in the final price for complete transparency.'
      }
    ],
    returns: [
      {
        id: 'return-1',
        question: 'What is your return policy?',
        answer: 'We offer a 30-day return window for most items in original condition with tags attached. Personalized items and certain electronics have specific return conditions. Please refer to individual product pages for details.'
      },
      {
        id: 'return-2',
        question: 'How do I initiate a return?',
        answer: 'Log into your account, navigate to "Order History," select the item, and click "Start Return." We\'ll provide a prepaid return label and instructions. Returns are processed within 1 business day of receipt.'
      },
      {
        id: 'return-3',
        question: 'How long does it take to process a refund?',
        answer: 'Refunds are processed within 24 hours of receiving your return. The funds typically appear in your account within 3-5 business days for cards and 1 business day for PayPal. You\'ll receive email confirmation at each step.'
      }
    ],
    account: [
      {
        id: 'account-1',
        question: 'How do I reset my password?',
        answer: 'Click "Forgot Password" on the login page, enter your email, and follow the secure link sent to your inbox. Password reset links expire after 30 minutes for security. You can also use biometric authentication if enabled.'
      },
      {
        id: 'account-2',
        question: 'How do I update my account information?',
        answer: 'Access "Account Settings" from your profile menu. You can update personal details, shipping addresses, payment methods, and notification preferences. All changes are saved automatically with version history.'
      },
      {
        id: 'account-3',
        question: 'How do I delete my account?',
        answer: 'Visit "Privacy Settings" and click "Delete Account." This action is irreversible and will permanently remove all personal data and order history in compliance with GDPR regulations. Confirm via email for verification.'
      }
    ],
    products: [
      {
        id: 'product-1',
        question: 'Are your products authentic?',
        answer: 'Every product is 100% authentic, sourced directly from brands or authorized distributors. We conduct rigorous quality checks and provide certificates of authenticity for premium items. Your satisfaction is guaranteed.'
      },
      {
        id: 'product-2',
        question: 'Do you offer product warranties?',
        answer: 'Most electronics come with 1-2 year manufacturer warranties. Luxury items include extended care plans. Detailed warranty information is available on each product page. Our support team can assist with warranty claims.'
      },
      {
        id: 'product-3',
        question: 'Can I request a product that\'s out of stock?',
        answer: 'Yes, use the "Notify Me" feature on product pages. We\'ll alert you via email when the item is back in stock. For rare items, consider joining our waitlist for priority access to limited releases.'
      }
    ]
  };

  // Memoized filtered FAQs with search
  const filteredFaqs = useMemo(() => {
    const allFaqs = Object.values(faqData).flat();
    
    if (activeCategory === 'all' && !searchQuery) return allFaqs;
    
    let filtered = activeCategory === 'all' 
      ? allFaqs 
      : faqData[activeCategory] || [];
    
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(faq => 
        faq.question.toLowerCase().includes(query) || 
        faq.answer.toLowerCase().includes(query)
      );
    }
    
    return filtered;
  }, [activeCategory, searchQuery, faqData]);

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Header */}
      <div className="relative overflow-hidden bg-gradient-to-b from-slate-50 to-white">
        <div className="absolute inset-0 bg-grid-slate-100 [mask-image:linear-gradient(0deg,white,rgba(255,255,255,0.6))]" />
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
          <div className="text-center max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-slate-100 rounded-full text-sm font-medium text-slate-600 mb-8">
              <HelpCircle className="w-4 h-4" />
              Support Center
            </div>
            
            <h1 className="text-5xl lg:text-6xl font-bold tracking-tight text-slate-900 mb-6">
              How can we help?
            </h1>
            
            <p className="text-xl text-slate-600 mb-12 max-w-2xl mx-auto leading-relaxed">
              Everything you need to know about our products, services, and policies.
              Can't find what you're looking for?{' '}
              <Link to="/contact" className="text-blue-600 hover:text-blue-700 font-semibold transition-colors">
                Contact our team
              </Link>
            </p>

            {/* Search Bar */}
            <div className="max-w-2xl mx-auto">
              <div className="relative">
                <div className="absolute left-4 top-1/2 transform -translate-y-1/2 text-slate-400">
                  <Search className="w-5 h-5" />
                </div>
                <input
                  type="text"
                  placeholder="Search questions, topics, or keywords..."
                  className="w-full pl-12 pr-4 py-4 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 shadow-lg transition-all duration-200"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
                <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
                  <kbd className="px-2 py-1 text-xs font-semibold text-slate-500 bg-slate-100 rounded">⌘K</kbd>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-24">
        {/* Category Navigation */}
        <div className="mb-16">
          <div className="flex flex-wrap justify-center gap-3">
            <button
              onClick={() => setActiveCategory('all')}
              className={`px-5 py-3 rounded-lg font-medium transition-all duration-200 flex items-center gap-2 ${
                activeCategory === 'all' 
                  ? 'bg-slate-900 text-white shadow-lg' 
                  : 'bg-white text-slate-700 hover:bg-slate-50 border border-slate-200 hover:border-slate-300'
              }`}
            >
              <Zap className="w-4 h-4" />
              <span>All Questions</span>
            </button>
            
            {faqCategories.map(category => {
              const Icon = category.icon;
              return (
                <button
                  key={category.id}
                  onClick={() => setActiveCategory(category.id)}
                  className={`px-5 py-3 rounded-lg font-medium transition-all duration-200 flex items-center gap-2 ${
                    activeCategory === category.id 
                      ? 'bg-gradient-to-r ' + category.color + ' text-white shadow-lg' 
                      : 'bg-white text-slate-700 hover:bg-slate-50 border border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{category.name}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* FAQ List */}
        <div className="max-w-4xl mx-auto">
          {filteredFaqs.length > 0 ? (
            <div className="space-y-3">
              {filteredFaqs.map((faq, index) => (
                <div 
                  key={faq.id} 
                  className="group"
                >
                  <button
                    onClick={() => toggleSection(faq.id)}
                    className="w-full px-8 py-6 text-left bg-white rounded-xl hover:bg-slate-50 transition-all duration-200 border border-slate-200 group-hover:border-slate-300 flex justify-between items-start"
                  >
                    <div className="flex items-start gap-4">
                      <div className={`w-10 h-10 rounded-lg flex items-center justify-center transition-colors ${
                        openSections[faq.id] ? 'bg-blue-50 text-blue-600' : 'bg-slate-100 text-slate-600'
                      }`}>
                        <span className="font-semibold text-sm">Q{index + 1}</span>
                      </div>
                      <div className="text-left">
                        <h3 className="text-lg font-semibold text-slate-900 mb-2">
                          {faq.question}
                        </h3>
                        <p className={`text-sm text-slate-500 transition-all duration-300 ${
                          openSections[faq.id] ? 'max-h-0 opacity-0 overflow-hidden' : 'max-h-full opacity-100'
                        }`}>
                          Click to expand answer
                        </p>
                      </div>
                    </div>
                    <div className="ml-4 flex-shrink-0">
                      {openSections[faq.id] ? (
                        <ChevronUp className="w-5 h-5 text-slate-500" />
                      ) : (
                        <ChevronDown className="w-5 h-5 text-slate-500" />
                      )}
                    </div>
                  </button>
                  
                  <div 
                    className={`overflow-hidden transition-all duration-300 ease-in-out ${
                      openSections[faq.id] ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                    }`}
                  >
                    <div className="px-8 py-6 bg-blue-50 rounded-xl border border-blue-100 mt-3">
                      <div className="flex items-start gap-4">
                        <div className="w-10 h-10 rounded-lg bg-green-100 flex items-center justify-center flex-shrink-0">
                          <span className="font-semibold text-sm text-green-700">A</span>
                        </div>
                        <div>
                          <p className="text-slate-700 leading-relaxed">
                            {faq.answer}
                          </p>
                          {faq.id === 'order-2' && (
                            <div className="mt-4 flex flex-wrap gap-3">
                              <div className="flex items-center gap-2 px-3 py-1 bg-white rounded-lg border border-slate-200">
                                <CreditCard className="w-4 h-4 text-slate-600" />
                                <span className="text-sm font-medium text-slate-700">Cards</span>
                              </div>
                              <div className="flex items-center gap-2 px-3 py-1 bg-white rounded-lg border border-slate-200">
                                <ShieldCheck className="w-4 h-4 text-slate-600" />
                                <span className="text-sm font-medium text-slate-700">PayPal</span>
                              </div>
                              <div className="flex items-center gap-2 px-3 py-1 bg-white rounded-lg border border-slate-200">
                                <Package2 className="w-4 h-4 text-slate-600" />
                                <span className="text-sm font-medium text-slate-700">Apple Pay</span>
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Search className="w-10 h-10 text-slate-400" />
              </div>
              <h3 className="text-2xl font-semibold text-slate-900 mb-3">No results found</h3>
              <p className="text-slate-600 mb-8 max-w-md mx-auto">
                Try searching with different keywords or browse our categories above.
              </p>
            </div>
          )}
        </div>

        {/* Premium Contact Section */}
        <div className="mt-20 max-w-4xl mx-auto">
          <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-2xl overflow-hidden">
            <div className="px-8 py-12 sm:p-16">
              <div className="text-center mb-12">
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full text-sm font-medium text-white mb-6">
                  <Users className="w-4 h-4" />
                  Premium Support
                </div>
                
                <h2 className="text-3xl font-bold text-white mb-4">
                  Still have questions?
                </h2>
                <p className="text-slate-300 text-lg max-w-2xl mx-auto">
                  Our dedicated support team provides personalized assistance with fast response times.
                </p>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/10 hover:border-white/20 transition-all duration-200 group">
                  <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                    <Mail className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="font-semibold text-white text-center mb-2">Email Support</h3>
                  <p className="text-slate-300 text-sm text-center mb-4">Response within 2 hours</p>
                  <a 
                    href="mailto:support@premiumstore.com" 
                    className="block text-center text-blue-300 hover:text-blue-200 font-medium transition-colors"
                  >
                    support@premiumstore.com
                  </a>
                </div>
                
                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/10 hover:border-white/20 transition-all duration-200 group">
                  <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                    <Phone className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="font-semibold text-white text-center mb-2">Phone Support</h3>
                  <p className="text-slate-300 text-sm text-center mb-4">Mon-Sun, 8AM-10PM EST</p>
                  <a 
                    href="tel:+18885551234" 
                    className="block text-center text-blue-300 hover:text-blue-200 font-medium transition-colors"
                  >
                    +1 (888) 555-1234
                  </a>
                </div>
                
                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/10 hover:border-white/20 transition-all duration-200 group">
                  <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                    <MessageCircle className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="font-semibold text-white text-center mb-2">Live Chat</h3>
                  <p className="text-slate-300 text-sm text-center mb-4">Instant 24/7 assistance</p>
                  <button className="w-full py-2 bg-white text-slate-900 font-semibold rounded-lg hover:bg-slate-100 transition-colors">
                    Start Chat
                  </button>
                </div>
              </div>
              
              {/* Stats */}
              <div className="mt-12 pt-8 border-t border-white/10">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-white mb-2">24/7</div>
                    <div className="text-sm text-slate-300">Support Availability</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-white mb-2">2h</div>
                    <div className="text-sm text-slate-300">Avg. Response Time</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-white mb-2">98%</div>
                    <div className="text-sm text-slate-300">Satisfaction Rate</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-white mb-2">60+</div>
                    <div className="text-sm text-slate-300">Countries Supported</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Links */}
        <div className="mt-16 text-center">
          <h3 className="text-lg font-semibold text-slate-900 mb-6">Explore more resources</h3>
          <div className="flex flex-wrap justify-center gap-6">
            <Link to="/shipping" className="flex items-center gap-2 text-slate-600 hover:text-slate-900 transition-colors">
              <Truck className="w-4 h-4" />
              <span>Shipping Guide</span>
            </Link>
            <Link to="/returns" className="flex items-center gap-2 text-slate-600 hover:text-slate-900 transition-colors">
              <RefreshCw className="w-4 h-4" />
              <span>Return Policy</span>
            </Link>
            <Link to="/terms" className="flex items-center gap-2 text-slate-600 hover:text-slate-900 transition-colors">
              <Shield className="w-4 h-4" />
              <span>Terms of Service</span>
            </Link>
            <Link to="/privacy" className="flex items-center gap-2 text-slate-600 hover:text-slate-900 transition-colors">
              <Globe className="w-4 h-4" />
              <span>Privacy Policy</span>
            </Link>
            <Link to="/contact" className="flex items-center gap-2 text-slate-600 hover:text-slate-900 transition-colors">
              <MessageCircle className="w-4 h-4" />
              <span>Contact Us</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FAQ;