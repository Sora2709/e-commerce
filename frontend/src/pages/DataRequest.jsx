import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Shield,
  FileText,
  Edit,
  Trash2,
  Download,
  PauseCircle,
  Database,
  XCircle,
  RotateCcw,
  AlertCircle,
  Mail,
  Phone,
  MapPin,
  Clock,
  CheckCircle,
  ChevronRight,
  Search,
  Filter,
  Calendar,
  UserCheck,
  Lock,
  Eye,
  EyeOff,
  ChevronDown,
  Upload,
  ShieldCheck,
  Globe,
  Users,
  Briefcase,
  Building,
  FileCheck,
  ExternalLink
} from 'lucide-react';

const DataRequest = () => {
  const [activeSection, setActiveSection] = useState('overview');
  const [requestType, setRequestType] = useState('access');
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    requestDetails: '',
    identification: '',
    additionalInfo: '',
    preferredContact: 'email',
    urgency: 'standard'
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const [activeFaq, setActiveFaq] = useState(null);

  const sections = [
    { id: 'overview', title: 'Overview', icon: Shield },
    { id: 'your-rights', title: 'Your Rights', icon: FileText },
    { id: 'submit-request', title: 'Submit Request', icon: Edit },
    { id: 'verification', title: 'Verification', icon: UserCheck },
    { id: 'timeline', title: 'Timeline', icon: Clock },
    { id: 'faq', title: 'FAQ', icon: AlertCircle },
    { id: 'contact', title: 'Contact', icon: Mail }
  ];

  const requestTypes = [
    {
      id: 'access',
      title: 'Access Data',
      description: 'Request a copy of your personal data',
      icon: Eye,
      color: 'from-blue-500 to-blue-600',
      legalBasis: 'GDPR Article 15',
      timeLimit: '30 days'
    },
    {
      id: 'correction',
      title: 'Correct Data',
      description: 'Update inaccurate information',
      icon: Edit,
      color: 'from-emerald-500 to-emerald-600',
      legalBasis: 'GDPR Article 16',
      timeLimit: '30 days'
    },
    {
      id: 'deletion',
      title: 'Delete Data',
      description: 'Request data erasure',
      icon: Trash2,
      color: 'from-rose-500 to-rose-600',
      legalBasis: 'GDPR Article 17',
      timeLimit: '30 days'
    },
    {
      id: 'restriction',
      title: 'Restrict Processing',
      description: 'Limit data processing',
      icon: PauseCircle,
      color: 'from-amber-500 to-amber-600',
      legalBasis: 'GDPR Article 18',
      timeLimit: '30 days'
    },
    {
      id: 'portability',
      title: 'Data Portability',
      description: 'Receive data in machine-readable format',
      icon: Download,
      color: 'from-purple-500 to-purple-600',
      legalBasis: 'GDPR Article 20',
      timeLimit: '30 days'
    },
    {
      id: 'objection',
      title: 'Object to Processing',
      description: 'Object to certain data uses',
      icon: XCircle,
      color: 'from-orange-500 to-orange-600',
      legalBasis: 'GDPR Article 21',
      timeLimit: '30 days'
    },
    {
      id: 'consent',
      title: 'Withdraw Consent',
      description: 'Revoke previously given consent',
      icon: RotateCcw,
      color: 'from-indigo-500 to-indigo-600',
      legalBasis: 'GDPR Article 7(3)',
      timeLimit: 'Immediate'
    },
    {
      id: 'complaint',
      title: 'Submit Complaint',
      description: 'File a data protection complaint',
      icon: AlertCircle,
      color: 'from-red-500 to-red-600',
      legalBasis: 'GDPR Article 77',
      timeLimit: '3 months'
    }
  ];

  const timelineSteps = [
    {
      day: 0,
      title: 'Request Submitted',
      description: 'We receive your request',
      icon: CheckCircle,
      status: 'completed'
    },
    {
      day: 3,
      title: 'Identity Verification',
      description: 'We verify your identity',
      icon: UserCheck,
      status: 'current'
    },
    {
      day: 10,
      title: 'Data Collection',
      description: 'Gather relevant information',
      icon: Database,
      status: 'pending'
    },
    {
      day: 20,
      title: 'Review & Processing',
      description: 'Analyze and process data',
      icon: FileCheck,
      status: 'pending'
    },
    {
      day: 30,
      title: 'Response Delivered',
      description: 'Send complete response',
      icon: Mail,
      status: 'pending'
    }
  ];

  const faqItems = [
    {
      question: 'How long does it take to process a request?',
      answer: 'We aim to respond within 30 days as required by GDPR. Complex requests may take up to 60 days, but we will notify you if an extension is needed.',
      category: 'Timing'
    },
    {
      question: 'Is there a fee for data requests?',
      answer: 'Most data subject requests are free of charge. However, we may charge a reasonable fee for manifestly unfounded or excessive requests.',
      category: 'Fees'
    },
    {
      question: 'What information do I need to provide?',
      answer: 'We need enough information to verify your identity, typically including your full name, email address, and account details if applicable.',
      category: 'Verification'
    },
    {
      question: 'Can someone submit a request on my behalf?',
      answer: 'Yes, authorized representatives can submit requests. They must provide proof of authorization and verification for both themselves and the data subject.',
      category: 'Representation'
    },
    {
      question: 'What format will my data be provided in?',
      answer: 'We provide data in structured, commonly used, and machine-readable formats like JSON or CSV for portability requests.',
      category: 'Formats'
    },
    {
      question: 'How do I appeal a decision?',
      answer: 'If you disagree with our response, you can submit an appeal through this portal or contact our Data Protection Officer directly.',
      category: 'Appeals'
    }
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.fullName.trim()) {
      newErrors.fullName = 'Full name is required';
    }
    
    if (!formData.email.trim()) {
      newErrors.email = 'Email address is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email address is invalid';
    }
    
    if (!formData.requestDetails.trim()) {
      newErrors.requestDetails = 'Please describe your request';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }
    
    setLoading(true);
    
    try {
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      const referenceNumber = `DR-${Date.now().toString(36).toUpperCase()}`;
      const submissions = JSON.parse(localStorage.getItem('dataRequests') || '[]');
      submissions.push({
        ...formData,
        requestType,
        referenceNumber,
        submittedAt: new Date().toISOString(),
        status: 'received'
      });
      localStorage.setItem('dataRequests', JSON.stringify(submissions));
      
      setSubmitted(true);
      setFormData({
        fullName: '',
        email: '',
        phone: '',
        requestDetails: '',
        identification: '',
        additionalInfo: '',
        preferredContact: 'email',
        urgency: 'standard'
      });
    } catch (error) {
      setErrors({ submit: 'Failed to submit request. Please try again.' });
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setSubmitted(false);
    setErrors({});
  };

  const getRequestTypeDetails = (typeId) => {
    return requestTypes.find(type => type.id === typeId) || requestTypes[0];
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 via-white to-gray-50">
      {/* Header */}
      <div className="sticky top-0 z-50 bg-white/80 backdrop-blur-lg border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center">
                <Shield className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Data Request Portal</h1>
                <p className="text-sm text-gray-600">Exercise your privacy rights</p>
              </div>
            </div>
            
            <div className="flex items-center gap-4">
              <Link
                to="/privacy"
                className="px-4 py-2.5 text-sm font-medium text-gray-700 hover:text-gray-900 bg-white border border-gray-300 rounded-xl hover:border-gray-400 transition-colors"
              >
                Privacy Policy
              </Link>
              <Link
                to="/cookie-policy"
                className="px-4 py-2.5 text-sm font-medium text-gray-700 hover:text-gray-900 bg-white border border-gray-300 rounded-xl hover:border-gray-400 transition-colors"
              >
                Cookie Policy
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar Navigation */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 space-y-8">
              {/* Quick Stats */}
              <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6">
                <h3 className="font-semibold text-gray-900 mb-4">Request Overview</h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600">Response Time</p>
                      <p className="text-2xl font-bold text-gray-900">30 days</p>
                    </div>
                    <Clock className="w-5 h-5 text-gray-400" />
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600">Cost</p>
                      <p className="text-2xl font-bold text-gray-900">Free</p>
                    </div>
                    <ShieldCheck className="w-5 h-5 text-gray-400" />
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600">Verification</p>
                      <p className="text-2xl font-bold text-gray-900">Required</p>
                    </div>
                    <UserCheck className="w-5 h-5 text-gray-400" />
                  </div>
                </div>
              </div>

              {/* Navigation */}
              <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6">
                <h3 className="font-semibold text-gray-900 mb-4">Navigation</h3>
                <nav className="space-y-2">
                  {sections.map((section) => {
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
                    <div className="w-12 h-12 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center">
                      <Shield className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h2 className="text-3xl font-bold text-gray-900">Data Request Portal</h2>
                      <p className="text-gray-600">Exercise your rights under GDPR, CCPA, and other privacy laws</p>
                    </div>
                  </div>
                  
                  <div className="prose prose-gray max-w-none">
                    <p className="text-lg text-gray-700 mb-6">
                      This portal provides a secure way to submit data subject requests under various privacy regulations. 
                      We're committed to transparency and making it easy for you to exercise your privacy rights.
                    </p>
                    
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                      <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl p-6">
                        <div className="flex items-center gap-3 mb-4">
                          <Globe className="w-5 h-5 text-gray-600" />
                          <h3 className="font-semibold text-gray-900">Global Compliance</h3>
                        </div>
                        <p className="text-gray-700 text-sm">
                          Supports requests under GDPR, CCPA, LGPD, and other international privacy laws.
                        </p>
                      </div>
                      
                      <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl p-6">
                        <div className="flex items-center gap-3 mb-4">
                          <Lock className="w-5 h-5 text-gray-600" />
                          <h3 className="font-semibold text-gray-900">Secure Process</h3>
                        </div>
                        <p className="text-gray-700 text-sm">
                          All requests are handled with bank-level encryption and strict access controls.
                        </p>
                      </div>
                      
                      <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl p-6">
                        <div className="flex items-center gap-3 mb-4">
                          <Clock className="w-5 h-5 text-gray-600" />
                          <h3 className="font-semibold text-gray-900">Timely Response</h3>
                        </div>
                        <p className="text-gray-700 text-sm">
                          We respond within legal timeframes, typically 30 days for most requests.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </section>

              {/* Your Rights Section */}
              <section id="your-rights" className="scroll-mt-32">
                <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-8">
                  <div className="flex items-center gap-4 mb-8">
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center">
                      <FileText className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h2 className="text-2xl font-bold text-gray-900">Your Privacy Rights</h2>
                      <p className="text-gray-600">Choose the type of request you'd like to submit</p>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    {requestTypes.map((type) => {
                      const Icon = type.icon;
                      return (
                        <button
                          key={type.id}
                          onClick={() => setRequestType(type.id)}
                          className={`group relative overflow-hidden rounded-xl p-6 border-2 transition-all duration-300 ${
                            requestType === type.id
                              ? 'border-gray-900 bg-gray-900 text-white'
                              : 'border-gray-200 hover:border-gray-300 bg-white hover:bg-gray-50'
                          }`}
                        >
                          <div className="relative z-10">
                            <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${
                              requestType === type.id
                                ? 'bg-white/10'
                                : `bg-gradient-to-br ${type.color}`
                            }`}>
                              <Icon className={`w-6 h-6 ${
                                requestType === type.id ? 'text-white' : 'text-white'
                              }`} />
                            </div>
                            <h3 className={`font-semibold mb-2 ${
                              requestType === type.id ? 'text-white' : 'text-gray-900'
                            }`}>
                              {type.title}
                            </h3>
                            <p className={`text-sm ${
                              requestType === type.id ? 'text-gray-300' : 'text-gray-600'
                            }`}>
                              {type.description}
                            </p>
                            <div className="mt-4 flex items-center justify-between text-xs">
                              <span className={requestType === type.id ? 'text-gray-400' : 'text-gray-500'}>
                                {type.timeLimit}
                              </span>
                              <ChevronRight className={`w-4 h-4 transition-transform group-hover:translate-x-1 ${
                                requestType === type.id ? 'text-white' : 'text-gray-400'
                              }`} />
                            </div>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                  
                  {/* Selected Request Details */}
                  <div className="mt-8 bg-gradient-to-r from-gray-50 to-gray-100 rounded-xl p-6 border border-gray-200">
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="font-semibold text-gray-900 mb-1">
                          {getRequestTypeDetails(requestType).title}
                        </h3>
                        <p className="text-gray-600">{getRequestTypeDetails(requestType).description}</p>
                      </div>
                      <div className="text-right">
                        <div className="text-sm font-medium text-gray-900">
                          {getRequestTypeDetails(requestType).legalBasis}
                        </div>
                        <div className="text-sm text-gray-500">
                          Response: {getRequestTypeDetails(requestType).timeLimit}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </section>

              {/* Submit Request Section */}
              <section id="submit-request" className="scroll-mt-32">
                <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-8">
                  <div className="flex items-center gap-4 mb-8">
                    <div className="w-12 h-12 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-xl flex items-center justify-center">
                      <Edit className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h2 className="text-2xl font-bold text-gray-900">Submit Your Request</h2>
                      <p className="text-gray-600">Fill out the form below to exercise your rights</p>
                    </div>
                  </div>
                  
                  {!submitted ? (
                    <form onSubmit={handleSubmit} className="space-y-8">
                      {/* Personal Information */}
                      <div>
                        <h3 className="text-lg font-semibold text-gray-900 mb-6">Personal Information</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div>
                            <label className="block text-sm font-medium text-gray-900 mb-3">
                              Full Name *
                            </label>
                            <input
                              type="text"
                              name="fullName"
                              value={formData.fullName}
                              onChange={handleInputChange}
                              className={`w-full px-4 py-3.5 bg-white border rounded-xl focus:ring-2 focus:ring-gray-900 focus:border-transparent transition-all placeholder:text-gray-400 ${
                                errors.fullName ? 'border-red-300' : 'border-gray-300'
                              }`}
                              placeholder="John Doe"
                            />
                            {errors.fullName && (
                              <p className="mt-2 text-sm text-red-600">{errors.fullName}</p>
                            )}
                          </div>
                          
                          <div>
                            <label className="block text-sm font-medium text-gray-900 mb-3">
                              Email Address *
                            </label>
                            <input
                              type="email"
                              name="email"
                              value={formData.email}
                              onChange={handleInputChange}
                              className={`w-full px-4 py-3.5 bg-white border rounded-xl focus:ring-2 focus:ring-gray-900 focus:border-transparent transition-all placeholder:text-gray-400 ${
                                errors.email ? 'border-red-300' : 'border-gray-300'
                              }`}
                              placeholder="john@example.com"
                            />
                            {errors.email && (
                              <p className="mt-2 text-sm text-red-600">{errors.email}</p>
                            )}
                          </div>
                          
                          <div>
                            <label className="block text-sm font-medium text-gray-900 mb-3">
                              Phone Number
                            </label>
                            <input
                              type="tel"
                              name="phone"
                              value={formData.phone}
                              onChange={handleInputChange}
                              className="w-full px-4 py-3.5 bg-white border border-gray-300 rounded-xl focus:ring-2 focus:ring-gray-900 focus:border-transparent transition-all placeholder:text-gray-400"
                              placeholder="+1 (555) 123-4567"
                            />
                          </div>
                          
                          <div>
                            <label className="block text-sm font-medium text-gray-900 mb-3">
                              Preferred Contact
                            </label>
                            <select
                              name="preferredContact"
                              value={formData.preferredContact}
                              onChange={handleInputChange}
                              className="w-full px-4 py-3.5 bg-white border border-gray-300 rounded-xl focus:ring-2 focus:ring-gray-900 focus:border-transparent transition-all"
                            >
                              <option value="email">Email</option>
                              <option value="phone">Phone</option>
                              <option value="mail">Postal Mail</option>
                            </select>
                          </div>
                        </div>
                      </div>

                      {/* Request Details */}
                      <div>
                        <h3 className="text-lg font-semibold text-gray-900 mb-6">Request Details</h3>
                        <div className="space-y-6">
                          <div>
                            <label className="block text-sm font-medium text-gray-900 mb-3">
                              Request Description *
                            </label>
                            <textarea
                              name="requestDetails"
                              value={formData.requestDetails}
                              onChange={handleInputChange}
                              rows={4}
                              className={`w-full px-4 py-3.5 bg-white border rounded-xl focus:ring-2 focus:ring-gray-900 focus:border-transparent transition-all placeholder:text-gray-400 resize-none ${
                                errors.requestDetails ? 'border-red-300' : 'border-gray-300'
                              }`}
                              placeholder="Please describe your request in detail..."
                            />
                            {errors.requestDetails && (
                              <p className="mt-2 text-sm text-red-600">{errors.requestDetails}</p>
                            )}
                          </div>
                          
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                              <label className="block text-sm font-medium text-gray-900 mb-3">
                                Account Information
                              </label>
                              <input
                                type="text"
                                name="identification"
                                value={formData.identification}
                                onChange={handleInputChange}
                                className="w-full px-4 py-3.5 bg-white border border-gray-300 rounded-xl focus:ring-2 focus:ring-gray-900 focus:border-transparent transition-all placeholder:text-gray-400"
                                placeholder="Account ID, Customer Number..."
                              />
                              <p className="mt-2 text-xs text-gray-500">
                                Helps us locate your data quickly
                              </p>
                            </div>
                            
                            <div>
                              <label className="block text-sm font-medium text-gray-900 mb-3">
                                Urgency Level
                              </label>
                              <select
                                name="urgency"
                                value={formData.urgency}
                                onChange={handleInputChange}
                                className="w-full px-4 py-3.5 bg-white border border-gray-300 rounded-xl focus:ring-2 focus:ring-gray-900 focus:border-transparent transition-all"
                              >
                                <option value="standard">Standard (30 days)</option>
                                <option value="high">High Priority</option>
                                <option value="urgent">Urgent</option>
                              </select>
                            </div>
                          </div>
                          
                          <div>
                            <label className="block text-sm font-medium text-gray-900 mb-3">
                              Additional Information
                            </label>
                            <textarea
                              name="additionalInfo"
                              value={formData.additionalInfo}
                              onChange={handleInputChange}
                              rows={3}
                              className="w-full px-4 py-3.5 bg-white border border-gray-300 rounded-xl focus:ring-2 focus:ring-gray-900 focus:border-transparent transition-all placeholder:text-gray-400 resize-none"
                              placeholder="Any additional context or supporting information..."
                            />
                          </div>
                        </div>
                      </div>

                      {/* Authorization */}
                      <div className="bg-gradient-to-r from-gray-50 to-gray-100 rounded-2xl p-6 border border-gray-200">
                        <div className="flex items-start gap-4">
                          <input
                            type="checkbox"
                            id="authorization"
                            required
                            className="mt-1.5 w-4 h-4 text-gray-900 border-gray-300 rounded focus:ring-gray-900"
                          />
                          <div>
                            <label htmlFor="authorization" className="font-medium text-gray-900">
                              Authorization & Consent
                            </label>
                            <p className="text-sm text-gray-600 mt-2">
                              I confirm that the information provided is accurate and complete. I authorize TechShop to process this data request in accordance with applicable data protection laws. I understand that identity verification may be required.
                            </p>
                          </div>
                        </div>
                      </div>

                      {/* Submit Button */}
                      <div className="flex items-center justify-between pt-6 border-t border-gray-200">
                        <div className="text-sm text-gray-600">
                          Need help? <Link to="/contact" className="text-gray-900 font-medium hover:text-gray-700">Contact Support</Link>
                        </div>
                        <button
                          type="submit"
                          disabled={loading}
                          className="group relative px-8 py-4 text-base font-medium text-white bg-gradient-to-r from-gray-900 to-gray-800 hover:from-gray-800 hover:to-gray-700 rounded-xl transition-all duration-300 hover:scale-[1.02] shadow-lg hover:shadow-xl disabled:from-gray-400 disabled:to-gray-500 disabled:hover:scale-100 disabled:cursor-not-allowed"
                        >
                          {loading ? (
                            <div className="flex items-center">
                              <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                              </svg>
                              Processing...
                            </div>
                          ) : (
                            <div className="flex items-center">
                              <ShieldCheck className="w-5 h-5 mr-3" />
                              Submit Request
                              <ChevronRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
                            </div>
                          )}
                        </button>
                      </div>

                      {errors.submit && (
                        <div className="bg-red-50 border border-red-200 rounded-xl p-4">
                          <p className="text-red-700">{errors.submit}</p>
                        </div>
                      )}
                    </form>
                  ) : (
                    <div className="text-center py-12">
                      <div className="w-20 h-20 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
                        <CheckCircle className="w-10 h-10 text-white" />
                      </div>
                      <h3 className="text-2xl font-bold text-gray-900 mb-3">Request Submitted!</h3>
                      <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
                        Thank you for submitting your data request. We've received your request and will begin processing it shortly. You will receive a confirmation email with next steps.
                      </p>
                      <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <button
                          onClick={resetForm}
                          className="px-8 py-3 bg-gray-900 text-white font-medium rounded-xl hover:bg-gray-800 transition-colors"
                        >
                          Submit Another Request
                        </button>
                        <Link
                          to="/profile"
                          className="px-8 py-3 bg-white text-gray-700 font-medium rounded-xl border border-gray-300 hover:bg-gray-50 transition-colors"
                        >
                          View My Requests
                        </Link>
                      </div>
                    </div>
                  )}
                </div>
              </section>

              {/* Verification Section */}
              <section id="verification" className="scroll-mt-32">
                <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-8">
                  <div className="flex items-center gap-4 mb-8">
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center">
                      <UserCheck className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h2 className="text-2xl font-bold text-gray-900">Verification Process</h2>
                      <p className="text-gray-600">How we verify your identity</p>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-6">Verification Steps</h3>
                      <div className="space-y-6">
                        {[
                          {
                            step: 1,
                            title: 'Initial Match',
                            description: 'Match provided information with our records'
                          },
                          {
                            step: 2,
                            title: 'Email Verification',
                            description: 'Send verification link to your email'
                          },
                          {
                            step: 3,
                            title: 'Additional Checks',
                            description: 'Security questions for sensitive requests'
                          },
                          {
                            step: 4,
                            title: 'Document Review',
                            description: 'Review uploaded verification documents'
                          }
                        ].map((step) => (
                          <div key={step.step} className="flex gap-4">
                            <div className="flex-shrink-0">
                              <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center">
                                <span className="font-bold text-blue-600">{step.step}</span>
                              </div>
                            </div>
                            <div>
                              <h4 className="font-medium text-gray-900">{step.title}</h4>
                              <p className="text-sm text-gray-600">{step.description}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                    
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-6">Accepted Documents</h3>
                      <div className="space-y-4">
                        <div className="bg-gray-50 rounded-xl p-4">
                          <div className="flex items-center gap-3 mb-2">
                            <FileText className="w-5 h-5 text-gray-600" />
                            <span className="font-medium text-gray-900">Government ID</span>
                          </div>
                          <p className="text-sm text-gray-600">Passport, driver's license, or national ID</p>
                        </div>
                        
                        <div className="bg-gray-50 rounded-xl p-4">
                          <div className="flex items-center gap-3 mb-2">
                            <Building className="w-5 h-5 text-gray-600" />
                            <span className="font-medium text-gray-900">Proof of Address</span>
                          </div>
                          <p className="text-sm text-gray-600">Recent utility bill or bank statement</p>
                        </div>
                        
                        <div className="bg-gray-50 rounded-xl p-4">
                          <div className="flex items-center gap-3 mb-2">
                            <Briefcase className="w-5 h-5 text-gray-600" />
                            <span className="font-medium text-gray-900">Authorization Proof</span>
                          </div>
                          <p className="text-sm text-gray-600">For representative requests</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </section>

              {/* Timeline Section */}
              <section id="timeline" className="scroll-mt-32">
                <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-8">
                  <div className="flex items-center gap-4 mb-8">
                    <div className="w-12 h-12 bg-gradient-to-br from-amber-500 to-amber-600 rounded-xl flex items-center justify-center">
                      <Clock className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h2 className="text-2xl font-bold text-gray-900">Processing Timeline</h2>
                      <p className="text-gray-600">What to expect after submission</p>
                    </div>
                  </div>
                  
                  <div className="relative">
                    <div className="flex justify-between mb-12">
                      {timelineSteps.map((step, index) => {
                        const Icon = step.icon;
                        return (
                          <div key={step.day} className="flex flex-col items-center relative flex-1">
                            <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${
                              step.status === 'completed'
                                ? 'bg-gradient-to-br from-emerald-500 to-emerald-600'
                                : step.status === 'current'
                                ? 'bg-gradient-to-br from-blue-500 to-blue-600'
                                : 'bg-gray-200'
                            }`}>
                              <Icon className="w-6 h-6 text-white" />
                            </div>
                            <div className="text-center">
                              <p className="font-medium text-gray-900 mb-1">{step.title}</p>
                              <p className="text-sm text-gray-600">{step.description}</p>
                              <div className="mt-2 text-xs font-medium text-gray-500">Day {step.day}</div>
                            </div>
                            {index < timelineSteps.length - 1 && (
                              <div className={`absolute top-6 left-2/3 w-full h-0.5 ${
                                step.status === 'completed' ? 'bg-blue-500' : 'bg-gray-200'
                              }`} />
                            )}
                          </div>
                        );
                      })}
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl p-6">
                        <h4 className="font-semibold text-gray-900 mb-2">Standard Requests</h4>
                        <p className="text-3xl font-bold text-gray-900 mb-2">30 days</p>
                        <p className="text-sm text-gray-600">Most requests completed within legal timeframe</p>
                      </div>
                      
                      <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl p-6">
                        <h4 className="font-semibold text-gray-900 mb-2">Complex Requests</h4>
                        <p className="text-3xl font-bold text-gray-900 mb-2">60 days</p>
                        <p className="text-sm text-gray-600">Extended timeframe for complex cases</p>
                      </div>
                      
                      <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl p-6">
                        <h4 className="font-semibold text-gray-900 mb-2">Response Formats</h4>
                        <div className="flex items-center gap-3">
                          <span className="px-3 py-1 bg-white text-gray-700 text-sm font-medium rounded-lg border border-gray-300">PDF</span>
                          <span className="px-3 py-1 bg-white text-gray-700 text-sm font-medium rounded-lg border border-gray-300">JSON</span>
                          <span className="px-3 py-1 bg-white text-gray-700 text-sm font-medium rounded-lg border border-gray-300">CSV</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </section>

              {/* FAQ Section */}
              <section id="faq" className="scroll-mt-32">
                <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-8">
                  <div className="flex items-center gap-4 mb-8">
                    <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl flex items-center justify-center">
                      <AlertCircle className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h2 className="text-2xl font-bold text-gray-900">Frequently Asked Questions</h2>
                      <p className="text-gray-600">Common questions about data requests</p>
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    {faqItems.map((item, index) => (
                      <div key={index} className="border border-gray-200 rounded-xl overflow-hidden">
                        <button
                          onClick={() => setActiveFaq(activeFaq === index ? null : index)}
                          className="w-full px-6 py-5 text-left flex justify-between items-center hover:bg-gray-50 transition-colors"
                        >
                          <div className="flex-1">
                            <h3 className="font-medium text-gray-900">{item.question}</h3>
                            <div className="mt-1">
                              <span className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-full">
                                {item.category}
                              </span>
                            </div>
                          </div>
                          <ChevronDown className={`w-5 h-5 text-gray-400 transition-transform ${
                            activeFaq === index ? 'rotate-180' : ''
                          }`} />
                        </button>
                        {activeFaq === index && (
                          <div className="px-6 py-5 border-t border-gray-200">
                            <p className="text-gray-700">{item.answer}</p>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </section>

              {/* Contact Section */}
              <section id="contact" className="scroll-mt-32">
                <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-8">
                  <div className="flex items-center gap-4 mb-8">
                    <div className="w-12 h-12 bg-gradient-to-br from-gray-900 to-gray-800 rounded-xl flex items-center justify-center">
                      <Mail className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h2 className="text-2xl font-bold text-gray-900">Contact Information</h2>
                      <p className="text-gray-600">Get in touch with our privacy team</p>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl p-6">
                      <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center mb-4">
                        <Mail className="w-6 h-6 text-gray-700" />
                      </div>
                      <h3 className="font-semibold text-gray-900 mb-2">Data Protection Officer</h3>
                      <a href="mailto:dpo@techshop.com" className="text-gray-700 hover:text-gray-900">
                        dpo@techshop.com
                      </a>
                    </div>
                    
                    <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl p-6">
                      <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center mb-4">
                        <Phone className="w-6 h-6 text-gray-700" />
                      </div>
                      <h3 className="font-semibold text-gray-900 mb-2">Phone Support</h3>
                      <a href="tel:+15551234567" className="text-gray-700 hover:text-gray-900">
                        +1 (555) 123-4567
                      </a>
                      <p className="text-sm text-gray-600 mt-2">Mon-Fri, 9AM-5PM EST</p>
                    </div>
                    
                    <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl p-6">
                      <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center mb-4">
                        <MapPin className="w-6 h-6 text-gray-700" />
                      </div>
                      <h3 className="font-semibold text-gray-900 mb-2">Mailing Address</h3>
                      <div className="text-sm text-gray-700">
                        <p>TechShop Inc.</p>
                        <p>Privacy Department</p>
                        <p>San Francisco, CA</p>
                      </div>
                    </div>
                  </div>
                </div>
              </section>

              {/* CTA Footer */}
              <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl p-8 text-white">
                <div className="text-center">
                  <div className="w-16 h-16 mx-auto mb-6 bg-white/10 rounded-2xl flex items-center justify-center backdrop-blur-sm">
                    <Shield className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold mb-3">Ready to Submit?</h3>
                  <p className="text-gray-300 mb-6 max-w-2xl mx-auto">
                    Exercise your privacy rights securely through our portal. All requests are handled with the highest standards of security and compliance.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <button
                      onClick={() => document.getElementById('submit-request')?.scrollIntoView({ behavior: 'smooth' })}
                      className="px-6 py-3 bg-white text-gray-900 font-medium rounded-xl hover:bg-gray-100 transition-colors"
                    >
                      Submit New Request
                    </button>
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

export default DataRequest;