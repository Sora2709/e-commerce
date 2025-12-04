import React, { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { 
  User,
  Mail, 
  Lock, 
  CheckCircle,
  ShieldCheck,
  ArrowRight,
  Eye,
  EyeOff,
  Sparkles,
  Gift,
  Truck,
  CreditCard,
  Star,
  Loader2,
  X
} from 'lucide-react'

const Register = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  })
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [passwordStrength, setPasswordStrength] = useState(0)
  const [errors, setErrors] = useState({})
  const [showSuccess, setShowSuccess] = useState(false)
  const [acceptTerms, setAcceptTerms] = useState(false)
  const [acceptNewsletter, setAcceptNewsletter] = useState(false)
  const { register, user, error, clearError } = useAuth()
  const navigate = useNavigate()

  useEffect(() => {
    if (user) {
      navigate('/')
    }
    return () => clearError()
  }, [user, navigate])

  useEffect(() => {
    const strength = calculatePasswordStrength(formData.password)
    setPasswordStrength(strength)
    
    // Validate passwords match in real-time
    if (formData.confirmPassword && formData.password !== formData.confirmPassword) {
      setErrors(prev => ({ ...prev, confirmPassword: 'Passwords do not match' }))
    } else {
      setErrors(prev => ({ ...prev, confirmPassword: null }))
    }
  }, [formData.password, formData.confirmPassword])

  const calculatePasswordStrength = (password) => {
    let strength = 0
    if (password.length >= 8) strength++
    if (/[A-Z]/.test(password)) strength++
    if (/[a-z]/.test(password)) strength++
    if (/[0-9]/.test(password)) strength++
    if (/[^A-Za-z0-9]/.test(password)) strength++
    return strength
  }

  const getPasswordStrengthColor = () => {
    switch(passwordStrength) {
      case 0: return 'bg-slate-200'
      case 1: return 'bg-red-500'
      case 2: return 'bg-orange-500'
      case 3: return 'bg-yellow-500'
      case 4: return 'bg-blue-500'
      case 5: return 'bg-green-500'
      default: return 'bg-slate-200'
    }
  }

  const getPasswordStrengthText = () => {
    switch(passwordStrength) {
      case 0: return 'Enter password'
      case 1: return 'Very weak'
      case 2: return 'Weak'
      case 3: return 'Good'
      case 4: return 'Strong'
      case 5: return 'Very strong'
      default: return 'Enter password'
    }
  }

  const validateForm = () => {
    const newErrors = {}
    
    if (!formData.name.trim()) newErrors.name = 'Name is required'
    if (!formData.email.trim()) newErrors.email = 'Email is required'
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Email is invalid'
    
    if (!formData.password) newErrors.password = 'Password is required'
    else if (passwordStrength < 3) newErrors.password = 'Please choose a stronger password'
    
    if (!formData.confirmPassword) newErrors.confirmPassword = 'Please confirm your password'
    else if (formData.password !== formData.confirmPassword) newErrors.confirmPassword = 'Passwords do not match'
    
    if (!acceptTerms) newErrors.terms = 'You must accept the terms and conditions'
    
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }))
    // Clear error for this field
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: null }))
    }
    if (error) clearError()
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (!validateForm()) return

    setLoading(true)
    const result = await register({
      name: formData.name,
      email: formData.email,
      password: formData.password,
      subscribeToNewsletter: acceptNewsletter,
      acceptTerms,
    })
    setLoading(false)

    if (result.success) {
      setShowSuccess(true)
      setTimeout(() => {
        navigate('/')
      }, 2000)
    }
  }

  const requirements = [
    { id: 'length', text: 'At least 8 characters', met: formData.password.length >= 8 },
    { id: 'uppercase', text: 'One uppercase letter', met: /[A-Z]/.test(formData.password) },
    { id: 'lowercase', text: 'One lowercase letter', met: /[a-z]/.test(formData.password) },
    { id: 'number', text: 'One number', met: /[0-9]/.test(formData.password) },
    { id: 'special', text: 'One special character', met: /[^A-Za-z0-9]/.test(formData.password) },
  ]

  const benefits = [
    {
      icon: Gift,
      title: 'Welcome Gift',
      description: 'Get 20% off your first order',
      gradient: 'from-purple-500 to-pink-500'
    },
    {
      icon: Truck,
      title: 'Free Express Shipping',
      description: 'On all orders over $100',
      gradient: 'from-blue-500 to-cyan-500'
    },
    {
      icon: Star,
      title: 'Exclusive Access',
      description: 'Early access to sales & products',
      gradient: 'from-amber-500 to-orange-500'
    },
    {
      icon: CreditCard,
      title: 'Priority Support',
      description: 'Dedicated customer service',
      gradient: 'from-emerald-500 to-green-500'
    }
  ]

  return (
    <div className="min-h-screen bg-white flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-grid-slate-100 [mask-image:linear-gradient(0deg,white,rgba(255,255,255,0.6))]" />
      
      <div className="relative max-w-6xl w-full mx-auto">
        {/* Success Modal */}
        {showSuccess && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-in fade-in duration-300">
            <div className="bg-white rounded-2xl p-8 max-w-md w-full text-center animate-in slide-in-from-bottom-5">
              <div className="w-20 h-20 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-3">Welcome Aboard!</h3>
              <p className="text-slate-600 mb-6">
                Your account has been created successfully. Redirecting to your dashboard...
              </p>
              <div className="w-12 h-1.5 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full mx-auto animate-pulse" />
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-2 bg-white rounded-3xl shadow-2xl overflow-hidden border border-slate-200">
          {/* Left Column - Hero Section */}
          <div className="hidden lg:flex bg-gradient-to-br from-slate-900 to-slate-800 p-12 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/50 to-transparent" />
            <div className="absolute inset-0 bg-grid-white/10 [mask-image:linear-gradient(0deg,transparent,black)]" />
            
            <div className="relative z-10 flex flex-col justify-between h-full">
              <div>
                <div className="flex items-center gap-3 mb-12">
                  <div className="w-12 h-12 bg-white/10 backdrop-blur-sm rounded-xl flex items-center justify-center">
                    <Sparkles className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h1 className="text-3xl font-bold text-white">Premium Store</h1>
                    <p className="text-slate-300 text-sm">Exclusive membership</p>
                  </div>
                </div>

                <div className="mb-12">
                  <h2 className="text-4xl font-bold text-white mb-6 leading-tight">
                    Join Our<br />Premium Community
                  </h2>
                  <p className="text-slate-300 text-lg">
                    Experience exclusive benefits, premium products, and personalized service.
                  </p>
                </div>

                {/* Benefits Grid */}
                <div className="grid grid-cols-2 gap-4 mb-12">
                  {benefits.map((benefit, index) => {
                    const Icon = benefit.icon
                    return (
                      <div key={index} className="bg-white/5 backdrop-blur-sm rounded-xl p-4 border border-white/10">
                        <div className={`w-12 h-12 bg-gradient-to-r ${benefit.gradient} rounded-lg flex items-center justify-center mb-3`}>
                          <Icon className="w-6 h-6 text-white" />
                        </div>
                        <h4 className="font-semibold text-white text-sm mb-1">{benefit.title}</h4>
                        <p className="text-slate-400 text-xs">{benefit.description}</p>
                      </div>
                    )
                  })}
                </div>

                {/* Features List */}
                <div className="space-y-3">
                  <h3 className="text-xl font-bold text-white mb-4">Premium Features:</h3>
                  {[
                    'Personal shopping assistant',
                    'VIP customer support',
                    'Exclusive member pricing',
                    'Early product access',
                    'Free returns & exchanges',
                    'Birthday rewards'
                  ].map((feature, index) => (
                    <div key={index} className="flex items-center gap-3">
                      <div className="w-6 h-6 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center flex-shrink-0">
                        <CheckCircle className="w-4 h-4 text-white" />
                      </div>
                      <span className="text-slate-200 text-sm">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Stats */}
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
                <div className="grid grid-cols-3 gap-4">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-white mb-1">50K+</div>
                    <div className="text-slate-300 text-sm">Premium Members</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-white mb-1">4.8★</div>
                    <div className="text-slate-300 text-sm">Average Rating</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-white mb-1">98%</div>
                    <div className="text-slate-300 text-sm">Satisfaction</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Decorative Elements */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-blue-500/20 to-transparent rounded-full -translate-y-32 translate-x-32" />
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-tr from-purple-500/10 to-transparent rounded-full -translate-x-48 translate-y-48" />
          </div>

          {/* Right Column - Registration Form */}
          <div className="p-8 md:p-12 lg:p-16">
            <div className="max-w-md mx-auto">
              <div className="mb-8">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-xl">
                    <User className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h1 className="text-2xl lg:text-3xl font-bold text-slate-900">Create Account</h1>
                    <p className="text-slate-600">Join our premium community</p>
                  </div>
                </div>
              </div>

              {error && (
                <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-xl animate-in slide-in-from-top-5">
                  <div className="flex items-center">
                    <svg className="w-5 h-5 text-red-500 mr-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                    </svg>
                    <span className="text-red-700 font-medium text-sm">{error}</span>
                  </div>
                </div>
              )}

              <form className="space-y-6" onSubmit={handleSubmit} noValidate>
                {/* Name Field */}
                <div>
                  <label htmlFor="name" className="block text-sm font-semibold text-slate-900 mb-2">
                    Full Name
                  </label>
                  <div className="relative group">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <User className="h-5 w-5 text-slate-400 group-hover:text-slate-600 transition-colors" />
                    </div>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      className={`block w-full pl-10 pr-4 py-3.5 bg-slate-50 border rounded-xl focus:ring-2 focus:border-transparent transition-all duration-200 hover:bg-white ${
                        errors.name 
                          ? 'border-red-300 focus:ring-red-500' 
                          : 'border-slate-200 hover:border-slate-300 focus:ring-blue-500 focus:border-blue-500'
                      }`}
                      placeholder="John Doe"
                      value={formData.name}
                      onChange={handleChange}
                    />
                  </div>
                  {errors.name && (
                    <p className="mt-2 text-sm text-red-600">{errors.name}</p>
                  )}
                </div>

                {/* Email Field */}
                <div>
                  <label htmlFor="email" className="block text-sm font-semibold text-slate-900 mb-2">
                    Email Address
                  </label>
                  <div className="relative group">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <Mail className="h-5 w-5 text-slate-400 group-hover:text-slate-600 transition-colors" />
                    </div>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      className={`block w-full pl-10 pr-4 py-3.5 bg-slate-50 border rounded-xl focus:ring-2 focus:border-transparent transition-all duration-200 hover:bg-white ${
                        errors.email 
                          ? 'border-red-300 focus:ring-red-500' 
                          : 'border-slate-200 hover:border-slate-300 focus:ring-blue-500 focus:border-blue-500'
                      }`}
                      placeholder="you@company.com"
                      value={formData.email}
                      onChange={handleChange}
                    />
                  </div>
                  {errors.email && (
                    <p className="mt-2 text-sm text-red-600">{errors.email}</p>
                  )}
                </div>

                {/* Password Field */}
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <label htmlFor="password" className="block text-sm font-semibold text-slate-900">
                      Password
                    </label>
                    <span className={`text-xs font-medium ${
                      passwordStrength <= 1 ? 'text-red-600' :
                      passwordStrength === 2 ? 'text-orange-600' :
                      passwordStrength === 3 ? 'text-yellow-600' :
                      passwordStrength === 4 ? 'text-blue-600' : 'text-green-600'
                    }`}>
                      {getPasswordStrengthText()}
                    </span>
                  </div>
                  
                  <div className="relative group">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <Lock className="h-5 w-5 text-slate-400 group-hover:text-slate-600 transition-colors" />
                    </div>
                    <input
                      id="password"
                      name="password"
                      type={showPassword ? "text" : "password"}
                      required
                      className={`block w-full pl-10 pr-12 py-3.5 bg-slate-50 border rounded-xl focus:ring-2 focus:border-transparent transition-all duration-200 hover:bg-white ${
                        errors.password 
                          ? 'border-red-300 focus:ring-red-500' 
                          : 'border-slate-200 hover:border-slate-300 focus:ring-blue-500 focus:border-blue-500'
                      }`}
                      placeholder="Create a strong password"
                      value={formData.password}
                      onChange={handleChange}
                    />
                    <button
                      type="button"
                      className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-slate-600 transition-colors"
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? (
                        <EyeOff className="h-5 w-5" />
                      ) : (
                        <Eye className="h-5 w-5" />
                      )}
                    </button>
                  </div>

                  {/* Password Strength Meter */}
                  <div className="mt-3">
                    <div className="h-1.5 bg-slate-200 rounded-full overflow-hidden">
                      <div 
                        className={`h-full transition-all duration-300 ${getPasswordStrengthColor()}`}
                        style={{ width: `${(passwordStrength / 5) * 100}%` }}
                      />
                    </div>
                  </div>

                  {/* Password Requirements */}
                  {formData.password && (
                    <div className="mt-4 space-y-2">
                      {requirements.map((req) => (
                        <div key={req.id} className="flex items-center">
                          <div className={`w-5 h-5 rounded-md flex items-center justify-center mr-3 ${
                            req.met ? 'bg-green-100' : 'bg-slate-100'
                          }`}>
                            {req.met ? (
                              <CheckCircle className="w-3.5 h-3.5 text-green-600" />
                            ) : (
                              <div className="w-2 h-2 bg-slate-300 rounded-full" />
                            )}
                          </div>
                          <span className={`text-sm ${req.met ? 'text-green-600' : 'text-slate-500'}`}>
                            {req.text}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                  {errors.password && (
                    <p className="mt-2 text-sm text-red-600">{errors.password}</p>
                  )}
                </div>

                {/* Confirm Password Field */}
                <div>
                  <label htmlFor="confirmPassword" className="block text-sm font-semibold text-slate-900 mb-2">
                    Confirm Password
                  </label>
                  <div className="relative group">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <Lock className="h-5 w-5 text-slate-400 group-hover:text-slate-600 transition-colors" />
                    </div>
                    <input
                      id="confirmPassword"
                      name="confirmPassword"
                      type={showConfirmPassword ? "text" : "password"}
                      required
                      className={`block w-full pl-10 pr-12 py-3.5 bg-slate-50 border rounded-xl focus:ring-2 focus:border-transparent transition-all duration-200 hover:bg-white ${
                        errors.confirmPassword 
                          ? 'border-red-300 focus:ring-red-500' 
                          : formData.confirmPassword && formData.password === formData.confirmPassword
                          ? 'border-green-300 focus:ring-green-500'
                          : 'border-slate-200 hover:border-slate-300 focus:ring-blue-500 focus:border-blue-500'
                      }`}
                      placeholder="Confirm your password"
                      value={formData.confirmPassword}
                      onChange={handleChange}
                    />
                    <button
                      type="button"
                      className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-slate-600 transition-colors"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    >
                      {showConfirmPassword ? (
                        <EyeOff className="h-5 w-5" />
                      ) : (
                        <Eye className="h-5 w-5" />
                      )}
                    </button>
                  </div>
                  {formData.confirmPassword && formData.password === formData.confirmPassword && (
                    <p className="mt-2 text-sm text-green-600 flex items-center">
                      <CheckCircle className="w-4 h-4 mr-1" />
                      Passwords match
                    </p>
                  )}
                  {errors.confirmPassword && (
                    <p className="mt-2 text-sm text-red-600">{errors.confirmPassword}</p>
                  )}
                </div>

                {/* Terms & Newsletter */}
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <button
                      type="button"
                      onClick={() => setAcceptTerms(!acceptTerms)}
                      className="flex items-start group"
                    >
                      <div className={`w-5 h-5 rounded border-2 flex items-center justify-center transition-all mt-0.5 ${
                        acceptTerms 
                          ? 'bg-blue-500 border-blue-500' 
                          : 'border-slate-300 group-hover:border-slate-400'
                      }`}>
                        {acceptTerms && <CheckCircle className="w-4 h-4 text-white" />}
                      </div>
                    </button>
                    <div className="text-sm text-slate-700">
                      <p>
                        I agree to the{' '}
                        <Link to="/terms" className="text-blue-500 hover:text-blue-600 font-medium">
                          Terms of Service
                        </Link>{' '}
                        and{' '}
                        <Link to="/privacy" className="text-blue-500 hover:text-blue-600 font-medium">
                          Privacy Policy
                        </Link>
                      </p>
                      {errors.terms && (
                        <p className="mt-1 text-sm text-red-600">{errors.terms}</p>
                      )}
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <button
                      type="button"
                      onClick={() => setAcceptNewsletter(!acceptNewsletter)}
                      className="flex items-start group"
                    >
                      <div className={`w-5 h-5 rounded border-2 flex items-center justify-center transition-all mt-0.5 ${
                        acceptNewsletter 
                          ? 'bg-emerald-500 border-emerald-500' 
                          : 'border-slate-300 group-hover:border-slate-400'
                      }`}>
                        {acceptNewsletter && <CheckCircle className="w-4 h-4 text-white" />}
                      </div>
                    </button>
                    <div className="text-sm text-slate-700">
                      <p>Receive exclusive offers, product updates, and style inspiration.</p>
                    </div>
                  </div>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-gradient-to-r from-blue-500 to-indigo-500 text-white font-semibold py-3.5 px-4 rounded-xl hover:from-blue-600 hover:to-indigo-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center group shadow-lg shadow-blue-500/25 hover:shadow-xl hover:shadow-blue-500/40"
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin mr-3" />
                      Creating Account...
                    </>
                  ) : (
                    <>
                      <span>Create Premium Account</span>
                      <ArrowRight className="w-5 h-5 ml-3 group-hover:translate-x-1 transition-transform" />
                    </>
                  )}
                </button>
              </form>

              {/* Sign In Link */}
              <div className="mt-8 text-center">
                <p className="text-slate-600">
                  Already have an account?{' '}
                  <Link
                    to="/login"
                    className="font-semibold text-blue-500 hover:text-blue-600 transition-colors"
                  >
                    Sign in
                  </Link>
                </p>
              </div>

              {/* Security Notice */}
              <div className="mt-8 pt-6 border-t border-slate-100">
                <div className="flex items-start gap-3">
                  <ShieldCheck className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-medium text-slate-900 mb-1">Bank-Level Security</p>
                    <p className="text-xs text-slate-600">
                      Your information is protected with 256-bit SSL encryption and never shared with third parties.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Links */}
        <div className="mt-8 text-center">
          <div className="flex flex-wrap justify-center gap-6 text-sm text-slate-600">
            <Link to="/privacy" className="hover:text-slate-900 transition-colors">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-slate-900 transition-colors">Terms of Service</Link>
            <Link to="/help" className="hover:text-slate-900 transition-colors">Help Center</Link>
            <Link to="/contact" className="hover:text-slate-900 transition-colors">Contact</Link>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Register