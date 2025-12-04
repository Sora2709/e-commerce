import React from 'react'
import { Link } from 'react-router-dom'
import { 
  Zap, 
  Shield, 
  CheckCircle, 
  Headphones, 
  Users, 
  Package, 
  Award, 
  Globe, 
  Heart, 
  Sparkles, 
  Target, 
  Eye,
  ShoppingBag,
  MessageCircle,
  ArrowRight,
  Star,
  TrendingUp,
  Clock,
  Rocket
} from 'lucide-react'

const About = () => {
  const features = [
    {
      icon: Zap,
      title: 'Lightning Fast',
      description: 'Express shipping with real-time tracking and guaranteed delivery windows.',
      color: 'from-blue-500 to-blue-600',
      bg: 'bg-blue-50'
    },
    {
      icon: Shield,
      title: 'Bank-Level Security',
      description: '256-bit SSL encryption and PCI DSS compliance for safe transactions.',
      color: 'from-emerald-500 to-emerald-600',
      bg: 'bg-emerald-50'
    },
    {
      icon: CheckCircle,
      title: 'Quality Guaranteed',
      description: 'Rigorous quality checks and 100% satisfaction guarantee on all products.',
      color: 'from-purple-500 to-purple-600',
      bg: 'bg-purple-50'
    },
    {
      icon: Headphones,
      title: '24/7 Support',
      description: 'Round-the-clock customer service with multiple support channels.',
      color: 'from-orange-500 to-orange-600',
      bg: 'bg-orange-50'
    }
  ]

  const stats = [
    {
      value: '50K+',
      label: 'Happy Customers',
      icon: Users,
      color: 'text-blue-600',
      bg: 'bg-blue-50'
    },
    {
      value: '2.5K+',
      label: 'Premium Products',
      icon: Package,
      color: 'text-emerald-600',
      bg: 'bg-emerald-50'
    },
    {
      value: '150+',
      label: 'Brand Partners',
      icon: Award,
      color: 'text-purple-600',
      bg: 'bg-purple-50'
    },
    {
      value: '98%',
      label: 'Satisfaction Rate',
      icon: Star,
      color: 'text-amber-600',
      bg: 'bg-amber-50'
    }
  ]

  const values = [
    {
      title: 'Customer First',
      description: 'We prioritize customer satisfaction above all else, ensuring exceptional service at every touchpoint.',
      icon: Users,
      color: 'from-blue-500 to-blue-600'
    },
    {
      title: 'Innovation Driven',
      description: 'Continuously evolving with technology to provide the best shopping experience.',
      icon: Rocket,
      color: 'from-purple-500 to-purple-600'
    },
    {
      title: 'Sustainable Future',
      description: 'Committed to eco-friendly practices and reducing our environmental footprint.',
      icon: Globe,
      color: 'from-emerald-500 to-emerald-600'
    }
  ]

  const timeline = [
    {
      year: '2020',
      title: 'Founded',
      description: 'Started with a vision to revolutionize online shopping',
      icon: Sparkles
    },
    {
      year: '2021',
      title: 'Growth',
      description: 'Expanded product catalog and launched mobile app',
      icon: TrendingUp
    },
    {
      year: '2022',
      title: 'Innovation',
      description: 'Introduced AI-powered recommendations and AR try-on',
      icon: Eye
    },
    {
      year: '2023',
      title: 'Excellence',
      description: 'Awarded "Best E-commerce Platform of the Year"',
      icon: Award
    }
  ]

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-slate-950 pt-32 pb-20">
        {/* Gradient Background */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-950 to-slate-900"></div>
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl"></div>
        </div>

        <div className="relative z-10 container mx-auto px-6 lg:px-8 max-w-7xl">
          <div className="max-w-4xl">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full border border-white/20 mb-8">
              <Sparkles className="w-4 h-4 text-white" />
              <span className="text-sm font-medium text-white">Est. 2020</span>
            </div>

            {/* Main Heading */}
            <h1 className="text-5xl lg:text-7xl font-bold text-white mb-6 leading-tight tracking-tight">
              Redefining
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">
                Online Shopping
              </span>
            </h1>

            {/* Description */}
            <p className="text-xl text-slate-300 mb-10 max-w-3xl leading-relaxed">
              Since 2020, we've been committed to delivering exceptional shopping experiences through 
              innovation, quality products, and unwavering dedication to customer satisfaction.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                to="/products"
                className="group inline-flex items-center justify-center gap-3 px-8 py-4 bg-white text-slate-900 font-semibold rounded-xl hover:bg-slate-100 transition-all duration-300 shadow-2xl hover:shadow-3xl transform hover:-translate-y-0.5"
              >
                <ShoppingBag className="w-5 h-5" />
                <span>Start Shopping</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                to="/contact"
                className="group inline-flex items-center justify-center gap-3 px-8 py-4 bg-transparent border-2 border-white/30 text-white font-semibold rounded-xl hover:bg-white/10 transition-all duration-300 backdrop-blur-sm"
              >
                <MessageCircle className="w-5 h-5" />
                <span>Contact Us</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
          <div className="animate-bounce">
            <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center">
              <div className="w-1 h-3 bg-white/50 rounded-full mt-2"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20">
        <div className="container mx-auto px-6 lg:px-8 max-w-7xl">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Mission & Vision Cards */}
            <div className="space-y-8">
              <div className="group bg-gradient-to-br from-blue-50 to-blue-100 rounded-3xl p-8 border border-blue-200 hover:shadow-xl transition-all duration-500">
                <div className="flex items-start gap-6">
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-500">
                    <Target className="w-8 h-8 text-white" />
                  </div>
                  <div>
                    <div className="inline-flex items-center gap-2 mb-3">
                      <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                      <span className="text-sm font-medium text-blue-600 uppercase tracking-wider">Our Mission</span>
                    </div>
                    <h3 className="text-2xl font-bold text-slate-900 mb-4">
                      Excellence in Every Interaction
                    </h3>
                    <p className="text-slate-600 leading-relaxed">
                      To provide a seamless, secure, and delightful shopping experience while offering 
                      quality products at competitive prices, supported by exceptional customer service.
                    </p>
                  </div>
                </div>
              </div>

              <div className="group bg-gradient-to-br from-purple-50 to-purple-100 rounded-3xl p-8 border border-purple-200 hover:shadow-xl transition-all duration-500">
                <div className="flex items-start gap-6">
                  <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-500">
                    <Eye className="w-8 h-8 text-white" />
                  </div>
                  <div>
                    <div className="inline-flex items-center gap-2 mb-3">
                      <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                      <span className="text-sm font-medium text-purple-600 uppercase tracking-wider">Our Vision</span>
                    </div>
                    <h3 className="text-2xl font-bold text-slate-900 mb-4">
                      Setting Industry Standards
                    </h3>
                    <p className="text-slate-600 leading-relaxed">
                      To become the most trusted and innovative e-commerce platform, setting new standards 
                      for online shopping through technology and customer-centric innovation.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Values */}
            <div>
              <div className="mb-10">
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-slate-100 text-slate-700 rounded-full text-sm font-medium mb-4">
                  <Heart className="w-4 h-4" />
                  Our Values
                </div>
                <h2 className="text-4xl lg:text-5xl font-bold text-slate-900 mb-6">
                  What Drives Us
                </h2>
                <p className="text-lg text-slate-600">
                  These core principles guide every decision we make and every experience we create.
                </p>
              </div>

              <div className="space-y-6">
                {values.map((value, index) => {
                  const Icon = value.icon
                  return (
                    <div key={index} className="group flex items-start gap-4 p-6 rounded-2xl hover:bg-slate-50 transition-all duration-300">
                      <div className={`w-12 h-12 bg-gradient-to-br ${value.color} rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300`}>
                        <Icon className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-slate-900 mb-2">{value.title}</h3>
                        <p className="text-slate-600">{value.description}</p>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gradient-to-b from-slate-50 to-white">
        <div className="container mx-auto px-6 lg:px-8 max-w-7xl">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-slate-100 text-slate-700 rounded-full text-sm font-medium mb-4">
              <TrendingUp className="w-4 h-4" />
              Our Journey in Numbers
            </div>
            <h2 className="text-4xl lg:text-5xl font-bold text-slate-900 mb-6">
              Making an Impact
            </h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Quantifying our commitment to excellence and customer satisfaction.
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((stat, index) => {
              const Icon = stat.icon
              return (
                <div key={index} className="group bg-white rounded-2xl border border-slate-200 p-8 hover:shadow-xl hover:-translate-y-2 transition-all duration-500">
                  <div className={`w-12 h-12 ${stat.bg} rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className={`w-6 h-6 ${stat.color}`} />
                  </div>
                  <div className="text-4xl font-bold text-slate-900 mb-2">{stat.value}</div>
                  <div className="text-slate-600 font-medium">{stat.label}</div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20">
        <div className="container mx-auto px-6 lg:px-8 max-w-7xl">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-slate-100 text-slate-700 rounded-full text-sm font-medium mb-4">
              <Clock className="w-4 h-4" />
              Our Journey
            </div>
            <h2 className="text-4xl lg:text-5xl font-bold text-slate-900 mb-6">
              Milestones Achieved
            </h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              A timeline of innovation, growth, and industry recognition.
            </p>
          </div>

          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-px bg-gradient-to-b from-blue-500 via-purple-500 to-pink-500"></div>

            <div className="space-y-12">
              {timeline.map((item, index) => {
                const Icon = item.icon
                const isEven = index % 2 === 0
                
                return (
                  <div key={index} className={`relative flex items-center ${isEven ? 'justify-start' : 'justify-end'}`}>
                    {/* Content */}
                    <div className={`w-full lg:w-5/12 ${isEven ? 'lg:pr-12' : 'lg:pl-12'}`}>
                      <div className="group bg-white rounded-2xl border border-slate-200 p-8 hover:shadow-xl transition-all duration-500">
                        <div className="flex items-center gap-4 mb-4">
                          <div className="w-12 h-12 bg-gradient-to-br from-slate-900 to-slate-800 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                            <Icon className="w-6 h-6 text-white" />
                          </div>
                          <div>
                            <div className="text-2xl font-bold text-slate-900">{item.year}</div>
                            <div className="text-sm text-slate-500">Year</div>
                          </div>
                        </div>
                        <h3 className="text-xl font-semibold text-slate-900 mb-3">{item.title}</h3>
                        <p className="text-slate-600">{item.description}</p>
                      </div>
                    </div>

                    {/* Timeline Dot */}
                    <div className="absolute left-1/2 transform -translate-x-1/2 w-8 h-8 bg-white border-4 border-blue-500 rounded-full"></div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gradient-to-b from-white to-slate-50">
        <div className="container mx-auto px-6 lg:px-8 max-w-7xl">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-slate-100 text-slate-700 rounded-full text-sm font-medium mb-4">
              <Sparkles className="w-4 h-4" />
              Why Choose Us
            </div>
            <h2 className="text-4xl lg:text-5xl font-bold text-slate-900 mb-6">
              Premium Experience
            </h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              We combine cutting-edge technology with exceptional service to deliver an unparalleled shopping experience.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => {
              const Icon = feature.icon
              return (
                <div key={index} className="group">
                  <div className="bg-white rounded-2xl border border-slate-200 p-8 hover:shadow-xl hover:-translate-y-2 transition-all duration-500 h-full">
                    <div className={`w-12 h-12 ${feature.bg} rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                      <Icon className={`w-6 h-6 ${feature.color.replace('from-', 'text-').split(' ')[0]}`} />
                    </div>
                    <h3 className="text-xl font-semibold text-slate-900 mb-3">{feature.title}</h3>
                    <p className="text-slate-600 leading-relaxed">{feature.description}</p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container mx-auto px-6 lg:px-8 max-w-7xl">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 to-slate-800 p-12 lg:p-16 text-center">
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-5">
              <div className="absolute inset-0" style={{
                backgroundImage: `radial-gradient(circle at 1px 1px, white 1px, transparent 0)`,
                backgroundSize: '40px 40px'
              }}></div>
            </div>
            
            <div className="relative z-10">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-8">
                <Rocket className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">
                Ready for Premium Shopping?
              </h2>
              <p className="text-xl text-slate-300 mb-10 max-w-2xl mx-auto">
                Join thousands of satisfied customers who trust us for quality, service, and innovation.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  to="/products"
                  className="px-10 py-4 bg-white text-slate-900 font-semibold rounded-xl hover:bg-slate-100 transition-all duration-300 flex items-center justify-center gap-3 text-lg shadow-2xl hover:shadow-3xl transform hover:-translate-y-0.5"
                >
                  <ShoppingBag className="w-5 h-5" />
                  Browse Products
                </Link>
                <Link
                  to="/contact"
                  className="px-10 py-4 bg-transparent border-2 border-white/30 text-white font-semibold rounded-xl hover:bg-white/10 transition-all duration-300 backdrop-blur-sm"
                >
                  Get In Touch
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default About