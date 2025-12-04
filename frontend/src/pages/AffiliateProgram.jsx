import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  DollarSign, 
  Link as LinkIcon, 
  BarChart3, 
  Users, 
  Wrench, 
  CheckCircle,
  TrendingUp,
  Award,
  Sparkles,
  ArrowRight,
  ChevronRight,
  Shield,
  Zap,
  Package,
  FileText,
  MessageCircle,
  Globe,
  CreditCard,
  Headphones,
  Star,
  Rocket,
  BadgeCheck,
  Calendar
} from 'lucide-react';

const AffiliateProgram = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [showSignupModal, setShowSignupModal] = useState(false);
  const [signupStep, setSignupStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    website: '',
    socialMedia: '',
    promoMethods: [],
    monthlyTraffic: '',
    agreeTerms: false
  });

  const commissionTiers = [
    {
      level: "Starter",
      commission: "5%",
      requirements: "0-10 sales/month",
      features: [
        "Basic tracking dashboard",
        "Standard commission rate",
        "30-day cookie duration",
        "Email support",
        "Monthly payments"
      ],
      color: "from-blue-500 to-blue-600",
      bg: "bg-gradient-to-br from-blue-50 to-blue-100",
      border: "border-blue-200"
    },
    {
      level: "Pro",
      commission: "8%",
      requirements: "11-50 sales/month",
      features: [
        "Advanced analytics dashboard",
        "Increased commission rate",
        "60-day cookie duration",
        "Priority support",
        "Bi-weekly payments",
        "Dedicated account manager",
        "Early access to new products"
      ],
      color: "from-purple-500 to-purple-600",
      bg: "bg-gradient-to-br from-purple-50 to-purple-100",
      border: "border-purple-200",
      featured: true
    },
    {
      level: "Elite",
      commission: "12%",
      requirements: "50+ sales/month",
      features: [
        "Premium analytics suite",
        "Highest commission rate",
        "90-day cookie duration",
        "Dedicated account manager",
        "Weekly payments",
        "API access",
        "Custom commission deals",
        "Exclusive promotions"
      ],
      color: "from-emerald-500 to-emerald-600",
      bg: "bg-gradient-to-br from-emerald-50 to-emerald-100",
      border: "border-emerald-200"
    }
  ];

  const programBenefits = [
    {
      title: "High Commission Rates",
      description: "Earn up to 12% on every sale you refer with our tiered structure",
      icon: DollarSign,
      color: "text-emerald-600",
      bg: "bg-emerald-50"
    },
    {
      title: "Extended Cookie Duration",
      description: "90-day cookie window ensures you get credit for all conversions",
      icon: Calendar,
      color: "text-blue-600",
      bg: "bg-blue-50"
    },
    {
      title: "Real-Time Analytics",
      description: "Advanced dashboard with real-time tracking and insights",
      icon: BarChart3,
      color: "text-purple-600",
      bg: "bg-purple-50"
    },
    {
      title: "Premium Marketing Tools",
      description: "Professional banners, links, and content to optimize conversions",
      icon: Wrench,
      color: "text-amber-600",
      bg: "bg-amber-50"
    },
    {
      title: "Dedicated Support Team",
      description: "Priority support from our affiliate specialists",
      icon: Headphones,
      color: "text-indigo-600",
      bg: "bg-indigo-50"
    },
    {
      title: "Reliable Payments",
      description: "Automated monthly payments via multiple payment methods",
      icon: CreditCard,
      color: "text-cyan-600",
      bg: "bg-cyan-50"
    }
  ];

  const affiliateResources = [
    {
      title: "Smart Links",
      description: "Intelligent links that adapt to user context",
      count: "25+",
      icon: LinkIcon
    },
    {
      title: "High-Converting Banners",
      description: "Responsive banner ads optimized for conversion",
      count: "50+",
      icon: Package
    },
    {
      title: "Product Data Feeds",
      description: "Real-time product data with automated updates",
      count: "10K+",
      icon: BarChart3
    },
    {
      title: "Developer API",
      description: "Full API access with comprehensive documentation",
      count: "Full Access",
      icon: Zap
    },
    {
      title: "Exclusive Coupons",
      description: "Special discount codes for your audience",
      count: "Monthly Updates",
      icon: DollarSign
    },
    {
      title: "Content Templates",
      description: "Professional content templates and guidelines",
      count: "100+",
      icon: FileText
    }
  ];

  const faqs = [
    {
      question: "How are commissions calculated and paid?",
      answer: "Commissions are calculated as a percentage of the total sale amount (excluding taxes and shipping). We pay affiliates monthly via PayPal, bank transfer, or direct deposit. Minimum payout is $50."
    },
    {
      question: "What's your cookie duration policy?",
      answer: "We offer industry-leading 90-day cookie duration. If someone clicks your link and makes a purchase within 90 days, you earn commission, regardless of when they complete the purchase."
    },
    {
      question: "Can I promote on social media platforms?",
      answer: "Yes, we encourage promotion across all social media platforms. We provide social-optimized links, shareable content, and analytics specifically designed for social media performance tracking."
    },
    {
      question: "Is there any cost to join the program?",
      answer: "No, joining our affiliate program is completely free. We only make money when you make money. There are no hidden fees or subscription costs."
    },
    {
      question: "How accurate is your tracking system?",
      answer: "We use enterprise-grade tracking technology with 99.9% accuracy. Our system captures clicks, conversions, and earnings in real-time with detailed attribution data."
    },
    {
      question: "When can I access my dashboard and stats?",
      answer: "Immediately upon approval. All stats are updated in real-time, allowing you to monitor clicks, conversions, earnings, and performance metrics as they happen."
    }
  ];

  const successStories = [
    {
      name: "Sarah Chen",
      niche: "Tech Review Channel",
      earnings: "$12,450",
      quote: "The 12% commission on premium tech products combined with real-time analytics has made this my highest-converting partnership.",
      avatarColor: "from-blue-500 to-blue-600"
    },
    {
      name: "Marcus Johnson",
      niche: "Lifestyle & Design Blog",
      earnings: "$8,920",
      quote: "The marketing materials are exceptional and my audience loves the curated product selections. Payments are consistently on time.",
      avatarColor: "from-purple-500 to-purple-600"
    },
    {
      name: "The Green Home",
      niche: "Sustainable Living Platform",
      earnings: "$15,300",
      quote: "As a sustainability-focused platform, we appreciate the eco-friendly products and transparent, ethical affiliate partnership.",
      avatarColor: "from-emerald-500 to-emerald-600"
    }
  ];

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    
    if (type === 'checkbox') {
      if (name === 'agreeTerms') {
        setFormData(prev => ({ ...prev, [name]: checked }));
      } else {
        setFormData(prev => ({
          ...prev,
          promoMethods: checked 
            ? [...prev.promoMethods, value]
            : prev.promoMethods.filter(method => method !== value)
        }));
      }
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
  };

  const handleSignupSubmit = (e) => {
    e.preventDefault();
    
    if (signupStep < 3) {
      setSignupStep(signupStep + 1);
    } else {
      console.log('Affiliate signup submitted:', formData);
      alert('Application submitted! We\'ll review your application and get back to you within 48 hours.');
      setShowSignupModal(false);
      setSignupStep(1);
      setFormData({
        name: '',
        email: '',
        website: '',
        socialMedia: '',
        promoMethods: [],
        monthlyTraffic: '',
        agreeTerms: false
      });
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <div className="bg-gradient-to-br from-slate-900 to-slate-800 pt-24 pb-20">
        <div className="container mx-auto px-6 lg:px-8 max-w-7xl">
          <div className="text-center max-w-4xl mx-auto">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full border border-white/20 mb-8">
              <DollarSign className="w-4 h-4 text-white" />
              <span className="text-sm font-medium text-white">Affiliate Program</span>
            </div>

            {/* Main Heading */}
            <h1 className="text-5xl lg:text-6xl font-bold text-white mb-6 tracking-tight">
              Partner with <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">E-Shop</span>
            </h1>
            
            {/* Description */}
            <p className="text-xl text-slate-300 mb-10 max-w-3xl mx-auto leading-relaxed">
              Join our premium affiliate program and earn competitive commissions promoting products you love. 
              Access enterprise-grade tools, real-time analytics, and dedicated support.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => setShowSignupModal(true)}
                className="group inline-flex items-center justify-center gap-3 px-8 py-4 bg-white text-slate-900 font-semibold rounded-xl hover:bg-slate-100 transition-all duration-300 shadow-2xl hover:shadow-3xl transform hover:-translate-y-0.5"
              >
                <Rocket className="w-5 h-5" />
                <span>Apply Now - Free</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <a
                href="#commission"
                className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-transparent border-2 border-white/30 text-white font-semibold rounded-xl hover:bg-white/10 transition-all duration-300 backdrop-blur-sm"
              >
                <DollarSign className="w-5 h-5" />
                <span>View Commission Rates</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Banner */}
      <div className="container mx-auto px-6 lg:px-8 max-w-7xl -mt-10 mb-20">
        <div className="bg-white rounded-2xl border border-slate-200 shadow-xl p-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-4xl font-bold text-slate-900 mb-2">12%</div>
              <div className="text-sm text-slate-600">Max Commission Rate</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-slate-900 mb-2">90 Days</div>
              <div className="text-sm text-slate-600">Cookie Duration</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-slate-900 mb-2">$2.5M+</div>
              <div className="text-sm text-slate-600">Paid to Affiliates</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-slate-900 mb-2">10K+</div>
              <div className="text-sm text-slate-600">Active Partners</div>
            </div>
          </div>
        </div>
      </div>

      {/* Program Benefits */}
      <div className="container mx-auto px-6 lg:px-8 max-w-7xl mb-20">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-slate-100 text-slate-700 rounded-full text-sm font-medium mb-4">
            <Sparkles className="w-4 h-4" />
            Why Partner With Us
          </div>
          <h2 className="text-4xl font-bold text-slate-900 mb-6">
            Premium Partner Experience
          </h2>
          <p className="text-lg text-slate-600 max-w-3xl mx-auto">
            We've built an affiliate program designed for success with enterprise tools and unparalleled support.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {programBenefits.map((benefit, index) => {
            const Icon = benefit.icon;
            return (
              <div key={index} className="group bg-white rounded-2xl border border-slate-200 p-8 hover:shadow-xl hover:-translate-y-2 transition-all duration-500">
                <div className={`w-12 h-12 ${benefit.bg} rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <Icon className={`w-6 h-6 ${benefit.color}`} />
                </div>
                <h3 className="text-xl font-semibold text-slate-900 mb-3">{benefit.title}</h3>
                <p className="text-slate-600 leading-relaxed">{benefit.description}</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Commission Tiers */}
      <div id="commission" className="bg-gradient-to-b from-slate-50 to-white py-20">
        <div className="container mx-auto px-6 lg:px-8 max-w-7xl">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-slate-100 text-slate-700 rounded-full text-sm font-medium mb-4">
              <TrendingUp className="w-4 h-4" />
              Commission Structure
            </div>
            <h2 className="text-4xl font-bold text-slate-900 mb-6">
              Earn More as You Grow
            </h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Our tiered commission structure rewards high-performing affiliates with increased rates and premium benefits.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {commissionTiers.map((tier, index) => (
              <div 
                key={index} 
                className={`relative bg-white rounded-2xl border-2 ${tier.border} overflow-hidden hover:shadow-2xl transition-all duration-500 ${tier.featured ? 'transform lg:scale-105 shadow-lg' : ''}`}
              >
                {tier.featured && (
                  <div className="absolute top-0 left-0 right-0 bg-gradient-to-r from-purple-600 to-purple-700 text-white text-center py-2 text-sm font-semibold">
                    Most Popular
                  </div>
                )}
                
                <div className="p-8">
                  {/* Tier Header */}
                  <div className="text-center mb-8">
                    <div className={`w-16 h-16 ${tier.bg} rounded-2xl flex items-center justify-center mx-auto mb-4`}>
                      <span className={`text-2xl font-bold bg-gradient-to-br ${tier.color} bg-clip-text text-transparent`}>
                        {tier.commission}
                      </span>
                    </div>
                    <h3 className="text-2xl font-bold text-slate-900 mb-2">{tier.level}</h3>
                    <div className="text-sm text-slate-600">{tier.requirements}</div>
                  </div>

                  {/* Features */}
                  <div className="space-y-4 mb-8">
                    {tier.features.map((feature, fIndex) => (
                      <div key={fIndex} className="flex items-start gap-3">
                        <CheckCircle className="w-5 h-5 text-emerald-500 flex-shrink-0 mt-0.5" />
                        <span className="text-slate-700">{feature}</span>
                      </div>
                    ))}
                  </div>

                  {/* CTA Button */}
                  <button
                    onClick={() => setShowSignupModal(true)}
                    className={`w-full py-3 font-semibold rounded-xl transition-all duration-300 ${
                      tier.featured 
                        ? 'bg-gradient-to-r from-slate-900 to-slate-800 text-white hover:from-slate-800 hover:to-slate-700' 
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    {tier.featured ? 'Get Started' : 'Learn More'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Tabs Navigation */}
      <div className="container mx-auto px-6 lg:px-8 max-w-7xl mb-16">
        <div className="border-b border-slate-200">
          <nav className="flex flex-wrap gap-2 lg:gap-8">
            <button
              onClick={() => setActiveTab('resources')}
              className={`py-4 px-1 border-b-2 font-medium text-sm flex items-center gap-2 transition-colors ${
                activeTab === 'resources'
                  ? 'border-slate-900 text-slate-900'
                  : 'border-transparent text-slate-500 hover:text-slate-700'
              }`}
            >
              <Wrench className="w-4 h-4" />
              Resources
            </button>
            <button
              onClick={() => setActiveTab('success')}
              className={`py-4 px-1 border-b-2 font-medium text-sm flex items-center gap-2 transition-colors ${
                activeTab === 'success'
                  ? 'border-slate-900 text-slate-900'
                  : 'border-transparent text-slate-500 hover:text-slate-700'
              }`}
            >
              <Award className="w-4 h-4" />
              Success Stories
            </button>
            <button
              onClick={() => setActiveTab('faq')}
              className={`py-4 px-1 border-b-2 font-medium text-sm flex items-center gap-2 transition-colors ${
                activeTab === 'faq'
                  ? 'border-slate-900 text-slate-900'
                  : 'border-transparent text-slate-500 hover:text-slate-700'
              }`}
            >
              <MessageCircle className="w-4 h-4" />
              FAQ
            </button>
          </nav>
        </div>
      </div>

      {/* Tab Content */}
      <div className="container mx-auto px-6 lg:px-8 max-w-7xl mb-20">
        {/* Resources Tab */}
        {activeTab === 'resources' && (
          <div className="space-y-12">
            <div>
              <div className="flex items-center gap-4 mb-8">
                <div className="w-12 h-12 bg-gradient-to-br from-slate-900 to-slate-800 rounded-xl flex items-center justify-center">
                  <Wrench className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h2 className="text-3xl font-bold text-slate-900">Marketing Resources</h2>
                  <p className="text-slate-600">Professional tools to optimize your promotional efforts</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
                {affiliateResources.map((resource, index) => {
                  const Icon = resource.icon;
                  return (
                    <div key={index} className="group bg-white rounded-2xl border border-slate-200 p-6 hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
                      <div className="flex items-start gap-4">
                        <div className="w-12 h-12 bg-slate-100 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                          <Icon className="w-6 h-6 text-slate-600" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-slate-900 mb-2">{resource.title}</h3>
                          <p className="text-sm text-slate-600 mb-3">{resource.description}</p>
                          <div className="text-sm font-medium text-blue-600">
                            {resource.count} available
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Dashboard Preview */}
              <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-2xl p-8 text-white">
                <div className="flex items-center justify-between mb-8">
                  <div>
                    <h3 className="text-xl font-bold mb-2">Affiliate Dashboard Preview</h3>
                    <p className="text-slate-300">Real-time analytics and performance tracking</p>
                  </div>
                  <div className="flex gap-2">
                    <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                    <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                    <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                  </div>
                </div>
                
                <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 border border-slate-700">
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
                    <div className="bg-slate-900/50 rounded-xl p-4">
                      <div className="text-2xl font-bold text-white mb-1">$1,245</div>
                      <div className="text-slate-300 text-sm">This Month</div>
                    </div>
                    <div className="bg-slate-900/50 rounded-xl p-4">
                      <div className="text-2xl font-bold text-white mb-1">4,520</div>
                      <div className="text-slate-300 text-sm">Total Clicks</div>
                    </div>
                    <div className="bg-slate-900/50 rounded-xl p-4">
                      <div className="text-2xl font-bold text-white mb-1">186</div>
                      <div className="text-slate-300 text-sm">Conversions</div>
                    </div>
                    <div className="bg-slate-900/50 rounded-xl p-4">
                      <div className="text-2xl font-bold text-white mb-1">8.2%</div>
                      <div className="text-slate-300 text-sm">Conversion Rate</div>
                    </div>
                  </div>
                  
                  <div className="bg-slate-900/50 rounded-xl p-6">
                    <div className="flex justify-between items-center mb-6">
                      <div className="text-lg font-semibold text-white">Recent Referrals</div>
                      <button className="px-4 py-2 bg-gradient-to-r from-blue-600 to-blue-700 text-sm font-medium rounded-lg hover:from-blue-700 hover:to-blue-800 transition-all">
                        View All
                      </button>
                    </div>
                    <div className="space-y-4">
                      <div className="flex justify-between items-center py-3 border-b border-slate-700">
                        <div>
                          <div className="font-medium text-white">Order #78945</div>
                          <div className="text-sm text-slate-400">Today, 14:30</div>
                        </div>
                        <div className="text-emerald-400 font-semibold">+$48.60</div>
                      </div>
                      <div className="flex justify-between items-center py-3">
                        <div>
                          <div className="font-medium text-white">Order #78946</div>
                          <div className="text-sm text-slate-400">Today, 16:45</div>
                        </div>
                        <div className="text-emerald-400 font-semibold">+$89.40</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Success Stories Tab */}
        {activeTab === 'success' && (
          <div className="space-y-12">
            <div>
              <div className="flex items-center gap-4 mb-8">
                <div className="w-12 h-12 bg-gradient-to-br from-slate-900 to-slate-800 rounded-xl flex items-center justify-center">
                  <Award className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h2 className="text-3xl font-bold text-slate-900">Partner Success Stories</h2>
                  <p className="text-slate-600">See how top affiliates are achieving outstanding results</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
                {successStories.map((story, index) => (
                  <div key={index} className="group bg-white rounded-2xl border border-slate-200 p-8 hover:shadow-xl hover:-translate-y-2 transition-all duration-500">
                    <div className="flex items-center gap-4 mb-6">
                      <div className={`w-12 h-12 bg-gradient-to-br ${story.avatarColor} rounded-full flex items-center justify-center`}>
                        <span className="text-lg font-semibold text-white">
                          {story.name.split(' ').map(n => n[0]).join('')}
                        </span>
                      </div>
                      <div>
                        <h3 className="font-bold text-slate-900">{story.name}</h3>
                        <div className="text-sm text-slate-600">{story.niche}</div>
                      </div>
                    </div>
                    
                    <div className="mb-6">
                      <p className="text-slate-600 italic">"{story.quote}"</p>
                    </div>
                    
                    <div className="bg-gradient-to-br from-emerald-50 to-emerald-100 rounded-xl p-4 border border-emerald-200">
                      <div className="text-center">
                        <div className="text-2xl font-bold text-emerald-600 mb-1">{story.earnings}</div>
                        <div className="text-sm text-emerald-700">Total Earnings</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Case Study */}
              <div className="bg-gradient-to-br from-slate-50 to-blue-50 rounded-2xl p-8 border border-slate-200">
                <h3 className="text-2xl font-bold text-slate-900 mb-6">Case Study: Tech Review Platform</h3>
                <div className="grid lg:grid-cols-2 gap-8">
                  <div>
                    <h4 className="font-semibold text-slate-900 mb-4 flex items-center gap-2">
                      <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                      Before Partnering With Us
                    </h4>
                    <ul className="space-y-3">
                      <li className="flex items-start gap-3">
                        <svg className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                        <span className="text-slate-600">5% average commission rates across partners</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <svg className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                        <span className="text-slate-600">30-day cookie windows limiting conversions</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <svg className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                        <span className="text-slate-600">Basic tracking tools with delayed reporting</span>
                      </li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold text-slate-900 mb-4 flex items-center gap-2">
                      <div className="w-2 h-2 bg-emerald-500 rounded-full"></div>
                      After Partnering With Us
                    </h4>
                    <ul className="space-y-3">
                      <li className="flex items-start gap-3">
                        <CheckCircle className="w-5 h-5 text-emerald-500 flex-shrink-0 mt-0.5" />
                        <span className="text-slate-600">12% commission on premium products</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <CheckCircle className="w-5 h-5 text-emerald-500 flex-shrink-0 mt-0.5" />
                        <span className="text-slate-600">90-day cookie duration maximizing conversions</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <CheckCircle className="w-5 h-5 text-emerald-500 flex-shrink-0 mt-0.5" />
                        <span className="text-slate-600">Real-time advanced analytics and insights</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* FAQ Tab */}
        {activeTab === 'faq' && (
          <div className="space-y-12">
            <div>
              <div className="flex items-center gap-4 mb-8">
                <div className="w-12 h-12 bg-gradient-to-br from-slate-900 to-slate-800 rounded-xl flex items-center justify-center">
                  <MessageCircle className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h2 className="text-3xl font-bold text-slate-900">Frequently Asked Questions</h2>
                  <p className="text-slate-600">Common questions about our affiliate program</p>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-12">
                {faqs.map((faq, index) => (
                  <div key={index} className="bg-white rounded-2xl border border-slate-200 p-6 hover:shadow-lg transition-all duration-300">
                    <h3 className="font-semibold text-slate-900 mb-3">{faq.question}</h3>
                    <p className="text-slate-600 leading-relaxed">{faq.answer}</p>
                  </div>
                ))}
              </div>

              {/* Program Policies */}
              <div className="bg-gradient-to-br from-slate-50 to-slate-100 rounded-2xl p-8 border border-slate-200">
                <h3 className="text-2xl font-bold text-slate-900 mb-6">Program Policies</h3>
                <div className="grid lg:grid-cols-2 gap-8">
                  <div>
                    <h4 className="font-semibold text-slate-900 mb-4 flex items-center gap-3">
                      <BadgeCheck className="w-5 h-5 text-emerald-500" />
                      Allowed Promotion Methods
                    </h4>
                    <ul className="space-y-3">
                      <li className="flex items-start gap-3">
                        <CheckCircle className="w-5 h-5 text-emerald-500 flex-shrink-0 mt-0.5" />
                        <span className="text-slate-600">Blog posts and detailed product reviews</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <CheckCircle className="w-5 h-5 text-emerald-500 flex-shrink-0 mt-0.5" />
                        <span className="text-slate-600">Social media promotion and content creation</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <CheckCircle className="w-5 h-5 text-emerald-500 flex-shrink-0 mt-0.5" />
                        <span className="text-slate-600">Email newsletters and subscriber lists</span>
                      </li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold text-slate-900 mb-4 flex items-center gap-3">
                      <Shield className="w-5 h-5 text-red-500" />
                      Prohibited Activities
                    </h4>
                    <ul className="space-y-3">
                      <li className="flex items-start gap-3">
                        <svg className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                        <span className="text-slate-600">Cookie stuffing or fraudulent traffic</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <svg className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                        <span className="text-slate-600">Paid search advertising on brand terms</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <svg className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                        <span className="text-slate-600">Incentivized or forced traffic generation</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Final CTA */}
      <div className="bg-gradient-to-br from-slate-900 to-slate-800 py-20">
        <div className="container mx-auto px-6 lg:px-8 max-w-7xl">
          <div className="max-w-4xl mx-auto text-center">
            <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-8">
              <Rocket className="w-8 h-8 text-white" />
            </div>
            <h2 className="text-4xl font-bold text-white mb-6">
              Ready to Start Earning?
            </h2>
            <p className="text-xl text-slate-300 mb-10 max-w-2xl mx-auto">
              Join our premium affiliate program today and start earning competitive commissions 
              with enterprise-grade tools and dedicated support.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => setShowSignupModal(true)}
                className="px-10 py-4 bg-white text-slate-900 font-semibold rounded-xl hover:bg-slate-100 transition-all duration-300 flex items-center justify-center gap-3 text-lg shadow-2xl hover:shadow-3xl transform hover:-translate-y-0.5"
              >
                <Rocket className="w-5 h-5" />
                <span>Apply Now - Free Signup</span>
              </button>
              <Link
                to="/contact"
                className="px-10 py-4 bg-transparent border-2 border-white/30 text-white font-semibold rounded-xl hover:bg-white/10 transition-all duration-300 backdrop-blur-sm"
              >
                Contact Partner Team
              </Link>
            </div>
            <p className="text-slate-400 text-sm mt-8">
              Average approval time: 24-48 hours • No fees or hidden costs
            </p>
          </div>
        </div>
      </div>

      {/* Signup Modal */}
      {showSignupModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-hidden">
            {/* Modal Header */}
            <div className="sticky top-0 bg-white border-b border-slate-200 p-6">
              <div className="flex justify-between items-center mb-4">
                <div>
                  <h2 className="text-2xl font-bold text-slate-900">Join Affiliate Program</h2>
                  <p className="text-slate-600">Step {signupStep} of 3</p>
                </div>
                <button
                  onClick={() => {
                    setShowSignupModal(false);
                    setSignupStep(1);
                  }}
                  className="p-2 hover:bg-slate-100 rounded-xl transition-colors"
                >
                  <svg className="w-6 h-6 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
              
              {/* Progress Bar */}
              <div className="h-2 bg-slate-200 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-slate-900 to-slate-800 transition-all duration-300"
                  style={{ width: `${(signupStep / 3) * 100}%` }}
                ></div>
              </div>
            </div>
            
            <form onSubmit={handleSignupSubmit} className="p-6 overflow-y-auto">
              {/* Step 1: Basic Info */}
              {signupStep === 1 && (
                <div className="space-y-6">
                  <h3 className="text-lg font-semibold text-slate-900">Your Information</h3>
                  
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-3">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        placeholder="John Doe"
                        className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        required
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-3">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="john@example.com"
                        className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        required
                      />
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-3">
                      Website or Blog URL
                    </label>
                    <input
                      type="url"
                      name="website"
                      value={formData.website}
                      onChange={handleInputChange}
                      placeholder="https://yourwebsite.com"
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-3">
                      Social Media Profiles
                    </label>
                    <input
                      type="text"
                      name="socialMedia"
                      value={formData.socialMedia}
                      onChange={handleInputChange}
                      placeholder="Instagram, YouTube, Twitter handles"
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                </div>
              )}

              {/* Step 2: Promotion Details */}
              {signupStep === 2 && (
                <div className="space-y-6">
                  <h3 className="text-lg font-semibold text-slate-900">Promotion Methods</h3>
                  
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-4">
                      How do you plan to promote our products? *
                    </label>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {[
                        "Blog posts & articles",
                        "Social media content",
                        "YouTube videos",
                        "Email newsletters",
                        "Product reviews",
                        "Comparison guides"
                      ].map((method) => (
                        <label key={method} className="flex items-center gap-3 p-3 border border-slate-200 rounded-xl hover:bg-slate-50 cursor-pointer">
                          <input
                            type="checkbox"
                            name="promoMethods"
                            value={method}
                            checked={formData.promoMethods.includes(method)}
                            onChange={handleInputChange}
                            className="rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                          />
                          <span className="text-slate-700">{method}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-3">
                      Estimated Monthly Traffic
                    </label>
                    <select
                      name="monthlyTraffic"
                      value={formData.monthlyTraffic}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option value="">Select traffic range</option>
                      <option value="0-1000">0-1,000 visitors/month</option>
                      <option value="1000-10000">1,000-10,000 visitors/month</option>
                      <option value="10000-50000">10,000-50,000 visitors/month</option>
                      <option value="50000+">50,000+ visitors/month</option>
                    </select>
                  </div>
                </div>
              )}

              {/* Step 3: Terms & Submit */}
              {signupStep === 3 && (
                <div className="space-y-6">
                  <h3 className="text-lg font-semibold text-slate-900">Terms & Agreement</h3>
                  
                  <div className="bg-slate-50 rounded-xl p-6 max-h-60 overflow-y-auto">
                    <h4 className="font-semibold text-slate-900 mb-4">Affiliate Program Agreement</h4>
                    <div className="text-sm text-slate-600 space-y-3">
                      <p>By joining our affiliate program, you agree to promote our products ethically and comply with all program policies.</p>
                      <ul className="list-disc list-inside space-y-2">
                        <li>Maintain honest and transparent promotion methods</li>
                        <li>Comply with all applicable laws and regulations</li>
                        <li>Monthly payments with $50 minimum threshold</li>
                        <li>Right to terminate accounts for policy violations</li>
                        <li>All promotional materials require approval</li>
                      </ul>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-4 p-4 bg-emerald-50 rounded-xl border border-emerald-200">
                    <CheckCircle className="w-6 h-6 text-emerald-600 flex-shrink-0" />
                    <div>
                      <h4 className="font-medium text-emerald-900 mb-1">What happens next?</h4>
                      <p className="text-emerald-800 text-sm">
                        We'll review your application within 24-48 hours. Once approved, you'll get immediate access to your affiliate dashboard, tracking links, and marketing resources.
                      </p>
                    </div>
                  </div>
                  
                  <label className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      name="agreeTerms"
                      checked={formData.agreeTerms}
                      onChange={handleInputChange}
                      className="mt-1 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                      required
                    />
                    <span className="text-sm text-slate-600">
                      I agree to the Affiliate Program Terms and Conditions. I understand that I must comply with all program policies to receive commissions.
                    </span>
                  </label>
                </div>
              )}
              
              <div className="pt-6 mt-6 border-t border-slate-200">
                <div className="flex justify-between">
                  {signupStep > 1 ? (
                    <button
                      type="button"
                      onClick={() => setSignupStep(signupStep - 1)}
                      className="px-6 py-3 text-slate-700 font-medium rounded-xl border border-slate-300 hover:bg-slate-50 transition-colors"
                    >
                      Back
                    </button>
                  ) : (
                    <div></div>
                  )}
                  
                  <button
                    type="submit"
                    className="px-8 py-3 bg-gradient-to-r from-slate-900 to-slate-800 text-white font-semibold rounded-xl hover:from-slate-800 hover:to-slate-700 transition-all duration-300"
                  >
                    {signupStep === 3 ? 'Submit Application' : 'Continue'}
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AffiliateProgram;