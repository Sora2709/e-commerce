import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  Shield,
  FileText,
  ChevronRight,
  Calendar,
  Users,
  Globe,
  Lock,
  Cookie,
  Download,
  Mail,
  Phone,
  MapPin,
  CheckCircle,
  AlertCircle,
  Eye,
  EyeOff,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Building,
  Cpu,
  Database,
  Network,
  Key,
  Bell,
  RefreshCw,
  XCircle,
  ExternalLink
} from 'lucide-react';

const PrivacyPolicy = () => {
  const [activeSection, setActiveSection] = useState('overview');
  const [showTocMobile, setShowTocMobile] = useState(false);
  const [lastUpdated, setLastUpdated] = useState('');

  useEffect(() => {
    const now = new Date();
    setLastUpdated(now.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    }));
  }, []);

  const sections = [
    { id: 'overview', title: 'Overview', icon: Shield },
    { id: 'definitions', title: 'Definitions', icon: FileText },
    { id: 'collection', title: 'Data Collection', icon: Download },
    { id: 'use', title: 'Data Usage', icon: Cpu },
    { id: 'sharing', title: 'Data Sharing', icon: Users },
    { id: 'cookies', title: 'Cookies', icon: Cookie },
    { id: 'security', title: 'Security', icon: Lock },
    { id: 'rights', title: 'Your Rights', icon: ShieldCheck },
    { id: 'retention', title: 'Retention', icon: Database },
    { id: 'children', title: "Children", icon: Globe },
    { id: 'third-party', title: 'Third Parties', icon: Network },
    { id: 'international', title: 'Transfers', icon: Globe },
    { id: 'changes', title: 'Updates', icon: RefreshCw },
    { id: 'contact', title: 'Contact', icon: Mail }
  ];

  const privacyRights = [
    {
      id: 'access',
      title: 'Right to Access',
      description: 'Request a copy of your personal data',
      icon: Eye,
      gradient: 'from-blue-500 to-cyan-500'
    },
    {
      id: 'rectification',
      title: 'Right to Rectify',
      description: 'Correct inaccurate information',
      icon: CheckCircle,
      gradient: 'from-emerald-500 to-green-500'
    },
    {
      id: 'erasure',
      title: 'Right to Erasure',
      description: 'Request deletion of your data',
      icon: XCircle,
      gradient: 'from-rose-500 to-pink-500'
    },
    {
      id: 'restriction',
      title: 'Right to Restrict',
      description: 'Limit how we use your data',
      icon: AlertCircle,
      gradient: 'from-amber-500 to-orange-500'
    },
    {
      id: 'portability',
      title: 'Data Portability',
      description: 'Receive your data in usable format',
      icon: Download,
      gradient: 'from-purple-500 to-violet-500'
    },
    {
      id: 'objection',
      title: 'Right to Object',
      description: 'Object to certain processing',
      icon: Bell,
      gradient: 'from-indigo-500 to-blue-500'
    }
  ];

  const dataTypes = [
    {
      category: 'Account Data',
      items: ['Name & Contact', 'Credentials', 'Profile Info', 'Preferences'],
      icon: Users,
      color: 'text-blue-500'
    },
    {
      category: 'Transaction Data',
      items: ['Order History', 'Payment Info', 'Shipping Address', 'Billing Info'],
      icon: FileText,
      color: 'text-emerald-500'
    },
    {
      category: 'Technical Data',
      items: ['IP Address', 'Device Info', 'Browser Type', 'Usage Patterns'],
      icon: Cpu,
      color: 'text-purple-500'
    },
    {
      category: 'Marketing Data',
      items: ['Cookie Data', 'Preferences', 'Engagement', 'Feedback'],
      icon: Bell,
      color: 'text-amber-500'
    }
  ];

  const cookieTypes = [
    {
      type: 'Essential',
      purpose: 'Required for site functionality',
      duration: 'Session',
      examples: ['Authentication', 'Security', 'Shopping cart'],
      required: true
    },
    {
      type: 'Performance',
      purpose: 'Analytics and improvements',
      duration: '2 years',
      examples: ['Google Analytics', 'Heatmaps', 'Error tracking'],
      required: false
    },
    {
      type: 'Functional',
      purpose: 'Enhanced features',
      duration: '1 year',
      examples: ['Preferences', 'Language', 'Settings'],
      required: false
    },
    {
      type: 'Marketing',
      purpose: 'Advertising & targeting',
      duration: '18 months',
      examples: ['Retargeting', 'Social media', 'Personalized ads'],
      required: false
    }
  ];

  const handleSectionClick = (sectionId) => {
    setActiveSection(sectionId);
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
    setShowTocMobile(false);
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <div className="relative overflow-hidden bg-gradient-to-br from-slate-900 to-slate-800">
        <div className="absolute inset-0 bg-grid-white/10 [mask-image:linear-gradient(0deg,transparent,black)]" />
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full text-sm font-medium text-white mb-6">
              <Shield className="w-4 h-4" />
              Privacy Policy
            </div>
            
            <h1 className="text-5xl lg:text-6xl font-bold text-white mb-6">
              Protecting Your Privacy
            </h1>
            
            <p className="text-xl text-slate-300 mb-8 max-w-3xl mx-auto">
              Our commitment to transparency and data protection. Last updated: {lastUpdated}
            </p>
            
            <div className="flex flex-wrap justify-center gap-4">
              <button
                onClick={() => handleSectionClick('overview')}
                className="px-6 py-3 bg-gradient-to-r from-blue-500 to-indigo-500 text-white font-semibold rounded-xl hover:from-blue-600 hover:to-indigo-600 transition-all shadow-lg hover:shadow-xl"
              >
                Read Policy
              </button>
              <button
                onClick={() => handleSectionClick('rights')}
                className="px-6 py-3 bg-white/10 backdrop-blur-sm text-white font-semibold rounded-xl hover:bg-white/20 transition-all border border-white/20"
              >
                Your Rights
              </button>
              <Link
                to="/data-request"
                className="px-6 py-3 bg-transparent text-white font-semibold rounded-xl hover:bg-white/10 transition-all border border-white/20 flex items-center gap-2"
              >
                Data Request
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile TOC Toggle */}
      <div className="lg:hidden sticky top-0 z-40 bg-white border-b border-slate-200">
        <button
          onClick={() => setShowTocMobile(!showTocMobile)}
          className="w-full px-6 py-4 flex items-center justify-between text-slate-900 font-semibold"
        >
          <div className="flex items-center gap-3">
            <FileText className="w-5 h-5 text-slate-500" />
            Table of Contents
          </div>
          <ChevronRight className={`w-5 h-5 text-slate-500 transition-transform ${showTocMobile ? 'rotate-90' : ''}`} />
        </button>
        
        {showTocMobile && (
          <div className="px-6 pb-4 bg-white border-t border-slate-100">
            <nav className="space-y-2">
              {sections.map((section) => {
                const Icon = section.icon;
                return (
                  <button
                    key={section.id}
                    onClick={() => handleSectionClick(section.id)}
                    className={`w-full text-left px-4 py-3 rounded-lg flex items-center gap-3 transition-colors ${
                      activeSection === section.id
                        ? 'bg-blue-50 text-blue-600 font-semibold'
                        : 'text-slate-700 hover:text-slate-900 hover:bg-slate-50'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    {section.title}
                  </button>
                );
              })}
            </nav>
          </div>
        )}
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Desktop TOC */}
          <div className="hidden lg:block lg:w-1/4">
            <div className="sticky top-24">
              <div className="bg-white rounded-2xl border border-slate-200 p-6">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-xl flex items-center justify-center">
                    <FileText className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h2 className="font-bold text-slate-900">Contents</h2>
                    <p className="text-sm text-slate-500">Navigate to sections</p>
                  </div>
                </div>
                
                <nav className="space-y-2">
                  {sections.map((section) => {
                    const Icon = section.icon;
                    return (
                      <button
                        key={section.id}
                        onClick={() => handleSectionClick(section.id)}
                        className={`w-full text-left px-4 py-3 rounded-xl flex items-center gap-3 transition-all duration-300 ${
                          activeSection === section.id
                            ? 'bg-gradient-to-r from-blue-50 to-indigo-50 text-blue-600 font-semibold border border-blue-200'
                            : 'text-slate-700 hover:text-slate-900 hover:bg-slate-50'
                        }`}
                      >
                        <Icon className="w-5 h-5" />
                        <span className="flex-1">{section.title}</span>
                        {activeSection === section.id && (
                          <ChevronRight className="w-4 h-4" />
                        )}
                      </button>
                    );
                  })}
                </nav>
                
                <div className="mt-8 pt-6 border-t border-slate-200">
                  <h3 className="text-sm font-semibold text-slate-900 mb-3">Quick Actions</h3>
                  <div className="space-y-2">
                    <Link
                      to="/data-request"
                      className="flex items-center gap-2 text-sm text-blue-500 hover:text-blue-600 px-3 py-2 hover:bg-blue-50 rounded-lg"
                    >
                      <ShieldCheck className="w-4 h-4" />
                      Submit Data Request
                    </Link>
                    <button
                      onClick={() => handleSectionClick('cookies')}
                      className="flex items-center gap-2 text-sm text-blue-500 hover:text-blue-600 px-3 py-2 hover:bg-blue-50 rounded-lg"
                    >
                      <Cookie className="w-4 h-4" />
                      Cookie Settings
                    </button>
                    <Link
                      to="/contact"
                      className="flex items-center gap-2 text-sm text-blue-500 hover:text-blue-600 px-3 py-2 hover:bg-blue-50 rounded-lg"
                    >
                      <Mail className="w-4 h-4" />
                      Contact Privacy Team
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Policy Content */}
          <div className="lg:w-3/4">
            {/* Notice Banner */}
            <div className="mb-8">
              <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl p-6 border border-blue-200">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Shield className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-slate-900 mb-2">Transparency First</h3>
                    <p className="text-slate-700">
                      This policy explains how we collect, use, and protect your personal data. We comply with GDPR, CCPA, and other data protection regulations.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Overview Section */}
            <section id="overview" className="scroll-mt-24 mb-12">
              <div className="bg-white rounded-2xl border border-slate-200 p-8">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-xl flex items-center justify-center">
                    <Shield className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-slate-900">1. Overview</h2>
                    <p className="text-slate-600">Our commitment to your privacy</p>
                  </div>
                </div>
                
                <div className="prose prose-slate max-w-none">
                  <p className="text-slate-700 mb-4">
                    TechShop Inc. ("we," "our," or "us") is committed to protecting your privacy and being transparent about our data practices. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use our platform.
                  </p>
                  <p className="text-slate-700">
                    We are committed to compliance with applicable privacy laws, including the General Data Protection Regulation (GDPR), California Consumer Privacy Act (CCPA), and other global data protection regulations.
                  </p>
                </div>
              </div>
            </section>

            {/* Data Collection Section */}
            <section id="collection" className="scroll-mt-24 mb-12">
              <div className="bg-white rounded-2xl border border-slate-200 p-8">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 bg-gradient-to-r from-emerald-500 to-green-500 rounded-xl flex items-center justify-center">
                    <Download className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-slate-900">2. Data Collection</h2>
                    <p className="text-slate-600">What information we collect</p>
                  </div>
                </div>
                
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
                  {dataTypes.map((dataType, index) => {
                    const Icon = dataType.icon;
                    return (
                      <div key={index} className="bg-slate-50 rounded-xl p-6">
                        <div className="flex items-center gap-3 mb-4">
                          <Icon className={`w-6 h-6 ${dataType.color}`} />
                          <h3 className="font-semibold text-slate-900">{dataType.category}</h3>
                        </div>
                        <ul className="space-y-2">
                          {dataType.items.map((item, idx) => (
                            <li key={idx} className="text-slate-700 text-sm flex items-center gap-2">
                              <div className="w-1.5 h-1.5 bg-slate-400 rounded-full" />
                              {item}
                            </li>
                          ))}
                        </ul>
                      </div>
                    );
                  })}
                </div>
                
                <div className="bg-blue-50 rounded-xl p-6 border border-blue-100">
                  <h3 className="font-semibold text-slate-900 mb-3">Collection Methods</h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="bg-white rounded-lg p-4">
                      <h4 className="font-medium text-slate-900 mb-2">Direct Input</h4>
                      <p className="text-sm text-slate-600">Information you provide directly</p>
                    </div>
                    <div className="bg-white rounded-lg p-4">
                      <h4 className="font-medium text-slate-900 mb-2">Automatic Collection</h4>
                      <p className="text-sm text-slate-600">Through cookies and tracking</p>
                    </div>
                    <div className="bg-white rounded-lg p-4">
                      <h4 className="font-medium text-slate-900 mb-2">Third Parties</h4>
                      <p className="text-sm text-slate-600">Partners and service providers</p>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Your Rights Section */}
            <section id="rights" className="scroll-mt-24 mb-12">
              <div className="bg-white rounded-2xl border border-slate-200 p-8">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-violet-500 rounded-xl flex items-center justify-center">
                    <ShieldCheck className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-slate-900">3. Your Privacy Rights</h2>
                    <p className="text-slate-600">Control over your personal data</p>
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
                  {privacyRights.map((right) => {
                    const Icon = right.icon;
                    return (
                      <div key={right.id} className="group bg-white rounded-xl border border-slate-200 p-6 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                        <div className={`w-12 h-12 bg-gradient-to-r ${right.gradient} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                          <Icon className="w-6 h-6 text-white" />
                        </div>
                        <h3 className="font-semibold text-slate-900 mb-2">{right.title}</h3>
                        <p className="text-slate-600 text-sm mb-4">{right.description}</p>
                        <button className="text-blue-500 hover:text-blue-600 font-medium text-sm flex items-center gap-1">
                          Learn more
                          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </button>
                      </div>
                    );
                  })}
                </div>
                
                <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-6 border border-blue-200">
                  <h3 className="font-semibold text-slate-900 mb-4">Exercise Your Rights</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="bg-white rounded-lg p-6">
                      <h4 className="font-bold text-slate-900 mb-3">Self-Service Options</h4>
                      <ul className="space-y-3">
                        <li className="flex items-center gap-3">
                          <CheckCircle className="w-5 h-5 text-emerald-500" />
                          <span className="text-slate-700">Update preferences in account settings</span>
                        </li>
                        <li className="flex items-center gap-3">
                          <CheckCircle className="w-5 h-5 text-emerald-500" />
                          <span className="text-slate-700">Manage cookies via preference center</span>
                        </li>
                        <li className="flex items-center gap-3">
                          <CheckCircle className="w-5 h-5 text-emerald-500" />
                          <span className="text-slate-700">Unsubscribe from marketing emails</span>
                        </li>
                      </ul>
                    </div>
                    <div className="bg-white rounded-lg p-6">
                      <h4 className="font-bold text-slate-900 mb-3">Submit a Request</h4>
                      <p className="text-slate-700 mb-4">
                        For other requests, use our Data Request Form. We'll verify your identity and respond within 30 days.
                      </p>
                      <Link
                        to="/data-request"
                        className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-500 to-indigo-500 text-white rounded-lg hover:opacity-90 transition-opacity"
                      >
                        <ShieldCheck className="w-4 h-4" />
                        Submit Data Request
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Cookies Section */}
            <section id="cookies" className="scroll-mt-24 mb-12">
              <div className="bg-white rounded-2xl border border-slate-200 p-8">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 bg-gradient-to-r from-amber-500 to-orange-500 rounded-xl flex items-center justify-center">
                    <Cookie className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-slate-900">4. Cookies & Tracking</h2>
                    <p className="text-slate-600">How we use tracking technologies</p>
                  </div>
                </div>
                
                <div className="mb-8">
                  <div className="bg-gradient-to-r from-amber-50 to-orange-50 rounded-xl p-6 border border-amber-200 mb-6">
                    <div className="flex items-start gap-4">
                      <Cookie className="w-8 h-8 text-amber-500 flex-shrink-0 mt-1" />
                      <div>
                        <h3 className="font-bold text-slate-900 mb-2">Cookie Consent</h3>
                        <p className="text-slate-700 mb-4">
                          We use cookies to enhance your experience. You can manage your preferences at any time.
                        </p>
                        <button className="px-4 py-2 bg-gradient-to-r from-amber-500 to-orange-500 text-white rounded-lg hover:opacity-90 transition-opacity font-medium">
                          Manage Cookie Preferences
                        </button>
                      </div>
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    {cookieTypes.map((cookie, index) => (
                      <div key={index} className="bg-slate-50 rounded-xl p-6">
                        <div className="flex items-center justify-between mb-4">
                          <div className="flex items-center gap-3">
                            <h3 className="font-semibold text-slate-900">{cookie.type}</h3>
                            {cookie.required && (
                              <span className="px-2 py-1 bg-blue-100 text-blue-700 text-xs font-medium rounded">
                                Required
                              </span>
                            )}
                          </div>
                          <span className="text-sm text-slate-600">{cookie.duration}</span>
                        </div>
                        <p className="text-slate-700 mb-3">{cookie.purpose}</p>
                        <div className="flex flex-wrap gap-2">
                          {cookie.examples.map((example, idx) => (
                            <span key={idx} className="px-3 py-1 bg-white text-slate-700 text-sm rounded-lg border border-slate-200">
                              {example}
                            </span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </section>

            {/* Security Section */}
            <section id="security" className="scroll-mt-24 mb-12">
              <div className="bg-white rounded-2xl border border-slate-200 p-8">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 bg-gradient-to-r from-emerald-500 to-green-500 rounded-xl flex items-center justify-center">
                    <Lock className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-slate-900">5. Data Security</h2>
                    <p className="text-slate-600">Protecting your information</p>
                  </div>
                </div>
                
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  <div>
                    <h3 className="font-semibold text-slate-900 mb-4">Technical Measures</h3>
                    <div className="space-y-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-lg flex items-center justify-center">
                          <Key className="w-5 h-5 text-white" />
                        </div>
                        <div>
                          <h4 className="font-medium text-slate-900">Encryption</h4>
                          <p className="text-sm text-slate-600">256-bit SSL/TLS encryption for data in transit</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-violet-500 rounded-lg flex items-center justify-center">
                          <Cpu className="w-5 h-5 text-white" />
                        </div>
                        <div>
                          <h4 className="font-medium text-slate-900">Infrastructure</h4>
                          <p className="text-sm text-slate-600">Enterprise-grade cloud infrastructure with redundancy</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-gradient-to-r from-emerald-500 to-green-500 rounded-lg flex items-center justify-center">
                          <Shield className="w-5 h-5 text-white" />
                        </div>
                        <div>
                          <h4 className="font-medium text-slate-900">Access Control</h4>
                          <p className="text-sm text-slate-600">Multi-factor authentication and role-based access</p>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div>
                    <h3 className="font-semibold text-slate-900 mb-4">Organizational Measures</h3>
                    <div className="space-y-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-gradient-to-r from-amber-500 to-orange-500 rounded-lg flex items-center justify-center">
                          <Users className="w-5 h-5 text-white" />
                        </div>
                        <div>
                          <h4 className="font-medium text-slate-900">Employee Training</h4>
                          <p className="text-sm text-slate-600">Regular privacy and security training</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-gradient-to-r from-rose-500 to-pink-500 rounded-lg flex items-center justify-center">
                          <AlertCircle className="w-5 h-5 text-white" />
                        </div>
                        <div>
                          <h4 className="font-medium text-slate-900">Incident Response</h4>
                          <p className="text-sm text-slate-600">24/7 monitoring and response protocols</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-gradient-to-r from-slate-500 to-slate-700 rounded-lg flex items-center justify-center">
                          <FileText className="w-5 h-5 text-white" />
                        </div>
                        <div>
                          <h4 className="font-medium text-slate-900">Compliance</h4>
                          <p className="text-sm text-slate-600">Regular audits and compliance assessments</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Contact Section */}
            <section id="contact" className="scroll-mt-24 mb-12">
              <div className="bg-white rounded-2xl border border-slate-200 p-8">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-xl flex items-center justify-center">
                    <Mail className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-slate-900">6. Contact Us</h2>
                    <p className="text-slate-600">Get in touch with our privacy team</p>
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                  <div className="bg-slate-50 rounded-xl p-6">
                    <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-lg flex items-center justify-center mb-4">
                      <Mail className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="font-semibold text-slate-900 mb-2">General Inquiries</h3>
                    <a href="mailto:privacy@techshop.com" className="text-blue-500 hover:text-blue-600">
                      privacy@techshop.com
                    </a>
                  </div>
                  
                  <div className="bg-slate-50 rounded-xl p-6">
                    <div className="w-12 h-12 bg-gradient-to-r from-emerald-500 to-green-500 rounded-lg flex items-center justify-center mb-4">
                      <ShieldCheck className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="font-semibold text-slate-900 mb-2">Data Protection Officer</h3>
                    <a href="mailto:dpo@techshop.com" className="text-blue-500 hover:text-blue-600">
                      dpo@techshop.com
                    </a>
                  </div>
                  
                  <div className="bg-slate-50 rounded-xl p-6">
                    <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-violet-500 rounded-lg flex items-center justify-center mb-4">
                      <Phone className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="font-semibold text-slate-900 mb-2">Phone</h3>
                    <a href="tel:+15551234567" className="text-slate-700">
                      +1 (555) 123-4567
                    </a>
                  </div>
                </div>
                
                <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-6 border border-blue-200">
                  <div className="flex items-start gap-4">
                    <MapPin className="w-6 h-6 text-blue-500 flex-shrink-0 mt-1" />
                    <div>
                      <h3 className="font-semibold text-slate-900 mb-2">Mailing Address</h3>
                      <div className="text-slate-700">
                        <p>TechShop Inc.</p>
                        <p>Attn: Privacy Department</p>
                        <p>123 Innovation Drive</p>
                        <p>San Francisco, CA 94107</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Footer */}
            <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-2xl overflow-hidden">
              <div className="px-8 py-12 lg:p-16">
                <div className="max-w-3xl mx-auto text-center">
                  <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full text-sm font-medium text-white mb-6">
                    <Sparkles className="w-4 h-4" />
                    Stay Informed
                  </div>
                  
                  <h2 className="text-3xl font-bold text-white mb-4">
                    Privacy Updates
                  </h2>
                  <p className="text-slate-300 text-lg mb-8">
                    We'll notify you of significant changes to our privacy practices.
                  </p>
                  
                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Link
                      to="/terms"
                      className="px-6 py-3 bg-white text-slate-900 font-semibold rounded-xl hover:bg-slate-100 transition-all"
                    >
                      View Terms
                    </Link>
                    <Link
                      to="/contact"
                      className="px-6 py-3 bg-transparent border-2 border-white/30 text-white font-semibold rounded-xl hover:bg-white/10 transition-all"
                    >
                      Contact Support
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicy;