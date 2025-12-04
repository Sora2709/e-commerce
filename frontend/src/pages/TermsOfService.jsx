import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const TermsOfService = () => {
  const [activeSection, setActiveSection] = useState('overview');
  const [scrolled, setScrolled] = useState(false);

  // Monitor scroll for sidebar highlighting
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 100);
      
      // Update active section based on scroll position
      const sections = document.querySelectorAll('section[id]');
      let current = 'overview';
      
      sections.forEach(section => {
        const sectionTop = section.offsetTop - 150;
        if (window.scrollY >= sectionTop) {
          current = section.getAttribute('id');
        }
      });
      
      setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Table of Contents sections
  const sections = [
    { id: 'overview', title: 'Overview' },
    { id: 'definitions', title: 'Definitions' },
    { id: 'account', title: 'Account Registration' },
    { id: 'products', title: 'Products & Pricing' },
    { id: 'orders', title: 'Ordering & Payment' },
    { id: 'shipping', title: 'Shipping & Delivery' },
    { id: 'returns', title: 'Returns & Refunds' },
    { id: 'intellectual', title: 'Intellectual Property' },
    { id: 'conduct', title: 'User Conduct' },
    { id: 'liability', title: 'Limitation of Liability' },
    { id: 'privacy', title: 'Privacy & Data' },
    { id: 'termination', title: 'Termination' },
    { id: 'governing', title: 'Governing Law' },
    { id: 'changes', title: 'Changes to Terms' },
    { id: 'contact', title: 'Contact Information' }
  ];

  const formatDate = () => {
    return new Date().toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-gray-50 via-white to-blue-50/50" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16">
          <div className="text-center max-w-3xl mx-auto">
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-blue-600 mb-6 transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-blue-100">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
            </div>
            <h1 className="text-5xl font-bold text-gray-900 tracking-tight mb-4">
              Terms of Service
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed">
              Effective from {formatDate()}
            </p>
          </div>
        </div>
      </div>

      {/* Important Notice */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
        <div className={`bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl border border-blue-200 p-8 transition-all duration-300 ${scrolled ? 'shadow-lg' : 'shadow-sm'}`}>
          <div className="flex items-start gap-6">
            <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center flex-shrink-0 group hover:scale-105 transition-transform">
              <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.998-.833-2.732 0L4.33 16.5c-.77.833.192 2.5 1.732 2.5z" />
              </svg>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Important Notice</h3>
              <p className="text-gray-700 leading-relaxed">
                Please read these Terms of Service carefully. By accessing or using our services, you agree to be bound by these terms. 
                If you disagree with any part of the terms, you may not access our services.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Table of Contents Sidebar */}
          <div className="lg:w-1/4">
            <div className={`sticky top-24 transition-all duration-300 ${scrolled ? 'mt-4' : ''}`}>
              <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm hover:shadow-md transition-shadow duration-300">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                    <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h7" />
                    </svg>
                  </div>
                  <h2 className="text-lg font-semibold text-gray-900">Table of Contents</h2>
                </div>
                
                <nav className="space-y-2">
                  {sections.map((section) => (
                    <button
                      key={section.id}
                      onClick={() => {
                        setActiveSection(section.id);
                        document.getElementById(section.id)?.scrollIntoView({ behavior: 'smooth' });
                      }}
                      className={`group flex items-center gap-3 w-full text-left px-4 py-3 rounded-xl transition-all duration-200 ${
                        activeSection === section.id
                          ? 'bg-gradient-to-r from-blue-50 to-blue-100 text-blue-700 font-medium shadow-sm'
                          : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                      }`}
                    >
                      <div className={`w-6 h-6 rounded-lg flex items-center justify-center text-sm transition-colors ${
                        activeSection === section.id
                          ? 'bg-blue-100 text-blue-600'
                          : 'bg-gray-100 text-gray-500 group-hover:bg-gray-200'
                      }`}>
                        {sections.findIndex(s => s.id === section.id) + 1}
                      </div>
                      <span>{section.title}</span>
                    </button>
                  ))}
                </nav>
                
                <div className="mt-8 pt-6 border-t border-gray-200">
                  <h3 className="text-sm font-medium text-gray-900 mb-3">Related Policies</h3>
                  <div className="space-y-2">
                    <Link 
                      to="/privacy" 
                      className="group flex items-center gap-2 text-sm text-gray-600 hover:text-blue-600 transition-colors"
                    >
                      <span>↗</span>
                      <span>Privacy Policy</span>
                    </Link>
                    <Link 
                      to="/returns" 
                      className="group flex items-center gap-2 text-sm text-gray-600 hover:text-blue-600 transition-colors"
                    >
                      <span>↗</span>
                      <span>Returns Policy</span>
                    </Link>
                    <Link 
                      to="/shipping" 
                      className="group flex items-center gap-2 text-sm text-gray-600 hover:text-blue-600 transition-colors"
                    >
                      <span>↗</span>
                      <span>Shipping Information</span>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:w-3/4">
            <div className="bg-white rounded-2xl border border-gray-200">
              {/* Content Sections */}
              <div className="p-8">
                {sections.map((section, index) => (
                  <section 
                    key={section.id} 
                    id={section.id}
                    className={`mb-12 scroll-mt-24 transition-all duration-300 ${
                      activeSection === section.id ? 'opacity-100' : 'opacity-90 hover:opacity-100'
                    }`}
                    onMouseEnter={() => setActiveSection(section.id)}
                  >
                    <div className="flex items-start gap-4 mb-6">
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-white font-bold text-lg flex-shrink-0 transition-all duration-300 ${
                        activeSection === section.id
                          ? 'bg-gradient-to-br from-blue-500 to-blue-600 scale-105'
                          : 'bg-gradient-to-br from-gray-500 to-gray-600'
                      }`}>
                        {index + 1}
                      </div>
                      <div>
                        <h2 className="text-2xl font-bold text-gray-900 mb-2">{section.title}</h2>
                        <div className="h-1 w-20 bg-gradient-to-r from-blue-500 to-blue-600 rounded-full"></div>
                      </div>
                    </div>

                    {/* Section Content - Keeping your content structure */}
                    {section.id === 'overview' && (
                      <div className="space-y-4 text-gray-700 leading-relaxed">
                        <p>
                          Welcome to TechShop ("we," "our," or "us"). These Terms of Service ("Terms") govern your access to and use of our website, products, and services (collectively, the "Services"). By accessing or using our Services, you agree to be bound by these Terms.
                        </p>
                        <p>
                          Our Services are provided by TechShop Inc., a company registered in Delaware, United States. If you are using our Services on behalf of an organization, you are agreeing to these Terms for that organization and promising that you have the authority to bind that organization to these Terms.
                        </p>
                      </div>
                    )}

                    {section.id === 'definitions' && (
                      <div className="space-y-4">
                        <div className="bg-gradient-to-br from-gray-50 to-white rounded-xl p-6 border border-gray-200">
                          <h3 className="font-semibold text-gray-900 mb-4">In these Terms:</h3>
                          <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
                            {['Account', 'Content', 'Products', 'Services', 'User', 'Order'].map((term) => (
                              <li key={term} className="flex items-center gap-2">
                                <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                                <span className="text-gray-700">{term}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    )}

                    {section.id === 'account' && (
                      <div className="space-y-6 text-gray-700 leading-relaxed">
                        <div className="space-y-4">
                          <h4 className="font-semibold text-gray-900">Eligibility</h4>
                          <p>You must be at least 18 years old to create an account and use our Services. By creating an account, you represent that you are of legal age and have the capacity to enter into binding contracts.</p>
                        </div>
                        <div className="space-y-4">
                          <h4 className="font-semibold text-gray-900">Account Creation</h4>
                          <p>When creating an account, you agree to provide accurate, current, and complete information. You are responsible for maintaining the confidentiality of your account credentials and for all activities that occur under your account.</p>
                        </div>
                        <div className="space-y-4">
                          <h4 className="font-semibold text-gray-900">Account Security</h4>
                          <p>You must notify us immediately of any unauthorized use of your account or any other security breach. We are not liable for any loss or damage arising from your failure to protect your account credentials.</p>
                        </div>
                      </div>
                    )}

                    {section.id === 'products' && (
                      <div className="space-y-6 text-gray-700 leading-relaxed">
                        <div className="space-y-4">
                          <h4 className="font-semibold text-gray-900">Product Descriptions</h4>
                          <p>We strive to provide accurate product descriptions, images, and specifications. However, we do not warrant that product descriptions or other content is accurate, complete, reliable, current, or error-free.</p>
                        </div>
                        <div className="space-y-4">
                          <h4 className="font-semibold text-gray-900">Pricing</h4>
                          <p>All prices are listed in US Dollars (USD) unless otherwise specified. Prices are subject to change without notice. We reserve the right to modify or discontinue any product at any time.</p>
                        </div>
                        <div className="space-y-4">
                          <h4 className="font-semibold text-gray-900">Taxes</h4>
                          <p>Prices do not include applicable sales taxes, value-added taxes, or other taxes. You are responsible for paying all taxes associated with your purchase.</p>
                        </div>
                      </div>
                    )}

                    {section.id === 'orders' && (
                      <div className="space-y-6 text-gray-700 leading-relaxed">
                        <div className="space-y-4">
                          <h4 className="font-semibold text-gray-900">Order Acceptance</h4>
                          <p>Your order constitutes an offer to purchase Products. We accept your offer by sending you an order confirmation email. The contract between us is formed when we send the confirmation.</p>
                        </div>
                        <div className="space-y-4">
                          <h4 className="font-semibold text-gray-900">Payment Methods</h4>
                          <p>We accept various payment methods including credit cards, debit cards, PayPal, and other electronic payment methods. All payments are processed securely through our payment partners.</p>
                        </div>
                      </div>
                    )}

                    {section.id === 'shipping' && (
                      <div className="space-y-6 text-gray-700 leading-relaxed">
                        <div className="space-y-4">
                          <h4 className="font-semibold text-gray-900">Shipping Options</h4>
                          <p>We offer various shipping methods with different delivery times and costs. Shipping costs are calculated at checkout and are your responsibility unless otherwise specified.</p>
                        </div>
                        <div className="space-y-4">
                          <h4 className="font-semibold text-gray-900">Delivery Times</h4>
                          <p>Estimated delivery times are provided as estimates only. We are not responsible for delays caused by shipping carriers or customs.</p>
                        </div>
                      </div>
                    )}

                    {section.id === 'returns' && (
                      <div className="space-y-6 text-gray-700 leading-relaxed">
                        <div className="space-y-4">
                          <h4 className="font-semibold text-gray-900">Return Policy</h4>
                          <p>We accept returns within 30 days of delivery for most Products in their original condition. Some items are non-returnable (e.g., personalized products, digital downloads).</p>
                        </div>
                        <div className="space-y-4">
                          <h4 className="font-semibold text-gray-900">Refunds</h4>
                          <p>Refunds are processed within 3-5 business days after we receive and inspect the returned Product. Refunds are issued to the original payment method.</p>
                        </div>
                      </div>
                    )}

                    {section.id === 'intellectual' && (
                      <div className="space-y-6 text-gray-700 leading-relaxed">
                        <div className="space-y-4">
                          <h4 className="font-semibold text-gray-900">Ownership</h4>
                          <p>All content, features, and functionality on our Services, including text, graphics, logos, images, and software, are owned by us or our licensors and are protected by intellectual property laws.</p>
                        </div>
                        <div className="space-y-4">
                          <h4 className="font-semibold text-gray-900">Limited License</h4>
                          <p>We grant you a limited, non-exclusive, non-transferable license to access and use our Services for personal, non-commercial purposes.</p>
                        </div>
                      </div>
                    )}

                    {section.id === 'conduct' && (
                      <div className="space-y-6 text-gray-700 leading-relaxed">
                        <p>You agree not to:</p>
                        <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 ml-4">
                          {[
                            "Use our Services for any illegal purpose",
                            "Harass, abuse, or harm another person",
                            "Interfere with our Services",
                            "Attempt unauthorized access",
                            "Use automated systems",
                            "Impersonate any person",
                            "Upload viruses or malicious code",
                            "Collect information improperly"
                          ].map((item, i) => (
                            <li key={i} className="flex items-start gap-2">
                              <div className="w-1.5 h-1.5 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {section.id === 'liability' && (
                      <div className="space-y-6 text-gray-700 leading-relaxed">
                        <div className="space-y-4">
                          <h4 className="font-semibold text-gray-900">No Warranty</h4>
                          <p>OUR SERVICES ARE PROVIDED "AS IS" AND "AS AVAILABLE" WITHOUT WARRANTIES OF ANY KIND, EITHER EXPRESS OR IMPLIED, INCLUDING IMPLIED WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, OR NON-INFRINGEMENT.</p>
                        </div>
                        <div className="space-y-4">
                          <h4 className="font-semibold text-gray-900">Limitation</h4>
                          <p>TO THE MAXIMUM EXTENT PERMITTED BY LAW, WE SHALL NOT BE LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES, OR ANY LOSS OF PROFITS OR REVENUES.</p>
                        </div>
                      </div>
                    )}

                    {section.id === 'privacy' && (
                      <div className="space-y-6 text-gray-700 leading-relaxed">
                        <div className="space-y-4">
                          <h4 className="font-semibold text-gray-900">Privacy Policy</h4>
                          <p>Your use of our Services is also governed by our Privacy Policy, which explains how we collect, use, and protect your personal information.</p>
                        </div>
                        <div className="space-y-4">
                          <h4 className="font-semibold text-gray-900">Data Collection</h4>
                          <p>We collect information you provide directly to us, automatically through your use of our Services, and from third parties.</p>
                        </div>
                      </div>
                    )}

                    {section.id === 'termination' && (
                      <div className="space-y-6 text-gray-700 leading-relaxed">
                        <div className="space-y-4">
                          <h4 className="font-semibold text-gray-900">By You</h4>
                          <p>You may terminate your account at any time by contacting customer support or using the account deletion feature in your account settings.</p>
                        </div>
                        <div className="space-y-4">
                          <h4 className="font-semibold text-gray-900">By Us</h4>
                          <p>We may suspend or terminate your access to our Services immediately, without prior notice, for conduct that we believe violates these Terms or is harmful to other users.</p>
                        </div>
                      </div>
                    )}

                    {section.id === 'governing' && (
                      <div className="space-y-6 text-gray-700 leading-relaxed">
                        <div className="space-y-4">
                          <h4 className="font-semibold text-gray-900">Jurisdiction</h4>
                          <p>These Terms shall be governed by and construed in accordance with the laws of the State of Delaware, without regard to its conflict of law principles.</p>
                        </div>
                        <div className="space-y-4">
                          <h4 className="font-semibold text-gray-900">Dispute Resolution</h4>
                          <p>Any disputes arising from these Terms or your use of our Services shall be resolved through binding arbitration in Delaware, rather than in court.</p>
                        </div>
                      </div>
                    )}

                    {section.id === 'changes' && (
                      <div className="space-y-6 text-gray-700 leading-relaxed">
                        <div className="space-y-4">
                          <h4 className="font-semibold text-gray-900">Updates</h4>
                          <p>We reserve the right to modify these Terms at any time. We will provide notice of material changes by posting the updated Terms on our website and updating the "Last Updated" date.</p>
                        </div>
                        <div className="space-y-4">
                          <h4 className="font-semibold text-gray-900">Continued Use</h4>
                          <p>Your continued use of our Services after any changes constitutes your acceptance of the new Terms. If you do not agree to the new Terms, you must stop using our Services.</p>
                        </div>
                      </div>
                    )}

                    {section.id === 'contact' && (
                      <div className="space-y-6">
                        <p className="text-gray-700">If you have any questions about these Terms, please contact us:</p>
                        <div className="bg-gradient-to-br from-gray-50 to-white rounded-xl p-8 border border-gray-200">
                          <div className="space-y-6">
                            <div>
                              <h4 className="font-semibold text-gray-900 mb-3">TechShop Inc.</h4>
                              <div className="space-y-1 text-gray-600">
                                <p>123 Innovation Drive</p>
                                <p>San Francisco, CA 94107</p>
                                <p>United States</p>
                              </div>
                            </div>
                            <div className="flex items-start gap-3">
                              <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                                <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                </svg>
                              </div>
                              <div>
                                <p className="font-medium text-gray-900">Email</p>
                                <a href="mailto:legal@techshop.com" className="text-blue-600 hover:text-blue-700 transition-colors">
                                  legal@techshop.com
                                </a>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                  </section>
                ))}

                {/* Acceptance Section */}
                <div className="mt-16 pt-8 border-t border-gray-200">
                  <div className="bg-gradient-to-r from-blue-50 to-blue-100 rounded-2xl p-8 border border-blue-200">
                    <div className="flex items-start gap-6">
                      <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center flex-shrink-0">
                        <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                        </svg>
                      </div>
                      <div>
                        <h3 className="text-xl font-semibold text-gray-900 mb-3">Acceptance of Terms</h3>
                        <p className="text-gray-700 mb-4">
                          By accessing or using our Services, you acknowledge that you have read, understood, and agree to be bound by these Terms of Service.
                        </p>
                        <p className="text-sm text-gray-600">
                          These Terms were last updated on <strong>{formatDate()}</strong> and are effective immediately.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Related Policies Cards */}
            <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
                { 
                title: 'Privacy Policy', 
                description: 'Learn how we collect, use, and protect your personal information.',
                icon: () => (
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                    </svg>
                ),
                color: 'green',
                link: '/privacy'
                },
                { 
                title: 'Returns Policy', 
                description: 'Detailed information about returns, exchanges, and refunds.',
                icon: () => (
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M16 15v-1a4 4 0 00-4-4H8m0 0l3 3m-3-3l3-3m9 14V5a2 2 0 00-2-2H6a2 2 0 00-2 2v16l4-2 4 2 4-2 4 2z" />
                    </svg>
                ),
                color: 'purple',
                link: '/returns'
                },
                { 
                title: 'Shipping Information', 
                description: 'Shipping options, delivery times, and international shipping details.',
                icon: () => (
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 17a2 2 0 11-4 0 2 2 0 014 0zM19 17a2 2 0 11-4 0 2 2 0 014 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h1m8-1a1 1 0 01-1 1H9m4-1V8a1 1 0 011-1h2.586a1 1 0 01.707.293l3.414 3.414a1 1 0 01.293.707V16a1 1 0 01-1 1h-1m-6-1a1 1 0 001 1h1M5 17a2 2 0 104 0m-4 0a2 2 0 114 0m6 0a2 2 0 104 0m-4 0a2 2 0 114 0" />
                    </svg>
                ),
                color: 'blue',
                link: '/shipping'
                }
            ].map((policy) => {
                const Icon = policy.icon;
                const colorClasses = {
                green: { bg: 'bg-green-50', text: 'text-green-600', border: 'border-green-200' },
                purple: { bg: 'bg-purple-50', text: 'text-purple-600', border: 'border-purple-200' },
                blue: { bg: 'bg-blue-50', text: 'text-blue-600', border: 'border-blue-200' }
                };
                const colors = colorClasses[policy.color];

                return (
                <Link
                    key={policy.title}
                    to={policy.link}
                    className="group bg-white rounded-2xl border border-gray-200 p-6 hover:border-gray-300 hover:shadow-xl hover:shadow-gray-100 transition-all duration-300 hover:-translate-y-1"
                >
                    <div 
                    className={`w-12 h-12 ${colors.bg} rounded-xl flex items-center justify-center mb-4 group-hover:scale-105 transition-transform duration-300`}
                    >
                    <Icon />
                    </div>
                    <h3 className="font-semibold text-gray-900 mb-2 group-hover:text-gray-800 transition-colors">
                    {policy.title}
                    </h3>
                    <p className="text-gray-600 text-sm">
                    {policy.description}
                    </p>
                </Link>
                );
            })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TermsOfService;