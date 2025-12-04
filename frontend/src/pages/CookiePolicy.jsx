import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Shield, 
  Cookie, 
  Settings, 
  Globe, 
  Bell, 
  CheckCircle,
  AlertCircle,
  ChevronRight,
  X,
  BarChart3,
  Target,
  Users,
  Lock,
  Eye,
  Trash2,
  Download,
  Mail,
  ExternalLink,
  Clock,
  Filter,
  Search,
  Calendar,
  FileText,
  Smartphone,
  ShieldCheck,
  EyeOff,
  Network,
  Smartphone as Device,
  Shield as Security,
  Database
} from 'lucide-react';

const CookiePolicy = () => {
  const [activeSection, setActiveSection] = useState('overview');
  const [cookiePreferences, setCookiePreferences] = useState({
    essential: true,
    performance: true,
    functional: true,
    marketing: false,
    analytics: false,
    advertising: false
  });
  const [searchQuery, setSearchQuery] = useState('');

  const sections = [
    { id: 'overview', title: 'Overview', icon: Shield },
    { id: 'what-are-cookies', title: 'What Are Cookies?', icon: Cookie },
    { id: 'types-cookies', title: 'Cookie Types', icon: Settings },
    { id: 'purposes', title: 'Purposes', icon: Target },
    { id: 'third-party', title: 'Third-Party', icon: Globe },
    { id: 'managing-cookies', title: 'Managing Cookies', icon: Filter },
    { id: 'do-not-track', title: 'Do Not Track', icon: EyeOff },
    { id: 'your-rights', title: 'Your Rights', icon: ShieldCheck },
    { id: 'updates', title: 'Updates', icon: Bell },
    { id: 'contact', title: 'Contact', icon: Mail }
  ];

  const cookieDetails = [
    {
      id: 'essential',
      name: 'Essential',
      description: 'Required for basic website functionality',
      examples: ['Session management', 'Authentication', 'Security features', 'Load balancing'],
      duration: 'Session or 24h',
      required: true,
      icon: Lock,
      color: 'from-blue-500 to-blue-600'
    },
    {
      id: 'performance',
      name: 'Performance',
      description: 'Measure website performance and usage',
      examples: ['Google Analytics', 'Page load times', 'Error tracking', 'Navigation patterns'],
      duration: '30m - 2 years',
      required: false,
      icon: BarChart3,
      color: 'from-emerald-500 to-emerald-600'
    },
    {
      id: 'functional',
      name: 'Functional',
      description: 'Remember your preferences and settings',
      examples: ['Language settings', 'Region preferences', 'Login information', 'Cart items'],
      duration: 'Up to 1 year',
      required: false,
      icon: Settings,
      color: 'from-purple-500 to-purple-600'
    },
    {
      id: 'marketing',
      name: 'Marketing',
      description: 'Deliver personalized advertisements',
      examples: ['Facebook Pixel', 'Retargeting', 'Ad performance', 'Campaign tracking'],
      duration: '90d - 2 years',
      required: false,
      icon: Target,
      color: 'from-rose-500 to-rose-600'
    },
    {
      id: 'analytics',
      name: 'Analytics',
      description: 'Understand user behavior and patterns',
      examples: ['Visitor analytics', 'Conversion tracking', 'User flow analysis', 'A/B testing'],
      duration: '26 months',
      required: false,
      icon: Database,
      color: 'from-amber-500 to-amber-600'
    },
    {
      id: 'advertising',
      name: 'Advertising',
      description: 'Target advertising across networks',
      examples: ['Ad personalization', 'Cross-site tracking', 'Audience building', 'Frequency capping'],
      duration: '18 months',
      required: false,
      icon: Users,
      color: 'from-indigo-500 to-indigo-600'
    }
  ];

  const formatDate = () => {
    return new Date().toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const handlePreferenceChange = (cookieType) => {
    if (cookieType === 'essential') return;
    setCookiePreferences(prev => ({
      ...prev,
      [cookieType]: !prev[cookieType]
    }));
  };

  const handleSavePreferences = () => {
    localStorage.setItem('cookiePreferences', JSON.stringify(cookiePreferences));
    // Show success toast
    const event = new CustomEvent('toast', {
      detail: { 
        message: 'Cookie preferences saved',
        type: 'success'
      }
    });
    window.dispatchEvent(event);
  };

  const handleAcceptAll = () => {
    const allAccepted = Object.keys(cookiePreferences).reduce((acc, key) => ({
      ...acc,
      [key]: true
    }), {});
    setCookiePreferences(allAccepted);
    handleSavePreferences();
  };

  const handleRejectAll = () => {
    const rejected = Object.keys(cookiePreferences).reduce((acc, key) => ({
      ...acc,
      [key]: key === 'essential'
    }), {});
    setCookiePreferences(rejected);
    handleSavePreferences();
  };

  const filteredSections = sections.filter(section =>
    section.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 via-white to-gray-50">
      {/* Header */}
      <div className="sticky top-0 z-50 bg-white/80 backdrop-blur-lg border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-gradient-to-br from-gray-900 to-gray-800 rounded-xl flex items-center justify-center">
                <Cookie className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Cookie Policy</h1>
                <p className="text-sm text-gray-600">Last updated: {formatDate()}</p>
              </div>
            </div>
            
            <div className="flex items-center gap-4">
              <div className="relative flex-1 md:max-w-md">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search policy..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-12 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-gray-900 focus:border-transparent transition-all"
                />
              </div>
              
              <div className="flex gap-3">
                <Link
                  to="/privacy"
                  className="px-4 py-2.5 text-sm font-medium text-gray-700 hover:text-gray-900 bg-white border border-gray-300 rounded-xl hover:border-gray-400 transition-colors"
                >
                  Privacy
                </Link>
                <Link
                  to="/terms"
                  className="px-4 py-2.5 text-sm font-medium text-gray-700 hover:text-gray-900 bg-white border border-gray-300 rounded-xl hover:border-gray-400 transition-colors"
                >
                  Terms
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar Navigation */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 space-y-8">
              {/* Cookie Manager */}
              <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl flex items-center justify-center">
                    <Settings className="w-5 h-5 text-gray-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">Cookie Preferences</h3>
                    <p className="text-sm text-gray-600">Manage your settings</p>
                  </div>
                </div>
                
                <div className="space-y-4 mb-6">
                  {cookieDetails.map((cookie) => {
                    const Icon = cookie.icon;
                    return (
                      <div key={cookie.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                        <div className="flex items-center gap-3">
                          <div className={`w-8 h-8 bg-gradient-to-br ${cookie.color} rounded-lg flex items-center justify-center`}>
                            <Icon className="w-4 h-4 text-white" />
                          </div>
                          <div>
                            <p className="text-sm font-medium text-gray-900">{cookie.name}</p>
                            <p className="text-xs text-gray-600 truncate max-w-[120px]">{cookie.description}</p>
                          </div>
                        </div>
                        <label className="relative inline-flex items-center cursor-pointer">
                          <input
                            type="checkbox"
                            className="sr-only peer"
                            checked={cookiePreferences[cookie.id]}
                            onChange={() => handlePreferenceChange(cookie.id)}
                            disabled={cookie.required}
                          />
                          <div className={`w-10 h-6 rounded-full peer ${cookie.required ? 'bg-blue-400' : 'bg-gray-300'} peer-checked:bg-gradient-to-r ${cookie.color} peer-disabled:opacity-50 transition-colors`}>
                            <div className={`absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white transition-transform ${cookiePreferences[cookie.id] ? 'translate-x-full' : ''}`}></div>
                          </div>
                        </label>
                      </div>
                    );
                  })}
                </div>
                
                <div className="space-y-3">
                  <button
                    onClick={handleAcceptAll}
                    className="w-full px-4 py-2.5 bg-gradient-to-r from-gray-900 to-gray-800 text-white font-medium rounded-xl hover:from-gray-800 hover:to-gray-700 transition-all duration-200"
                  >
                    Accept All
                  </button>
                  <button
                    onClick={handleRejectAll}
                    className="w-full px-4 py-2.5 bg-white text-gray-700 font-medium rounded-xl border border-gray-300 hover:bg-gray-50 transition-colors"
                  >
                    Reject Non-Essential
                  </button>
                  <button
                    onClick={handleSavePreferences}
                    className="w-full px-4 py-2.5 bg-gradient-to-r from-blue-600 to-blue-500 text-white font-medium rounded-xl hover:from-blue-700 hover:to-blue-600 transition-all duration-200 flex items-center justify-center gap-2"
                  >
                    <CheckCircle className="w-4 h-4" />
                    Save Preferences
                  </button>
                </div>
              </div>

              {/* Table of Contents */}
              <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6">
                <h3 className="font-semibold text-gray-900 mb-4">Contents</h3>
                <nav className="space-y-2">
                  {filteredSections.map((section) => {
                    const Icon = section.icon;
                    return (
                      <button
                        key={section.id}
                        onClick={() => {
                          setActiveSection(section.id);
                          document.getElementById(section.id)?.scrollIntoView({ behavior: 'smooth' });
                        }}
                        className={`flex items-center gap-3 w-full px-3 py-2.5 rounded-xl transition-all duration-200 ${
                          activeSection === section.id
                            ? 'bg-gradient-to-r from-gray-50 to-gray-100 text-gray-900 border border-gray-200'
                            : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                        }`}
                      >
                        <Icon className="w-4 h-4" />
                        <span className="text-sm font-medium">{section.title}</span>
                        {activeSection === section.id && (
                          <ChevronRight className="w-4 h-4 ml-auto text-gray-400" />
                        )}
                      </button>
                    );
                  })}
                </nav>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            <div className="space-y-8">
              {/* Overview Section */}
              <section id="overview" className="scroll-mt-32">
                <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-8">
                  <div className="flex items-center gap-4 mb-8">
                    <div className="w-12 h-12 bg-gradient-to-br from-gray-900 to-gray-800 rounded-xl flex items-center justify-center">
                      <Shield className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h2 className="text-3xl font-bold text-gray-900">Cookie Policy</h2>
                      <p className="text-gray-600">Transparency in how we use cookies and tracking technologies</p>
                    </div>
                  </div>
                  
                  <div className="prose prose-gray max-w-none">
                    <p className="text-lg text-gray-700 mb-6">
                      This Cookie Policy explains how <strong>TechShop</strong> uses cookies and similar tracking technologies when you visit our website. 
                      We're committed to transparency about our data practices and your privacy choices.
                    </p>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                      <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl p-6">
                        <div className="flex items-center gap-3 mb-4">
                          <Eye className="w-5 h-5 text-gray-600" />
                          <h3 className="font-semibold text-gray-900">Purpose</h3>
                        </div>
                        <p className="text-gray-700">
                          Learn about the cookies we use and their purposes to make informed choices about your privacy.
                        </p>
                      </div>
                      
                      <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl p-6">
                        <div className="flex items-center gap-3 mb-4">
                          <Settings className="w-5 h-5 text-gray-600" />
                          <h3 className="font-semibold text-gray-900">Control</h3>
                        </div>
                        <p className="text-gray-700">
                          Manage your cookie preferences at any time using our cookie manager or browser settings.
                        </p>
                      </div>
                    </div>
                    
                    <div className="border-t border-gray-200 pt-8">
                      <div className="flex items-center gap-3">
                        <AlertCircle className="w-5 h-5 text-blue-600" />
                        <p className="text-sm text-gray-600">
                          This policy should be read together with our{' '}
                          <Link to="/privacy" className="text-gray-900 font-medium hover:text-gray-700">
                            Privacy Policy
                          </Link>
                          , which provides comprehensive information about data protection.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </section>

              {/* What Are Cookies Section */}
              <section id="what-are-cookies" className="scroll-mt-32">
                <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-8">
                  <div className="flex items-center gap-4 mb-8">
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center">
                      <Cookie className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h2 className="text-2xl font-bold text-gray-900">What Are Cookies?</h2>
                      <p className="text-gray-600">Understanding tracking technologies</p>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-4">Definition</h3>
                      <p className="text-gray-700 mb-6">
                        Cookies are small text files placed on your device when you visit websites. They help websites remember information about your visit, which can make it easier to visit the site again and make the site more useful to you.
                      </p>
                      
                      <div className="space-y-4">
                        <div className="flex items-start gap-3">
                          <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                            <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                          </div>
                          <div>
                            <p className="font-medium text-gray-900">Session Cookies</p>
                            <p className="text-sm text-gray-600">Temporary cookies deleted when you close your browser</p>
                          </div>
                        </div>
                        
                        <div className="flex items-start gap-3">
                          <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                            <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                          </div>
                          <div>
                            <p className="font-medium text-gray-900">Persistent Cookies</p>
                            <p className="text-sm text-gray-600">Remain on your device for a set period of time</p>
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-4">Related Technologies</h3>
                      <div className="space-y-4">
                        <div className="p-4 bg-gray-50 rounded-xl">
                          <div className="flex items-center gap-3 mb-2">
                            <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-purple-600 rounded-lg flex items-center justify-center">
                              <Database className="w-4 h-4 text-white" />
                            </div>
                            <p className="font-medium text-gray-900">Local Storage</p>
                          </div>
                          <p className="text-sm text-gray-600">Data stored locally in your browser</p>
                        </div>
                        
                        <div className="p-4 bg-gray-50 rounded-xl">
                          <div className="flex items-center gap-3 mb-2">
                            <div className="w-8 h-8 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-lg flex items-center justify-center">
                              <Target className="w-4 h-4 text-white" />
                            </div>
                            <p className="font-medium text-gray-900">Web Beacons</p>
                          </div>
                          <p className="text-sm text-gray-600">Tiny graphics for tracking purposes</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </section>

              {/* Cookie Types Section */}
              <section id="types-cookies" className="scroll-mt-32">
                <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-8">
                  <div className="flex items-center gap-4 mb-8">
                    <div className="w-12 h-12 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-xl flex items-center justify-center">
                      <Settings className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h2 className="text-2xl font-bold text-gray-900">Types of Cookies</h2>
                      <p className="text-gray-600">Detailed breakdown of cookie categories</p>
                    </div>
                  </div>
                  
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b border-gray-200">
                          <th className="py-3 px-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Category</th>
                          <th className="py-3 px-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Purpose</th>
                          <th className="py-3 px-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Duration</th>
                          <th className="py-3 px-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Required</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-200">
                        {cookieDetails.map((cookie) => {
                          const Icon = cookie.icon;
                          return (
                            <tr key={cookie.id} className="hover:bg-gray-50 transition-colors">
                              <td className="py-4 px-4">
                                <div className="flex items-center gap-3">
                                  <div className={`w-10 h-10 bg-gradient-to-br ${cookie.color} rounded-lg flex items-center justify-center`}>
                                    <Icon className="w-5 h-5 text-white" />
                                  </div>
                                  <div>
                                    <p className="font-medium text-gray-900">{cookie.name}</p>
                                    <p className="text-xs text-gray-600">{cookie.description}</p>
                                  </div>
                                </div>
                              </td>
                              <td className="py-4 px-4">
                                <ul className="space-y-1">
                                  {cookie.examples.slice(0, 2).map((example, index) => (
                                    <li key={index} className="text-sm text-gray-700 flex items-center">
                                      <div className="w-1 h-1 bg-gray-400 rounded-full mr-2"></div>
                                      {example}
                                    </li>
                                  ))}
                                </ul>
                              </td>
                              <td className="py-4 px-4">
                                <div className="flex items-center gap-2">
                                  <Clock className="w-4 h-4 text-gray-400" />
                                  <span className="text-sm text-gray-700">{cookie.duration}</span>
                                </div>
                              </td>
                              <td className="py-4 px-4">
                                {cookie.required ? (
                                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                                    Required
                                  </span>
                                ) : (
                                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                                    Optional
                                  </span>
                                )}
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </div>
              </section>

              {/* Purposes Section */}
              <section id="purposes" className="scroll-mt-32">
                <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-8">
                  <div className="flex items-center gap-4 mb-8">
                    <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl flex items-center justify-center">
                      <Target className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h2 className="text-2xl font-bold text-gray-900">Purposes</h2>
                      <p className="text-gray-600">Why we use cookies</p>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl p-6 border border-gray-200">
                      <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center mb-4">
                        <Lock className="w-6 h-6 text-white" />
                      </div>
                      <h3 className="font-semibold text-gray-900 mb-2">Security</h3>
                      <p className="text-sm text-gray-600">
                        Protect your account and prevent fraud through secure session management.
                      </p>
                    </div>
                    
                    <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl p-6 border border-gray-200">
                      <div className="w-12 h-12 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-xl flex items-center justify-center mb-4">
                        <Settings className="w-6 h-6 text-white" />
                      </div>
                      <h3 className="font-semibold text-gray-900 mb-2">Functionality</h3>
                      <p className="text-sm text-gray-600">
                        Remember your preferences for a personalized browsing experience.
                      </p>
                    </div>
                    
                    <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl p-6 border border-gray-200">
                      <div className="w-12 h-12 bg-gradient-to-br from-amber-500 to-amber-600 rounded-xl flex items-center justify-center mb-4">
                        <BarChart3 className="w-6 h-6 text-white" />
                      </div>
                      <h3 className="font-semibold text-gray-900 mb-2">Analytics</h3>
                      <p className="text-sm text-gray-600">
                        Understand how visitors use our site to improve content and features.
                      </p>
                    </div>
                    
                    <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl p-6 border border-gray-200">
                      <div className="w-12 h-12 bg-gradient-to-br from-rose-500 to-rose-600 rounded-xl flex items-center justify-center mb-4">
                        <Users className="w-6 h-6 text-white" />
                      </div>
                      <h3 className="font-semibold text-gray-900 mb-2">Personalization</h3>
                      <p className="text-sm text-gray-600">
                        Deliver content and recommendations based on your interests.
                      </p>
                    </div>
                    
                    <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl p-6 border border-gray-200">
                      <div className="w-12 h-12 bg-gradient-to-br from-indigo-500 to-indigo-600 rounded-xl flex items-center justify-center mb-4">
                        <Target className="w-6 h-6 text-white" />
                      </div>
                      <h3 className="font-semibold text-gray-900 mb-2">Marketing</h3>
                      <p className="text-sm text-gray-600">
                        Show relevant advertisements and measure campaign effectiveness.
                      </p>
                    </div>
                    
                    <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl p-6 border border-gray-200">
                      <div className="w-12 h-12 bg-gradient-to-br from-gray-500 to-gray-600 rounded-xl flex items-center justify-center mb-4">
                        <Network className="w-6 h-6 text-white" />
                      </div>
                      <h3 className="font-semibold text-gray-900 mb-2">Performance</h3>
                      <p className="text-sm text-gray-600">
                        Optimize website speed and reliability for all users.
                      </p>
                    </div>
                  </div>
                </div>
              </section>

              {/* Third-Party Section */}
              <section id="third-party" className="scroll-mt-32">
                <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-8">
                  <div className="flex items-center gap-4 mb-8">
                    <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl flex items-center justify-center">
                      <Globe className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h2 className="text-2xl font-bold text-gray-900">Third-Party Services</h2>
                      <p className="text-gray-600">External services that may set cookies</p>
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl p-6">
                      <h3 className="font-semibold text-gray-900 mb-4">Service Providers</h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="bg-white rounded-lg p-4 border border-gray-200">
                          <div className="flex items-center justify-between mb-3">
                            <div className="flex items-center gap-3">
                              <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                                <span className="text-sm font-bold text-blue-600">GA</span>
                              </div>
                              <div>
                                <p className="font-medium text-gray-900">Google Analytics</p>
                                <p className="text-xs text-gray-600">Website analytics</p>
                              </div>
                            </div>
                            <a 
                              href="https://policies.google.com/privacy" 
                              target="_blank" 
                              rel="noopener noreferrer"
                              className="text-gray-400 hover:text-gray-600"
                            >
                              <ExternalLink className="w-4 h-4" />
                            </a>
                          </div>
                        </div>
                        
                        <div className="bg-white rounded-lg p-4 border border-gray-200">
                          <div className="flex items-center justify-between mb-3">
                            <div className="flex items-center gap-3">
                              <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
                                <span className="text-xs font-bold text-white">FB</span>
                              </div>
                              <div>
                                <p className="font-medium text-gray-900">Facebook Pixel</p>
                                <p className="text-xs text-gray-600">Advertising analytics</p>
                              </div>
                            </div>
                            <a 
                              href="https://www.facebook.com/privacy/explanation" 
                              target="_blank" 
                              rel="noopener noreferrer"
                              className="text-gray-400 hover:text-gray-600"
                            >
                              <ExternalLink className="w-4 h-4" />
                            </a>
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-6">
                      <div className="flex items-start gap-4">
                        <AlertCircle className="w-6 h-6 text-blue-600 flex-shrink-0 mt-0.5" />
                        <div>
                          <h4 className="font-semibold text-gray-900 mb-2">Important Notice</h4>
                          <p className="text-sm text-gray-700">
                            Third-party services have their own privacy policies and cookie practices. 
                            We recommend reviewing their policies to understand how they handle your data.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </section>

              {/* Managing Cookies Section */}
              <section id="managing-cookies" className="scroll-mt-32">
                <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-8">
                  <div className="flex items-center gap-4 mb-8">
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center">
                      <Filter className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h2 className="text-2xl font-bold text-gray-900">Managing Cookies</h2>
                      <p className="text-gray-600">How to control cookie settings</p>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-4">Browser Settings</h3>
                      <div className="space-y-4">
                        <div className="bg-gray-50 rounded-xl p-4">
                          <div className="flex items-center gap-3 mb-2">
                            <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center">
                              <span className="text-xs font-bold text-white">Ch</span>
                            </div>
                            <p className="font-medium text-gray-900">Google Chrome</p>
                          </div>
                          <p className="text-sm text-gray-600">
                            Settings → Privacy and security → Cookies and other site data
                          </p>
                        </div>
                        
                        <div className="bg-gray-50 rounded-xl p-4">
                          <div className="flex items-center gap-3 mb-2">
                            <div className="w-8 h-8 bg-gradient-to-br from-orange-500 to-orange-600 rounded-lg flex items-center justify-center">
                              <span className="text-xs font-bold text-white">FF</span>
                            </div>
                            <p className="font-medium text-gray-900">Firefox</p>
                          </div>
                          <p className="text-sm text-gray-600">
                            Options → Privacy & Security → Cookies and Site Data
                          </p>
                        </div>
                        
                        <div className="bg-gray-50 rounded-xl p-4">
                          <div className="flex items-center gap-3 mb-2">
                            <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center">
                              <span className="text-xs font-bold text-white">S</span>
                            </div>
                            <p className="font-medium text-gray-900">Safari</p>
                          </div>
                          <p className="text-sm text-gray-600">
                            Preferences → Privacy → Manage Website Data
                          </p>
                        </div>
                      </div>
                    </div>
                    
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-4">Additional Controls</h3>
                      <div className="space-y-4">
                        <div className="bg-gradient-to-br from-amber-50 to-amber-100 rounded-xl p-4 border border-amber-200">
                          <h4 className="font-medium text-gray-900 mb-2">Opt-Out Tools</h4>
                          <p className="text-sm text-gray-600 mb-3">
                            Use these industry tools to opt out of personalized advertising:
                          </p>
                          <div className="space-y-2">
                            <a 
                              href="https://www.aboutads.info/choices/" 
                              target="_blank" 
                              rel="noopener noreferrer"
                              className="text-sm text-amber-700 hover:text-amber-800 flex items-center gap-2"
                            >
                              <ExternalLink className="w-3 h-3" />
                              Digital Advertising Alliance
                            </a>
                            <a 
                              href="https://www.youronlinechoices.com/" 
                              target="_blank" 
                              rel="noopener noreferrer"
                              className="text-sm text-amber-700 hover:text-amber-800 flex items-center gap-2"
                            >
                              <ExternalLink className="w-3 h-3" />
                              European Interactive Digital Advertising Alliance
                            </a>
                          </div>
                        </div>
                        
                        <div className="bg-gray-50 rounded-xl p-4">
                          <h4 className="font-medium text-gray-900 mb-2">Device Settings</h4>
                          <p className="text-sm text-gray-600">
                            You can also control cookies through your device settings on mobile devices.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </section>

              {/* CTA Footer */}
              <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl p-8 text-white">
                <div className="text-center">
                  <div className="w-16 h-16 mx-auto mb-6 bg-white/10 rounded-2xl flex items-center justify-center backdrop-blur-sm">
                    <ShieldCheck className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold mb-3">Need Help?</h3>
                  <p className="text-gray-300 mb-6 max-w-2xl mx-auto">
                    If you have questions about our Cookie Policy or need assistance with your privacy settings, 
                    our team is here to help.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Link
                      to="/contact"
                      className="px-6 py-3 bg-white text-gray-900 font-medium rounded-xl hover:bg-gray-100 transition-colors"
                    >
                      Contact Support
                    </Link>
                    <Link
                      to="/privacy"
                      className="px-6 py-3 bg-white/10 text-white font-medium rounded-xl border border-white/20 hover:bg-white/20 transition-colors"
                    >
                      Read Privacy Policy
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

export default CookiePolicy;