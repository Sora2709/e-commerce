import React, { useState } from 'react'
import toast from 'react-hot-toast'
import { 
  Mail, 
  Phone, 
  MapPin, 
  Send, 
  Clock, 
  Globe,
  MessageCircle,
  HelpCircle,
  ChevronRight,
  ArrowUpRight,
  Users,
  Shield,
  CheckCircle,
  Sparkles,
  Twitter,
  Linkedin,
  Instagram,
  Facebook,
  Headphones,
  Package,
  CreditCard,
  Truck
} from 'lucide-react'

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  })
  const [loading, setLoading] = useState(false)
  const [activeFAQ, setActiveFAQ] = useState(null)

  const handleChange = (e) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    
    // Simulate form submission
    setTimeout(() => {
      toast.success('Message sent successfully! We will get back to you within 24 hours.')
      setFormData({ name: '', email: '', subject: '', message: '' })
      setLoading(false)
    }, 1500)
  }

  const contactInfo = [
    {
      icon: Mail,
      title: 'Email Support',
      details: 'sambath.sora@gmail.com',
      subtitle: 'General Inquiries',
      description: 'Typical response: 2 hours',
      gradient: 'from-blue-500 to-blue-600',
      bg: 'bg-blue-50'
    },
    {
      icon: Phone,
      title: 'Phone Support',
      details: '087 443 179',
      subtitle: 'Sales & Support',
      description: 'Mon-Fri: 9AM-6PM EST',
      gradient: 'from-emerald-500 to-emerald-600',
      bg: 'bg-emerald-50'
    },
    {
      icon: MapPin,
      title: 'Visit Office',
      details: '123 Commerce Street',
      subtitle: 'Battambang Cambodai ',
      description: 'By appointment only',
      gradient: 'from-purple-500 to-purple-600',
      bg: 'bg-purple-50'
    }
  ]

  const socialPlatforms = [
    {
      name: 'Twitter',
      icon: Twitter,
      color: 'from-blue-400 to-blue-500',
      handle: '@T-sora'
    },
    {
      name: 'LinkedIn',
      icon: Linkedin,
      color: 'from-blue-600 to-blue-700',
      handle: 'sora-company'
    },
    {
      name: 'Instagram',
      icon: Instagram,
      color: 'from-purple-600 to-pink-600',
      handle: '@I-sora'
    },
    {
      name: 'Facebook',
      icon: Facebook,
      color: 'from-blue-700 to-blue-800',
      handle: '@F-sora'
    }
  ]

  const faqItems = [
    {
      question: 'What are your shipping options and costs?',
      answer: 'We offer standard shipping (3-5 business days) for $5.99, express shipping (1-2 business days) for $12.99, and free shipping on all orders over $50. International shipping rates vary by destination.',
      icon: Truck
    },
    {
      question: 'How can I return or exchange an item?',
      answer: 'You can return any item within 30 days of delivery for a full refund. Items must be unused and in original packaging. Exchanges are free for defective items. Start your return process in your account dashboard.',
      icon: Package
    },
    {
      question: 'Do you offer technical support for products?',
      answer: 'Yes, we provide comprehensive technical support for all our products. Our support team is available via email, phone, and live chat during business hours. We also have detailed product guides and tutorials available online.',
      icon: Headphones
    },
    {
      question: 'What payment methods do you accept?',
      answer: 'We accept all major credit cards (Visa, MasterCard, American Express), PayPal, Apple Pay, Google Pay, and cryptocurrency. All payments are processed securely with 256-bit SSL encryption.',
      icon: CreditCard
    }
  ]

  const supportStats = [
    {
      value: '24/7',
      label: 'Support Available',
      icon: Clock,
      color: 'text-blue-600',
      bg: 'bg-blue-50'
    },
    {
      value: '2',
      label: 'Hour Response Time',
      icon: CheckCircle,
      color: 'text-emerald-600',
      bg: 'bg-emerald-50'
    },
    {
      value: '99.9%',
      label: 'Satisfaction Rate',
      icon: Shield,
      color: 'text-purple-600',
      bg: 'bg-purple-50'
    },
    {
      value: '50+',
      label: 'Countries Served',
      icon: Globe,
      color: 'text-amber-600',
      bg: 'bg-amber-50'
    }
  ]

  return (
    <div className="min-h-screen bg-white pt-24">
      <div className="container mx-auto px-6 lg:px-8 max-w-7xl">
        {/* Header Section */}
        <div className="mb-16">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-px bg-gradient-to-r from-slate-300 to-transparent"></div>
            <span className="text-sm font-medium text-slate-500 uppercase tracking-wider">Get In Touch</span>
            <div className="w-8 h-px bg-gradient-to-l from-slate-300 to-transparent"></div>
          </div>
          
          <div className="max-w-3xl">
            <h1 className="text-4xl lg:text-5xl font-bold text-slate-900 mb-6 tracking-tight">
              Contact <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-blue-800">Support</span>
            </h1>
            <p className="text-lg text-slate-600">
              Our dedicated team is here to assist you. Reach out via any channel below for prompt, 
              professional support tailored to your needs.
            </p>
          </div>
        </div>

        {/* Contact Cards & Form */}
        <div className="grid lg:grid-cols-3 gap-8 mb-20">
          {/* Contact Cards */}
          <div className="space-y-6">
            {contactInfo.map((item, index) => {
              const Icon = item.icon
              return (
                <div 
                  key={index} 
                  className="group bg-white rounded-2xl border border-slate-200 p-6 hover:shadow-xl hover:-translate-y-2 transition-all duration-500"
                >
                  <div className="flex items-start gap-4">
                    <div className={`w-12 h-12 ${item.bg} rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300`}>
                      <Icon className={`w-6 h-6 ${item.gradient.replace('from-', 'text-').split(' ')[0]}`} />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-slate-900 mb-1">{item.title}</h3>
                      <div className="text-slate-900 font-medium text-base mb-1">{item.details}</div>
                      <div className="text-sm text-slate-500 mb-2">{item.subtitle}</div>
                      <div className="flex items-center gap-2 text-sm text-slate-400">
                        <Clock className="w-4 h-4" />
                        {item.description}
                      </div>
                    </div>
                  </div>
                </div>
              )
            })}

            {/* Social Links */}
            <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-2xl p-6">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center">
                  <Sparkles className="w-4 h-4 text-white" />
                </div>
                <h3 className="text-lg font-semibold text-white">Connect With Us</h3>
              </div>
              <p className="text-slate-300 text-sm mb-6">
                Follow for updates, promotions, and exclusive content
              </p>
              <div className="space-y-3">
                {socialPlatforms.map((platform) => {
                  const Icon = platform.icon
                  return (
                    <a
                      key={platform.name}
                      href="#"
                      className="group flex items-center gap-4 p-3 bg-white/5 backdrop-blur-sm rounded-xl hover:bg-white/10 transition-all duration-300"
                    >
                      <div className={`w-10 h-10 bg-gradient-to-br ${platform.color} rounded-lg flex items-center justify-center`}>
                        <Icon className="w-5 h-5 text-white" />
                      </div>
                      <div className="flex-1">
                        <div className="text-sm font-medium text-white">{platform.name}</div>
                        <div className="text-xs text-slate-400">{platform.handle}</div>
                      </div>
                      <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-white group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                    </a>
                  )
                })}
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
              {/* Form Header */}
              <div className="bg-gradient-to-r from-slate-900 to-slate-800 p-8">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center">
                    <Send className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-white">Send a Message</h2>
                    <p className="text-slate-300">We'll respond within 24 hours</p>
                  </div>
                </div>
              </div>

              {/* Form Content */}
              <div className="p-8">
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-slate-700 mb-3">
                        Full Name
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 hover:bg-white"
                        placeholder="Enter Full Name"
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-3">
                        Email Address
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 hover:bg-white"
                        placeholder="Enter Your Email"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="subject" className="block text-sm font-medium text-slate-700 mb-3">
                      Subject
                    </label>
                    <select
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 hover:bg-white appearance-none"
                    >
                      <option value="">Select a subject</option>
                      <option value="General Inquiry">General Inquiry</option>
                      <option value="Technical Support">Technical Support</option>
                      <option value="Sales Question">Sales Question</option>
                      <option value="Return Request">Return Request</option>
                      <option value="Partnership">Partnership</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-slate-700 mb-3">
                      Message
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows="6"
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 hover:bg-white resize-none"
                      placeholder="Please describe your inquiry in detail..."
                    />
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t border-slate-200">
                    <div className="text-sm text-slate-500">
                      <span className="inline-flex items-center gap-2">
                        <Shield className="w-4 h-4 text-emerald-500" />
                        We respect your privacy
                      </span>
                    </div>
                    <button
                      type="submit"
                      disabled={loading}
                      className="px-8 py-3 bg-gradient-to-r from-slate-900 to-slate-800 text-white font-semibold rounded-xl hover:from-slate-800 hover:to-slate-700 transition-all duration-300 transform hover:-translate-y-0.5 hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-3"
                    >
                      {loading ? (
                        <>
                          <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                          <span>Sending...</span>
                        </>
                      ) : (
                        <>
                          <Send className="w-5 h-5" />
                          <span>Send Message</span>
                        </>
                      )}
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>

        {/* FAQ Section */}
        <div className="mb-20">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-slate-100 text-slate-700 rounded-full text-sm font-medium mb-4">
              <HelpCircle className="w-4 h-4" />
              Common Questions
            </div>
            <h2 className="text-4xl font-bold text-slate-900 mb-6">
              Frequently Asked Questions
            </h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Find quick answers to common questions about our services and policies.
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="space-y-4">
              {faqItems.map((faq, index) => {
                const Icon = faq.icon
                return (
                  <div 
                    key={index} 
                    className="group bg-white rounded-2xl border border-slate-200 hover:border-slate-300 hover:shadow-lg transition-all duration-300 overflow-hidden"
                  >
                    <button
                      onClick={() => setActiveFAQ(activeFAQ === index ? null : index)}
                      className="w-full px-8 py-6 flex items-center justify-between text-left hover:bg-slate-50 transition-all duration-300"
                    >
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 bg-slate-100 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                          <Icon className="w-5 h-5 text-slate-600" />
                        </div>
                        <div className="text-left">
                          <h3 className="text-lg font-semibold text-slate-900 mb-1">{faq.question}</h3>
                        </div>
                      </div>
                      <div className={`w-8 h-8 bg-slate-100 rounded-lg flex items-center justify-center transition-all duration-300 ${
                        activeFAQ === index ? 'bg-slate-900 text-white' : 'group-hover:bg-slate-200'
                      }`}>
                        <ChevronRight className={`w-4 h-4 transition-transform duration-300 ${
                          activeFAQ === index ? 'rotate-90' : ''
                        }`} />
                      </div>
                    </button>
                    
                    {activeFAQ === index && (
                      <div className="px-8 pb-6 pt-2 border-t border-slate-100">
                        <p className="text-slate-600 leading-relaxed">{faq.answer}</p>
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
          </div>
        </div>

        {/* Support Stats */}
        <div className="bg-gradient-to-br from-slate-50 to-blue-50 rounded-3xl p-8 md:p-12 mb-20">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/50 text-slate-700 rounded-full text-sm font-medium mb-4 backdrop-blur-sm">
              <Users className="w-4 h-4" />
              Support Excellence
            </div>
            <h2 className="text-3xl font-bold text-slate-900 mb-6">
              Premium Support Experience
            </h2>
            <p className="text-slate-600 max-w-2xl mx-auto">
              Our commitment to providing exceptional customer support is reflected in these numbers
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {supportStats.map((stat, index) => {
              const Icon = stat.icon
              return (
                <div key={index} className="text-center">
                  <div className={`w-12 h-12 ${stat.bg} rounded-xl flex items-center justify-center mx-auto mb-4`}>
                    <Icon className={`w-6 h-6 ${stat.color}`} />
                  </div>
                  <div className="text-3xl font-bold text-slate-900 mb-2">{stat.value}</div>
                  <div className="text-sm text-slate-600 font-medium">{stat.label}</div>
                </div>
              )
            })}
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center pb-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-slate-100 text-slate-700 rounded-full text-sm font-medium mb-6">
            <MessageCircle className="w-4 h-4" />
            Need Immediate Help?
          </div>
          <h2 className="text-3xl font-bold text-slate-900 mb-6">
            Still Have Questions?
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto mb-8">
            Our team is ready to assist you with any questions or concerns you may have.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="sambath.sora@gmail.com"
              className="inline-flex items-center justify-center gap-3 px-8 py-3 bg-gradient-to-r from-slate-900 to-slate-800 text-white font-semibold rounded-xl hover:from-slate-800 hover:to-slate-700 transition-all duration-300 shadow-lg hover:shadow-xl"
            >
              <Mail className="w-5 h-5" />
              <span>Email Support</span>
            </a>
            <a
              href="tel:087443179"
              className="inline-flex items-center justify-center gap-3 px-8 py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white font-semibold rounded-xl hover:from-blue-700 hover:to-blue-800 transition-all duration-300"
            >
              <Phone className="w-5 h-5" />
              <span>Call Now</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Contact