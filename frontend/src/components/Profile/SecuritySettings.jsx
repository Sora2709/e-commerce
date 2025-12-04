import React, { useState } from 'react'
import { useAuth } from '../../context/AuthContext'
import toast from 'react-hot-toast'

const SecuritySettings = ({ user }) => {
  const { updatePassword } = useAuth()
  const [passwordForm, setPasswordForm] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  })
  const [updatingPassword, setUpdatingPassword] = useState(false)
  const [showPassword, setShowPassword] = useState({
    current: false,
    new: false,
    confirm: false
  })

  const handlePasswordUpdate = async (e) => {
    e.preventDefault()
    
    // Validation
    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      toast.error('New passwords do not match')
      return
    }

    if (passwordForm.newPassword.length < 8) {
      toast.error('Password must be at least 8 characters long')
      return
    }

    // Password strength validation
    const hasUpperCase = /[A-Z]/.test(passwordForm.newPassword)
    const hasLowerCase = /[a-z]/.test(passwordForm.newPassword)
    const hasNumbers = /\d/.test(passwordForm.newPassword)
    const hasSpecialChar = /[!@#$%^&*(),.?":{}|<>]/.test(passwordForm.newPassword)

    if (!(hasUpperCase && hasLowerCase && hasNumbers && hasSpecialChar)) {
      toast.error('Password must contain uppercase, lowercase, number, and special character')
      return
    }

    try {
      setUpdatingPassword(true)
      const result = await updatePassword({
        currentPassword: passwordForm.currentPassword,
        newPassword: passwordForm.newPassword
      })

      if (result.success) {
        toast.success('Password updated successfully!')
        // Reset form
        setPasswordForm({
          currentPassword: '',
          newPassword: '',
          confirmPassword: ''
        })
      } else {
        toast.error(result.error || 'Failed to update password')
      }
    } catch (error) {
      console.error('Error updating password:', error)
      toast.error('Failed to update password')
    } finally {
      setUpdatingPassword(false)
    }
  }

  const handlePasswordChange = (e) => {
    const { name, value } = e.target
    setPasswordForm(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const togglePasswordVisibility = (field) => {
    setShowPassword(prev => ({
      ...prev,
      [field]: !prev[field]
    }))
  }

  const checkPasswordStrength = (password) => {
    if (!password) return { strength: 0, color: 'from-gray-200 to-gray-300', label: 'Empty', textColor: 'text-gray-500' }
    
    let strength = 0
    if (password.length >= 8) strength++
    if (/[A-Z]/.test(password)) strength++
    if (/[a-z]/.test(password)) strength++
    if (/\d/.test(password)) strength++
    if (/[!@#$%^&*(),.?":{}|<>]/.test(password)) strength++

    const gradients = [
      'from-red-400 to-red-500',
      'from-orange-400 to-orange-500',
      'from-yellow-400 to-yellow-500',
      'from-blue-400 to-blue-500',
      'from-green-400 to-green-500'
    ]
    const labels = ['Very Weak', 'Weak', 'Fair', 'Strong', 'Very Strong']
    const textColors = ['text-red-600', 'text-orange-600', 'text-yellow-600', 'text-blue-600', 'text-green-600']
    
    return {
      strength,
      color: gradients[strength - 1] || gradients[0],
      label: labels[strength - 1] || labels[0],
      textColor: textColors[strength - 1] || textColors[0]
    }
  }

  const passwordStrength = checkPasswordStrength(passwordForm.newPassword)

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-blue-50/30 p-4 md:p-8">
      <div className="max-w-4xl mx-auto">
        {/* Glassmorphism Header */}
        <div className="mb-8 backdrop-blur-xl bg-white/70 rounded-2xl shadow-soft-xl border border-white/80 p-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between">
            <div className="flex items-center space-x-4 mb-6 md:mb-0">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl blur opacity-30"></div>
                <div className="relative w-14 h-14 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
                  <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </div>
              </div>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">
                  Security Center
                </h1>
                <p className="text-gray-600 mt-1 text-sm">Protect your account with advanced security settings</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-3">
              <div className="text-right">
                <div className="text-xs font-medium text-gray-500">Last Updated</div>
                <div className="text-sm text-gray-700">Just now</div>
              </div>
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
            </div>
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column - Security Status */}
          <div className="lg:col-span-1 space-y-6">
            {/* Security Status Card */}
            <div className="backdrop-blur-xl bg-white/80 rounded-2xl shadow-soft-xl border border-white/60 p-5">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-base font-semibold text-gray-900">Security Status</h3>
                <div className="px-2.5 py-1 bg-green-50 text-green-700 rounded-full text-xs font-medium">
                  Protected
                </div>
              </div>
              
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 bg-gradient-to-r from-blue-50/50 to-blue-100/30 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div className="w-9 h-9 bg-blue-100 rounded-lg flex items-center justify-center">
                      <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                      </svg>
                    </div>
                    <div>
                      <div className="font-medium text-gray-900 text-sm">Password</div>
                      <div className="text-xs text-gray-500">3 days ago</div>
                    </div>
                  </div>
                  <div className="w-7 h-7 bg-green-100 rounded-full flex items-center justify-center">
                    <svg className="w-3.5 h-3.5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                </div>

                <div className="flex items-center justify-between p-3 bg-gradient-to-r from-gray-50/50 to-gray-100/30 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div className="w-9 h-9 bg-gray-100 rounded-lg flex items-center justify-center">
                      <svg className="w-4 h-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                      </svg>
                    </div>
                    <div>
                      <div className="font-medium text-gray-900 text-sm">2FA</div>
                      <div className="text-xs text-gray-500">Not enabled</div>
                    </div>
                  </div>
                  <button className="px-3 py-1.5 bg-gradient-to-r from-gray-800 to-gray-900 text-white text-xs font-medium rounded-lg hover:shadow transition-all">
                    Enable
                  </button>
                </div>

                <div className="flex items-center justify-between p-3 bg-gradient-to-r from-amber-50/50 to-amber-100/30 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div className="w-9 h-9 bg-amber-100 rounded-lg flex items-center justify-center">
                      <svg className="w-4 h-4 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                    <div>
                      <div className="font-medium text-gray-900 text-sm">Active Sessions</div>
                      <div className="text-xs text-gray-500">3 devices</div>
                    </div>
                  </div>
                  <button className="px-3 py-1.5 bg-gradient-to-r from-amber-500 to-amber-600 text-white text-xs font-medium rounded-lg hover:shadow transition-all">
                    Manage
                  </button>
                </div>
              </div>
            </div>

            {/* Security Tips */}
            <div className="backdrop-blur-xl bg-gradient-to-br from-blue-50/50 to-indigo-50/30 rounded-2xl shadow-soft-xl border border-white/60 p-5">
              <h4 className="text-base font-semibold text-gray-900 mb-3 flex items-center">
                <svg className="w-4 h-4 mr-2 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                Security Tips
              </h4>
              <ul className="space-y-2">
                {[
                  'Use a unique password for each service',
                  'Enable two-factor authentication',
                  'Update passwords every 90 days',
                  'Use a password manager',
                  'Avoid public Wi-Fi for sensitive tasks'
                ].map((tip, index) => (
                  <li key={index} className="flex items-start group hover:translate-x-1 transition-transform">
                    <div className="w-1.5 h-1.5 bg-gradient-to-r from-blue-400 to-blue-500 rounded-full mt-1.5 mr-2.5 flex-shrink-0"></div>
                    <span className="text-xs text-gray-600 group-hover:text-gray-900 transition-colors">{tip}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right Column - Password Change Form */}
          <div className="lg:col-span-2">
            <div className="backdrop-blur-xl bg-white/80 rounded-2xl shadow-soft-xl border border-white/60 overflow-hidden">
              {/* Form Header */}
              <div className="border-b border-gray-200/50 bg-gradient-to-r from-white to-gray-50/50 p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">
                      Update Password
                    </h2>
                    <p className="text-gray-600 mt-1 text-sm">Enter your current password and set a new one</p>
                  </div>
                  <div className="hidden md:block">
                    <div className="relative">
                      <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg blur opacity-20"></div>
                      <div className="relative px-3 py-1.5 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg text-sm font-medium">
                        Secure Form
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Password Form */}
              <form onSubmit={handlePasswordUpdate} className="p-6 space-y-6">
                <div className="space-y-4">
                  {/* Current Password */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-900 mb-2 flex items-center">
                      <svg className="w-3.5 h-3.5 mr-2 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z" />
                      </svg>
                      Current Password
                    </label>
                    <div className="relative group">
                      <input
                        type={showPassword.current ? "text" : "password"}
                        name="currentPassword"
                        value={passwordForm.currentPassword}
                        onChange={handlePasswordChange}
                        className="w-full px-4 py-3 bg-gradient-to-r from-gray-50/50 to-gray-100/30 border border-gray-300/50 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-400 transition-all group-hover:border-gray-400 backdrop-blur-sm text-sm"
                        placeholder="••••••••"
                        required
                      />
                      <button
                        type="button"
                        onClick={() => togglePasswordVisibility('current')}
                        className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          {showPassword.current ? (
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.878 9.878L6.59 6.59m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
                          ) : (
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                          )}
                        </svg>
                      </button>
                    </div>
                  </div>

                  {/* New Password with Strength Meter */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-900 mb-2 flex items-center">
                      <svg className="w-3.5 h-3.5 mr-2 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                      </svg>
                      New Password
                    </label>
                    <div className="relative group">
                      <input
                        type={showPassword.new ? "text" : "password"}
                        name="newPassword"
                        value={passwordForm.newPassword}
                        onChange={handlePasswordChange}
                        className="w-full px-4 py-3 bg-gradient-to-r from-gray-50/50 to-gray-100/30 border border-gray-300/50 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-400 transition-all group-hover:border-gray-400 backdrop-blur-sm text-sm"
                        placeholder="Create a strong password"
                        required
                        minLength="8"
                      />
                      <button
                        type="button"
                        onClick={() => togglePasswordVisibility('new')}
                        className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          {showPassword.new ? (
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.878 9.878L6.59 6.59m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
                          ) : (
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                          )}
                        </svg>
                      </button>
                    </div>
                    
                    {/* Password Strength Meter */}
                    {passwordForm.newPassword && (
                      <div className="mt-4 space-y-3">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-medium text-gray-700">Password Strength</span>
                          <span className={`text-xs font-semibold ${passwordStrength.textColor}`}>
                            {passwordStrength.label}
                          </span>
                        </div>
                        <div className="h-1.5 bg-gradient-to-r from-gray-200 to-gray-300 rounded-full overflow-hidden">
                          <div 
                            className={`h-full bg-gradient-to-r ${passwordStrength.color} transition-all duration-500`}
                            style={{ width: `${(passwordStrength.strength / 5) * 100}%` }}
                          ></div>
                        </div>
                        
                        {/* Password Requirements */}
                        <div className="grid grid-cols-2 gap-2 mt-3">
                          {[
                            { label: '8+ characters', check: passwordForm.newPassword.length >= 8 },
                            { label: 'Uppercase letter', check: /[A-Z]/.test(passwordForm.newPassword) },
                            { label: 'Lowercase letter', check: /[a-z]/.test(passwordForm.newPassword) },
                            { label: 'Number', check: /\d/.test(passwordForm.newPassword) },
                            { label: 'Special character', check: /[!@#$%^&*(),.?":{}|<>]/.test(passwordForm.newPassword) },
                            { label: 'No common words', check: !/(password|123456|qwerty)/i.test(passwordForm.newPassword) }
                          ].map((req, index) => (
                            <div key={index} className={`flex items-center ${req.check ? 'text-green-600' : 'text-gray-400'}`}>
                              <div className={`w-5 h-5 rounded ${req.check ? 'bg-green-100' : 'bg-gray-100'} flex items-center justify-center mr-1.5`}>
                                <svg className="w-2.5 h-2.5" fill="currentColor" viewBox="0 0 20 20">
                                  <path fillRule="evenodd" d={
                                    req.check 
                                      ? "M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                                      : "M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
                                  } clipRule="evenodd" />
                                </svg>
                              </div>
                              <span className="text-xs">{req.label}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Confirm Password */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-900 mb-2 flex items-center">
                      <svg className="w-3.5 h-3.5 mr-2 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      Confirm New Password
                    </label>
                    <div className="relative group">
                      <input
                        type={showPassword.confirm ? "text" : "password"}
                        name="confirmPassword"
                        value={passwordForm.confirmPassword}
                        onChange={handlePasswordChange}
                        className="w-full px-4 py-3 bg-gradient-to-r from-gray-50/50 to-gray-100/30 border border-gray-300/50 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-400 transition-all group-hover:border-gray-400 backdrop-blur-sm text-sm"
                        placeholder="Re-enter your new password"
                        required
                      />
                      <button
                        type="button"
                        onClick={() => togglePasswordVisibility('confirm')}
                        className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          {showPassword.confirm ? (
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.878 9.878L6.59 6.59m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
                          ) : (
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                          )}
                        </svg>
                      </button>
                    </div>
                    
                    {/* Password Match Indicator */}
                    {passwordForm.newPassword && passwordForm.confirmPassword && (
                      <div className={`mt-3 p-3 rounded-lg flex items-center ${
                        passwordForm.newPassword === passwordForm.confirmPassword 
                          ? 'bg-gradient-to-r from-green-50/50 to-green-100/30 border border-green-200' 
                          : 'bg-gradient-to-r from-red-50/50 to-red-100/30 border border-red-200'
                      }`}>
                        <div className={`w-6 h-6 rounded flex items-center justify-center mr-2 ${
                          passwordForm.newPassword === passwordForm.confirmPassword ? 'bg-green-100' : 'bg-red-100'
                        }`}>
                          <svg className={`w-3.5 h-3.5 ${passwordForm.newPassword === passwordForm.confirmPassword ? 'text-green-600' : 'text-red-600'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            {passwordForm.newPassword === passwordForm.confirmPassword ? (
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                            ) : (
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            )}
                          </svg>
                        </div>
                        <div>
                          <div className={`font-medium text-sm ${
                            passwordForm.newPassword === passwordForm.confirmPassword ? 'text-green-700' : 'text-red-700'
                          }`}>
                            {passwordForm.newPassword === passwordForm.confirmPassword 
                              ? 'Passwords match!' 
                              : 'Passwords do not match'}
                          </div>
                          <div className={`text-xs ${
                            passwordForm.newPassword === passwordForm.confirmPassword ? 'text-green-600' : 'text-red-600'
                          }`}>
                            {passwordForm.newPassword === passwordForm.confirmPassword 
                              ? 'You can proceed to update' 
                              : 'Ensure both passwords are identical'}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Action Buttons - Smaller Size */}
                <div className="flex flex-col sm:flex-row justify-end space-y-3 sm:space-y-0 sm:space-x-3 pt-6 border-t border-gray-200/50">
                  <button
                    type="button"
                    onClick={() => {
                      setPasswordForm({
                        currentPassword: '',
                        newPassword: '',
                        confirmPassword: ''
                      })
                    }}
                    className="px-5 py-2.5 bg-gradient-to-r from-gray-100 to-gray-200 text-gray-700 font-medium rounded-lg hover:from-gray-200 hover:to-gray-300 transition-all hover:shadow border border-gray-300/50 text-sm"
                  >
                    <div className="flex items-center justify-center">
                      <svg className="w-3.5 h-3.5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                      Clear All
                    </div>
                  </button>
                  <button
                    type="submit"
                    disabled={updatingPassword || passwordForm.newPassword !== passwordForm.confirmPassword || passwordStrength.strength < 3}
                    className="px-5 py-2.5 bg-gradient-to-r from-blue-500 to-purple-600 text-white font-medium rounded-lg hover:from-blue-600 hover:to-purple-700 transition-all hover:shadow disabled:opacity-50 disabled:cursor-not-allowed group relative overflow-hidden text-sm"
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-700 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                    <div className="relative flex items-center justify-center">
                      {updatingPassword ? (
                        <>
                          <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                          Updating...
                        </>
                      ) : (
                        <>
                          <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                          Update Password
                        </>
                      )}
                    </div>
                  </button>
                </div>
              </form>
            </div>

            {/* Security Alert */}
            <div className="mt-6 backdrop-blur-xl bg-gradient-to-r from-amber-50/50 to-orange-50/30 rounded-xl shadow-soft-xl border border-amber-200/50 p-4">
              <div className="flex items-start space-x-3">
                <div className="flex-shrink-0">
                  <div className="w-10 h-10 bg-gradient-to-r from-amber-400 to-orange-500 rounded-lg flex items-center justify-center">
                    <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.998-.833-2.732 0L4.34 16.5c-.77.833.192 2.5 1.732 2.5z" />
                    </svg>
                  </div>
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-amber-900 mb-1">Security Notice</h4>
                  <p className="text-xs text-amber-800">
                    Password changes require current password verification. Use a password manager for better security.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default SecuritySettings