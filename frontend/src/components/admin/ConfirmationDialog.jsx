import React, { useEffect, useRef, useState } from 'react'
import { icons } from './adminIcons'

const ConfirmationDialog = ({ 
  isOpen, 
  onClose, 
  onConfirm, 
  title, 
  message, 
  confirmText = "Confirm", 
  cancelText = "Cancel",
  confirmColor = "from-red-500 to-pink-500",
  icon = "warning",
  loading = false,
  isDestructive = true,
  type = "warning" // warning, info, success, error
}) => {
  const dialogRef = useRef(null)
  const [isVisible, setIsVisible] = useState(false)
  const [isAnimating, setIsAnimating] = useState(false)

  useEffect(() => {
    if (isOpen) {
      setIsVisible(true)
      setIsAnimating(true)
      
      const handleEscape = (e) => {
        if (e.key === 'Escape' && !loading) onClose()
      }

      document.addEventListener('keydown', handleEscape)
      
      // Focus the dialog for accessibility
      setTimeout(() => {
        dialogRef.current?.focus()
      }, 100)
      
      return () => document.removeEventListener('keydown', handleEscape)
    } else {
      setIsAnimating(false)
      const timer = setTimeout(() => setIsVisible(false), 300)
      return () => clearTimeout(timer)
    }
  }, [isOpen, onClose, loading])

  // Set icon based on type
  const getIcon = () => {
    const iconProps = { className: "w-6 h-6", fill: "none", stroke: "currentColor", strokeWidth: "1.5" }
    
    switch(type) {
      case 'warning':
        return (
          <svg {...iconProps} viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" />
          </svg>
        )
      case 'info':
        return (
          <svg {...iconProps} viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M11.25 11.25l.041-.02a.75.75 0 011.063.852l-.708 2.836a.75.75 0 001.063.853l.041-.021M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-9-3.75h.008v.008H12V8.25z" />
          </svg>
        )
      case 'success':
        return (
          <svg {...iconProps} viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        )
      case 'error':
        return (
          <svg {...iconProps} viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636" />
          </svg>
        )
      default:
        return getIcon('warning')
    }
  }

  // Set colors based on type
  const getColorClasses = () => {
    switch(type) {
      case 'warning':
        return {
          iconBg: 'bg-amber-50',
          iconColor: 'text-amber-500',
          iconBorder: 'border-amber-200',
          highlight: 'from-amber-500 to-amber-600',
          light: 'bg-amber-50',
          border: 'border-amber-100'
        }
      case 'info':
        return {
          iconBg: 'bg-blue-50',
          iconColor: 'text-blue-500',
          iconBorder: 'border-blue-200',
          highlight: 'from-blue-500 to-blue-600',
          light: 'bg-blue-50',
          border: 'border-blue-100'
        }
      case 'success':
        return {
          iconBg: 'bg-emerald-50',
          iconColor: 'text-emerald-500',
          iconBorder: 'border-emerald-200',
          highlight: 'from-emerald-500 to-emerald-600',
          light: 'bg-emerald-50',
          border: 'border-emerald-100'
        }
      case 'error':
        return {
          iconBg: 'bg-red-50',
          iconColor: 'text-red-500',
          iconBorder: 'border-red-200',
          highlight: 'from-red-500 to-red-600',
          light: 'bg-red-50',
          border: 'border-red-100'
        }
      default:
        return getColorClasses('warning')
    }
  }

  // Set confirm button gradient
  const getConfirmButtonGradient = () => {
    if (loading) return 'from-gray-500 to-gray-600'
    return confirmColor || getColorClasses().highlight
  }

  if (!isVisible) return null

  const colors = getColorClasses()

  return (
    <div 
      className={`fixed inset-0 z-[100] overflow-y-auto transition-all duration-300 ${
        isOpen ? 'opacity-100' : 'opacity-0'
      }`}
      role="dialog"
      aria-modal="true"
      aria-labelledby="confirmation-dialog-title"
      aria-describedby="confirmation-dialog-description"
      onClick={onClose}
    >
      {/* Backdrop with animation */}
      <div 
        className={`fixed inset-0 bg-black/60 backdrop-blur-sm transition-all duration-300 ${
          isOpen ? 'opacity-100' : 'opacity-0'
        }`}
      />
      
      {/* Centered Dialog with animation */}
      <div className="flex min-h-screen items-center justify-center p-4 sm:p-6">
        <div 
          ref={dialogRef}
          tabIndex="-1"
          className={`relative bg-white rounded-2xl shadow-2xl max-w-md w-full transform transition-all duration-300 ${
            isOpen 
              ? 'translate-y-0 opacity-100 scale-100' 
              : 'translate-y-4 opacity-0 scale-95'
          }`}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Dialog Content */}
          <div className="p-8">
            {/* Icon */}
            <div className="flex justify-center mb-6">
              <div className={`relative p-4 rounded-xl ${colors.iconBg} border ${colors.iconBorder} group`}>
                <div className={`${colors.iconColor} transition-transform duration-300 group-hover:scale-110`}>
                  {getIcon()}
                </div>
                {/* Decorative ring */}
                <div className={`absolute inset-0 rounded-xl border-2 ${colors.iconBorder} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />
              </div>
            </div>
            
            {/* Title */}
            <h3 
              id="confirmation-dialog-title"
              className="text-2xl font-semibold text-gray-900 text-center mb-3 tracking-tight"
            >
              {title}
            </h3>
            
            {/* Message */}
            <p 
              id="confirmation-dialog-description"
              className="text-gray-600 text-center mb-8 leading-relaxed text-sm"
            >
              {message}
            </p>
            
            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-3">
              <button
                onClick={onClose}
                disabled={loading}
                className={`flex-1 py-3 px-4 border border-gray-300 text-gray-700 rounded-xl font-medium transition-all duration-200 
                  hover:bg-gray-50 hover:shadow-sm hover:border-gray-400 
                  disabled:opacity-50 disabled:cursor-not-allowed 
                  active:scale-95 group`}
              >
                <span className="flex items-center justify-center space-x-2">
                  <svg className="w-4 h-4 group-hover:translate-x-0.5 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                  <span>{cancelText}</span>
                </span>
              </button>
              <button
                onClick={onConfirm}
                disabled={loading}
                className={`flex-1 py-3 px-4 bg-gradient-to-r ${getConfirmButtonGradient()} text-white rounded-xl font-medium transition-all duration-200 
                  hover:shadow-md active:scale-95 
                  disabled:opacity-50 disabled:cursor-not-allowed 
                  group relative overflow-hidden`}
              >
                <div className="absolute inset-0 bg-white/0 group-hover:bg-white/10 transition-all duration-200" />
                <span className="relative flex items-center justify-center space-x-2">
                  {loading ? (
                    <>
                      <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      <span>Processing...</span>
                    </>
                  ) : (
                    <>
                      {isDestructive ? (
                        <svg className="w-4 h-4 group-hover:scale-110 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0" />
                        </svg>
                      ) : (
                        <svg className="w-4 h-4 group-hover:scale-110 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                      )}
                      <span>{confirmText}</span>
                    </>
                  )}
                </span>
              </button>
            </div>

            {/* Warning Text for Destructive Actions */}
            {isDestructive && !loading && (
              <div className="mt-6 pt-6 border-t border-gray-100">
                <div className="flex items-center justify-center space-x-2">
                  <div className="w-2 h-2 bg-amber-400 rounded-full animate-pulse"></div>
                  <p className="text-xs text-gray-500 font-medium">
                    This action cannot be undone
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Close Button */}
          <button
            onClick={onClose}
            disabled={loading}
            className="absolute top-4 right-4 p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-xl transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed group"
            aria-label="Close dialog"
          >
            <svg className="w-5 h-5 group-hover:rotate-90 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          {/* Decorative Elements */}
          <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${colors.highlight} rounded-t-2xl`} />
          
          {/* Background pattern */}
          <div className="absolute inset-0 pointer-events-none overflow-hidden rounded-2xl">
            <div className={`absolute -top-20 -right-20 w-40 h-40 rounded-full ${colors.light} opacity-10`} />
            <div className={`absolute -bottom-20 -left-20 w-40 h-40 rounded-full ${colors.light} opacity-10`} />
          </div>
        </div>
      </div>
    </div>
  )
}

export default ConfirmationDialog