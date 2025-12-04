import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, 
  Shield, 
  Mail, 
  Lock, 
  Eye, 
  EyeOff, 
  CheckCircle,
  AlertCircle,
  RefreshCw,
  Clock,
  Key,
  UserCheck,
  Sparkles,
  Smartphone
} from 'lucide-react';

const ForgotPassword = () => {
  const [email, setEmail] = useState('');
  const [verificationCode, setVerificationCode] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [step, setStep] = useState(1); // 1: Email, 2: Verification, 3: New Password
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [codeResent, setCodeResent] = useState(false);
  const [resendTimer, setResendTimer] = useState(0);
  const [selectedMethod, setSelectedMethod] = useState('email'); // email or sms
  const [phoneNumber, setPhoneNumber] = useState('');
  const navigate = useNavigate();

  // Password strength indicators
  const [passwordStrength, setPasswordStrength] = useState({
    length: false,
    uppercase: false,
    lowercase: false,
    number: false,
    special: false,
  });

  useEffect(() => {
    if (step === 2 && resendTimer > 0) {
      const timer = setTimeout(() => setResendTimer(prev => prev - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [resendTimer, step]);

  const handleEmailSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage({ type: '', text: '' });

    try {
      if (!email || !/\S+@\S+\.\S+/.test(email)) {
        throw new Error('Please enter a valid email address');
      }

      await new Promise(resolve => setTimeout(resolve, 1200));
      
      setMessage({ 
        type: 'success', 
        text: `Verification code sent to ${email}. Please check your inbox.` 
      });
      
      setStep(2);
      setResendTimer(60);
      
    } catch (error) {
      setMessage({ 
        type: 'error', 
        text: error.message || 'Failed to send verification code.' 
      });
    } finally {
      setLoading(false);
    }
  };

  const handleVerificationSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage({ type: '', text: '' });

    try {
      if (!verificationCode || verificationCode.length !== 6) {
        throw new Error('Please enter a valid 6-digit code');
      }

      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setMessage({ 
        type: 'success', 
        text: 'Identity verified successfully.' 
      });
      
      setTimeout(() => setStep(3), 800);
      
    } catch (error) {
      setMessage({ 
        type: 'error', 
        text: error.message || 'Invalid verification code.' 
      });
    } finally {
      setLoading(false);
    }
  };

  const handlePasswordSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage({ type: '', text: '' });

    try {
      if (newPassword !== confirmPassword) {
        throw new Error('Passwords do not match');
      }

      if (calculatePasswordStrength(newPassword) < 4) {
        throw new Error('Please meet all password requirements');
      }

      await new Promise(resolve => setTimeout(resolve, 1500));
      
      setMessage({ 
        type: 'success', 
        text: 'Password updated successfully. Redirecting to login...' 
      });
      
      setTimeout(() => navigate('/login'), 2000);
      
    } catch (error) {
      setMessage({ 
        type: 'error', 
        text: error.message 
      });
    } finally {
      setLoading(false);
    }
  };

  const handlePasswordChange = (password) => {
    setNewPassword(password);
    
    setPasswordStrength({
      length: password.length >= 8,
      uppercase: /[A-Z]/.test(password),
      lowercase: /[a-z]/.test(password),
      number: /[0-9]/.test(password),
      special: /[!@#$%^&*(),.?":{}|<>]/.test(password),
    });
  };

  const calculatePasswordStrength = (password) => {
    return Object.values(passwordStrength).filter(Boolean).length;
  };

  const handleResendCode = async () => {
    if (resendTimer > 0) return;
    
    setLoading(true);
    setMessage({ type: '', text: '' });

    try {
      await new Promise(resolve => setTimeout(resolve, 800));
      
      setMessage({ 
        type: 'success', 
        text: 'New verification code sent.' 
      });
      
      setCodeResent(true);
      setResendTimer(60);
      
      setTimeout(() => setCodeResent(false), 3000);
      
    } catch (error) {
      setMessage({ 
        type: 'error', 
        text: 'Failed to resend code.' 
      });
    } finally {
      setLoading(false);
    }
  };

  const handleBack = () => {
    if (step > 1) {
      setStep(step - 1);
      setMessage({ type: '', text: '' });
    } else {
      navigate('/login');
    }
  };

  const formatTimer = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="min-h-screen bg-white flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Back Button */}
        <button
          onClick={handleBack}
          className="group flex items-center text-sm text-slate-600 hover:text-slate-900 mb-8 transition-colors"
        >
          <ArrowLeft className="w-4 h-4 mr-2 group-hover:-translate-x-0.5 transition-transform" />
          Back
        </button>

        {/* Logo/Header */}
        <div className="mb-10">
          <div className="flex items-center justify-center w-12 h-12 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl shadow-lg mb-4 mx-auto">
            <Shield className="w-6 h-6 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-center text-slate-900 mb-2">
            Reset Password
          </h1>
          <p className="text-slate-500 text-center text-sm">
            Follow these steps to secure your account
          </p>
        </div>

        {/* Progress Steps */}
        <div className="mb-10">
          <div className="flex items-center justify-between mb-4">
            {['Enter Email', 'Verify Code', 'New Password'].map((label, index) => (
              <div key={label} className="flex flex-col items-center flex-1">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium transition-all duration-300 ${
                  step > index + 1 
                    ? 'bg-green-100 text-green-600 border-2 border-green-200' 
                    : step === index + 1
                    ? 'bg-blue-500 text-white shadow-lg shadow-blue-500/30'
                    : 'bg-slate-100 text-slate-400 border-2 border-slate-200'
                }`}>
                  {step > index + 1 ? (
                    <CheckCircle className="w-4 h-4" />
                  ) : (
                    index + 1
                  )}
                </div>
                <span className={`mt-2 text-xs font-medium transition-colors ${
                  step >= index + 1 ? 'text-slate-900' : 'text-slate-400'
                }`}>
                  {label}
                </span>
              </div>
            ))}
          </div>
          <div className="relative h-1 bg-slate-100 rounded-full overflow-hidden">
            <div 
              className="absolute top-0 left-0 h-full bg-gradient-to-r from-blue-500 to-indigo-500 transition-all duration-500"
              style={{ width: step === 1 ? '33%' : step === 2 ? '66%' : '100%' }}
            />
          </div>
        </div>

        {/* Main Card */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-lg p-8">
          {/* Success/Error Messages */}
          {message.text && (
            <div className={`mb-6 p-4 rounded-xl border flex items-start space-x-3 animate-in slide-in-from-top-5 duration-300 ${
              message.type === 'success' 
                ? 'bg-green-50 border-green-200 text-green-700' 
                : 'bg-red-50 border-red-200 text-red-700'
            }`}>
              {message.type === 'success' ? (
                <CheckCircle className="w-5 h-5 mt-0.5 flex-shrink-0" />
              ) : (
                <AlertCircle className="w-5 h-5 mt-0.5 flex-shrink-0" />
              )}
              <p className="text-sm font-medium">{message.text}</p>
            </div>
          )}

          {/* Step 1: Enter Email */}
          {step === 1 && (
            <form onSubmit={handleEmailSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-semibold text-slate-900 mb-2">
                  Recovery Method
                </label>
                <div className="grid grid-cols-2 gap-3 mb-6">
                  <button
                    type="button"
                    onClick={() => setSelectedMethod('email')}
                    className={`p-4 rounded-xl border flex flex-col items-center justify-center transition-all ${
                      selectedMethod === 'email'
                        ? 'border-blue-500 bg-blue-50 ring-2 ring-blue-500/20'
                        : 'border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <Mail className={`w-5 h-5 mb-2 ${
                      selectedMethod === 'email' ? 'text-blue-500' : 'text-slate-400'
                    }`} />
                    <span className={`text-sm font-medium ${
                      selectedMethod === 'email' ? 'text-blue-600' : 'text-slate-600'
                    }`}>Email</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedMethod('sms')}
                    className={`p-4 rounded-xl border flex flex-col items-center justify-center transition-all ${
                      selectedMethod === 'sms'
                        ? 'border-blue-500 bg-blue-50 ring-2 ring-blue-500/20'
                        : 'border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <Smartphone className={`w-5 h-5 mb-2 ${
                      selectedMethod === 'sms' ? 'text-blue-500' : 'text-slate-400'
                    }`} />
                    <span className={`text-sm font-medium ${
                      selectedMethod === 'sms' ? 'text-blue-600' : 'text-slate-600'
                    }`}>SMS</span>
                  </button>
                </div>

                <label htmlFor="email" className="block text-sm font-semibold text-slate-900 mb-2">
                  {selectedMethod === 'email' ? 'Email Address' : 'Phone Number'}
                </label>
                <div className="relative">
                  {selectedMethod === 'email' ? (
                    <>
                      <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400" />
                      <input
                        id="email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200"
                        placeholder="you@example.com"
                        autoComplete="email"
                      />
                    </>
                  ) : (
                    <>
                      <Smartphone className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400" />
                      <input
                        type="tel"
                        value={phoneNumber}
                        onChange={(e) => setPhoneNumber(e.target.value)}
                        className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200"
                        placeholder="+1 (234) 567-8900"
                        autoComplete="tel"
                      />
                    </>
                  )}
                </div>
                <p className="mt-2 text-sm text-slate-500">
                  We'll send a verification code to this {selectedMethod === 'email' ? 'email' : 'phone number'}
                </p>
              </div>

              <button
                type="submit"
                disabled={loading || (selectedMethod === 'email' ? !email : !phoneNumber)}
                className="w-full py-3.5 bg-gradient-to-r from-blue-500 to-indigo-500 text-white font-semibold rounded-xl hover:from-blue-600 hover:to-indigo-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 flex items-center justify-center group shadow-lg shadow-blue-500/25"
              >
                {loading ? (
                  <>
                    <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
                    Sending Code...
                  </>
                ) : (
                  <>
                    Continue
                    <ArrowLeft className="w-4 h-4 ml-2 transform rotate-180 group-hover:translate-x-0.5 transition-transform" />
                  </>
                )}
              </button>

              <div className="text-center pt-4 border-t border-slate-100">
                <p className="text-sm text-slate-500">
                  Remember your password?{' '}
                  <Link to="/login" className="font-semibold text-blue-500 hover:text-blue-600 transition-colors">
                    Sign in
                  </Link>
                </p>
              </div>
            </form>
          )}

          {/* Step 2: Verification */}
          {step === 2 && (
            <form onSubmit={handleVerificationSubmit} className="space-y-6">
              <div className="text-center mb-2">
                <div className="w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Key className="w-8 h-8 text-blue-500" />
                </div>
                <h3 className="text-lg font-semibold text-slate-900 mb-1">Check your {selectedMethod}</h3>
                <p className="text-slate-500 text-sm">
                  Enter the 6-digit code sent to{' '}
                  <span className="font-medium text-slate-900">
                    {selectedMethod === 'email' ? email : phoneNumber}
                  </span>
                </p>
              </div>

              <div>
                <label htmlFor="verificationCode" className="block text-sm font-semibold text-slate-900 mb-2">
                  Verification Code
                </label>
                <div className="relative">
                  <input
                    id="verificationCode"
                    type="text"
                    inputMode="numeric"
                    pattern="[0-9]*"
                    maxLength="6"
                    value={verificationCode}
                    onChange={(e) => {
                      const value = e.target.value.replace(/\D/g, '');
                      setVerificationCode(value.slice(0, 6));
                    }}
                    className="w-full px-4 py-4 text-center text-2xl font-mono tracking-widest bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200"
                    placeholder="000000"
                    autoComplete="one-time-code"
                  />
                  {codeResent && (
                    <div className="absolute -bottom-6 left-0 right-0 flex items-center justify-center text-green-600 text-sm animate-in slide-in-from-top-2">
                      <CheckCircle className="w-4 h-4 mr-1" />
                      New code sent
                    </div>
                  )}
                </div>
                
                <div className="flex items-center justify-between mt-8">
                  <button
                    type="button"
                    onClick={handleResendCode}
                    disabled={resendTimer > 0}
                    className="text-sm font-medium text-blue-500 hover:text-blue-600 disabled:text-slate-400 disabled:cursor-not-allowed transition-colors flex items-center"
                  >
                    <RefreshCw className="w-4 h-4 mr-1" />
                    {resendTimer > 0 ? `Resend in ${formatTimer(resendTimer)}` : 'Resend Code'}
                  </button>
                  
                  <button
                    type="button"
                    onClick={() => {
                      setStep(1);
                      setMessage({ type: '', text: '' });
                    }}
                    className="text-sm font-medium text-slate-500 hover:text-slate-700 transition-colors"
                  >
                    Use different method
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={loading || verificationCode.length !== 6}
                className="w-full py-3.5 bg-gradient-to-r from-blue-500 to-indigo-500 text-white font-semibold rounded-xl hover:from-blue-600 hover:to-indigo-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 shadow-lg shadow-blue-500/25"
              >
                {loading ? (
                  <span className="flex items-center justify-center">
                    <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
                    Verifying...
                  </span>
                ) : (
                  'Verify and Continue'
                )}
              </button>
            </form>
          )}

          {/* Step 3: New Password */}
          {step === 3 && (
            <form onSubmit={handlePasswordSubmit} className="space-y-6">
              <div className="text-center mb-2">
                <div className="w-16 h-16 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-4">
                  <UserCheck className="w-8 h-8 text-green-500" />
                </div>
                <h3 className="text-lg font-semibold text-slate-900 mb-1">Create New Password</h3>
                <p className="text-slate-500 text-sm">
                  Your identity has been verified. Create a strong new password.
                </p>
              </div>

              <div>
                <label htmlFor="newPassword" className="block text-sm font-semibold text-slate-900 mb-2">
                  New Password
                </label>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400" />
                  <input
                    id="newPassword"
                    type={showPassword ? "text" : "password"}
                    value={newPassword}
                    onChange={(e) => handlePasswordChange(e.target.value)}
                    className="w-full pl-12 pr-12 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200"
                    placeholder="Enter new password"
                    autoComplete="new-password"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 transform -translate-y-1/2 text-slate-400 hover:text-slate-600"
                  >
                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>

                {/* Password Strength Meter */}
                {newPassword && (
                  <div className="mt-4 space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-medium text-slate-700">Password strength</span>
                      <span className={`text-sm font-medium ${
                        calculatePasswordStrength(newPassword) === 0 ? 'text-slate-500' :
                        calculatePasswordStrength(newPassword) <= 2 ? 'text-red-500' :
                        calculatePasswordStrength(newPassword) <= 3 ? 'text-amber-500' :
                        calculatePasswordStrength(newPassword) <= 4 ? 'text-blue-500' : 'text-green-500'
                      }`}>
                        {calculatePasswordStrength(newPassword) === 0 ? 'None' :
                         calculatePasswordStrength(newPassword) <= 2 ? 'Weak' :
                         calculatePasswordStrength(newPassword) <= 3 ? 'Fair' :
                         calculatePasswordStrength(newPassword) <= 4 ? 'Good' : 'Strong'}
                      </span>
                    </div>
                    <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
                      <div 
                        className={`h-full transition-all duration-500 ${
                          calculatePasswordStrength(newPassword) <= 2 ? 'bg-red-500' :
                          calculatePasswordStrength(newPassword) <= 3 ? 'bg-amber-500' :
                          calculatePasswordStrength(newPassword) <= 4 ? 'bg-blue-500' : 'bg-green-500'
                        }`}
                        style={{ width: `${(calculatePasswordStrength(newPassword) / 5) * 100}%` }}
                      />
                    </div>
                  </div>
                )}

                {/* Password Requirements */}
                <div className="mt-4 space-y-2">
                  <p className="text-sm font-medium text-slate-700">Requirements:</p>
                  <div className="space-y-1.5">
                    {Object.entries(passwordStrength).map(([key, met]) => {
                      const labels = {
                        length: 'At least 8 characters',
                        uppercase: 'One uppercase letter',
                        lowercase: 'One lowercase letter',
                        number: 'One number',
                        special: 'One special character',
                      };
                      
                      return (
                        <div key={key} className="flex items-center">
                          <div className={`w-5 h-5 rounded-md flex items-center justify-center mr-3 ${
                            met ? 'bg-green-100' : 'bg-slate-100'
                          }`}>
                            {met ? (
                              <CheckCircle className="w-3.5 h-3.5 text-green-600" />
                            ) : (
                              <div className="w-2 h-2 bg-slate-300 rounded-full" />
                            )}
                          </div>
                          <span className={`text-sm ${met ? 'text-green-600' : 'text-slate-500'}`}>
                            {labels[key]}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              <div>
                <label htmlFor="confirmPassword" className="block text-sm font-semibold text-slate-900 mb-2">
                  Confirm New Password
                </label>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400" />
                  <input
                    id="confirmPassword"
                    type={showConfirmPassword ? "text" : "password"}
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className="w-full pl-12 pr-12 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200"
                    placeholder="Confirm new password"
                    autoComplete="new-password"
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-4 top-1/2 transform -translate-y-1/2 text-slate-400 hover:text-slate-600"
                  >
                    {showConfirmPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
                
                {confirmPassword && (
                  <div className="mt-2 flex items-center">
                    {newPassword === confirmPassword ? (
                      <div className="flex items-center text-green-600 text-sm">
                        <CheckCircle className="w-4 h-4 mr-2" />
                        Passwords match
                      </div>
                    ) : (
                      <div className="flex items-center text-red-600 text-sm">
                        <AlertCircle className="w-4 h-4 mr-2" />
                        Passwords do not match
                      </div>
                    )}
                  </div>
                )}
              </div>

              <button
                type="submit"
                disabled={loading || newPassword !== confirmPassword || calculatePasswordStrength(newPassword) < 4}
                className="w-full py-3.5 bg-gradient-to-r from-green-500 to-emerald-500 text-white font-semibold rounded-xl hover:from-green-600 hover:to-emerald-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 shadow-lg shadow-green-500/25"
              >
                {loading ? (
                  <span className="flex items-center justify-center">
                    <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
                    Updating Password...
                  </span>
                ) : (
                  'Update Password'
                )}
              </button>
            </form>
          )}

          {/* Security Note */}
          <div className="mt-8 pt-6 border-t border-slate-100">
            <div className="flex items-start space-x-3">
              <Shield className="w-5 h-5 text-blue-500 mt-0.5 flex-shrink-0" />
              <div>
                <p className="text-sm font-medium text-slate-900 mb-1">Security First</p>
                <p className="text-xs text-slate-500">
                  All verification codes expire in 10 minutes. Never share your password or verification codes.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-8 text-center">
          <p className="text-sm text-slate-500">
            Need additional help?{' '}
            <Link to="/contact" className="font-semibold text-blue-500 hover:text-blue-600 transition-colors">
              Contact support
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default ForgotPassword;