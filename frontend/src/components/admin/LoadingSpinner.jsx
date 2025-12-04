import React, { useEffect, useState } from 'react'

const LoadingSpinner = ({ 
  size = 'medium',
  variant = 'primary',
  showText = false,
  text = 'Loading...',
  fullPage = false,
  withBackground = false,
  centered = true
}) => {
  const [pulse, setPulse] = useState(false)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
    
    // Start pulsing animation after mount
    const timer = setTimeout(() => setPulse(true), 100)
    return () => clearTimeout(timer)
  }, [])

  const sizes = {
    xs: {
      container: 'h-4 w-4',
      border: 'border-2',
      inner: 'inset-0.5',
      text: 'text-xs'
    },
    sm: {
      container: 'h-6 w-6',
      border: 'border-2',
      inner: 'inset-1',
      text: 'text-sm'
    },
    medium: {
      container: 'h-10 w-10',
      border: 'border-3',
      inner: 'inset-2',
      text: 'text-base'
    },
    large: {
      container: 'h-14 w-14',
      border: 'border-4',
      inner: 'inset-3',
      text: 'text-lg'
    },
    xl: {
      container: 'h-20 w-20',
      border: 'border-4',
      inner: 'inset-4',
      text: 'text-xl'
    }
  }

  const variants = {
    primary: {
      spinner: 'border-blue-500',
      gradient: 'from-blue-500 to-blue-600',
      light: 'bg-blue-100',
      text: 'text-blue-700',
      shadow: 'shadow-blue-200'
    },
    secondary: {
      spinner: 'border-gray-500',
      gradient: 'from-gray-500 to-gray-600',
      light: 'bg-gray-100',
      text: 'text-gray-700',
      shadow: 'shadow-gray-200'
    },
    success: {
      spinner: 'border-emerald-500',
      gradient: 'from-emerald-500 to-emerald-600',
      light: 'bg-emerald-100',
      text: 'text-emerald-700',
      shadow: 'shadow-emerald-200'
    },
    warning: {
      spinner: 'border-amber-500',
      gradient: 'from-amber-500 to-amber-600',
      light: 'bg-amber-100',
      text: 'text-amber-700',
      shadow: 'shadow-amber-200'
    },
    error: {
      spinner: 'border-red-500',
      gradient: 'from-red-500 to-red-600',
      light: 'bg-red-100',
      text: 'text-red-700',
      shadow: 'shadow-red-200'
    },
    light: {
      spinner: 'border-gray-300',
      gradient: 'from-gray-300 to-gray-400',
      light: 'bg-gray-50',
      text: 'text-gray-600',
      shadow: 'shadow-gray-100'
    },
    dark: {
      spinner: 'border-gray-800',
      gradient: 'from-gray-800 to-gray-900',
      light: 'bg-gray-800',
      text: 'text-gray-900',
      shadow: 'shadow-gray-800'
    }
  }

  const selectedSize = sizes[size] || sizes.medium
  const selectedVariant = variants[variant] || variants.primary

  // Full page loading overlay
  if (fullPage) {
    return (
      <div className="fixed inset-0 bg-white/95 backdrop-blur-sm z-[100] flex flex-col items-center justify-center transition-all duration-300">
        <div 
          className={`
            relative transform transition-all duration-700
            ${isVisible ? 'scale-100 opacity-100' : 'scale-90 opacity-0'}
          `}
        >
          {/* Background glow */}
          <div className={`absolute -inset-4 bg-gradient-to-r ${selectedVariant.gradient} rounded-full blur-xl opacity-10 animate-pulse`} />
          
          {/* Main spinner container */}
          <div className={`relative ${selectedSize.container} rounded-full ${selectedVariant.border} border-t-transparent border-l-transparent animate-spin`}>
            {/* Gradient overlay */}
            <div className={`absolute inset-0 rounded-full bg-gradient-to-br ${selectedVariant.gradient} opacity-20`} />
          </div>
          
          {/* Inner spinning ring */}
          <div className={`absolute ${selectedSize.inner} rounded-full ${selectedVariant.border} border-b-transparent border-r-transparent animate-spin-reverse ${selectedVariant.spinner} opacity-50`} />
          
          {/* Pulsing center dot */}
          <div className={`absolute ${selectedSize.inner} rounded-full bg-gradient-to-r ${selectedVariant.gradient} transition-all duration-500 ${pulse ? 'scale-100 opacity-100' : 'scale-0 opacity-0'}`} />
        </div>
        
        {showText && (
          <div 
            className={`
              mt-6 text-center transition-all duration-700 delay-300
              ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}
            `}
          >
            <p className={`font-semibold ${selectedSize.text} ${selectedVariant.text} animate-pulse`}>{text}</p>
            <div className="mt-3 flex justify-center space-x-1">
              {[...Array(3)].map((_, i) => (
                <div 
                  key={i}
                  className={`w-1.5 h-1.5 rounded-full bg-gradient-to-r ${selectedVariant.gradient} animate-pulse`}
                  style={{ animationDelay: `${i * 200}ms` }}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    )
  }

  // Inline loading spinner
  const Container = withBackground ? 'div' : React.Fragment
  const containerProps = withBackground ? {
    className: `bg-white rounded-2xl border border-gray-100 shadow-lg p-8 ${centered ? 'flex flex-col items-center justify-center' : ''}`
  } : {}

  return (
    <Container {...containerProps}>
      <div 
        className={`
          relative transform transition-all duration-500
          ${isVisible ? 'scale-100 opacity-100' : 'scale-95 opacity-0'}
          ${centered ? 'mx-auto' : ''}
        `}
      >
        {/* Decorative outer ring for larger sizes */}
        {['large', 'xl'].includes(size) && (
          <div className={`absolute -ins-2 rounded-full ${selectedVariant.border} ${selectedVariant.spinner} opacity-20 animate-ping`} />
        )}
        
        {/* Main spinner */}
        <div className={`relative ${selectedSize.container} rounded-full ${selectedVariant.border} border-t-transparent border-l-transparent animate-spin ${selectedVariant.spinner}`}>
          {/* Gradient shine effect */}
          <div className="absolute inset-0 rounded-full overflow-hidden">
            <div className={`absolute inset-0 bg-gradient-to-r ${selectedVariant.gradient} opacity-20 animate-shine`} />
          </div>
        </div>
        
        {/* Inner spinning ring (for medium and larger sizes) */}
        {['medium', 'large', 'xl'].includes(size) && (
          <div className={`absolute ${selectedSize.inner} rounded-full ${selectedVariant.border} border-b-transparent border-r-transparent animate-spin-reverse ${selectedVariant.spinner} opacity-40`} />
        )}
        
        {/* Pulsing center dot (for medium and larger sizes) */}
        {['medium', 'large', 'xl'].includes(size) && (
          <div 
            className={`absolute ${selectedSize.inner} rounded-full bg-gradient-to-r ${selectedVariant.gradient} transition-all duration-300 ${pulse ? 'scale-100 opacity-100' : 'scale-0 opacity-0'}`}
          />
        )}
        
        {/* Decorative dots around spinner for large sizes */}
        {size === 'xl' && (
          <>
            {[...Array(8)].map((_, i) => {
              const angle = (i * 45) * (Math.PI / 180)
              const radius = 48 // Distance from center
              const x = Math.cos(angle) * radius
              const y = Math.sin(angle) * radius
              
              return (
                <div
                  key={i}
                  className={`absolute w-2 h-2 rounded-full bg-gradient-to-r ${selectedVariant.gradient} animate-pulse`}
                  style={{
                    left: `calc(50% + ${x}px)`,
                    top: `calc(50% + ${y}px)`,
                    transform: 'translate(-50%, -50%)',
                    animationDelay: `${i * 100}ms`
                  }}
                />
              )
            })}
          </>
        )}
      </div>
      
      {showText && (
        <div 
          className={`
            mt-4 text-center transition-all duration-500 delay-200
            ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'}
          `}
        >
          <p className={`font-medium ${selectedSize.text} ${selectedVariant.text}`}>
            {text}
            <span className="inline-flex ml-2">
              {[...Array(3)].map((_, i) => (
                <span 
                  key={i}
                  className={`animate-bounce ${selectedVariant.text}`}
                  style={{ animationDelay: `${i * 150}ms` }}
                >
                  .
                </span>
              ))}
            </span>
          </p>
        </div>
      )}

      {/* Custom animations */}
      <style jsx>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        
        @keyframes spin-reverse {
          from { transform: rotate(0deg); }
          to { transform: rotate(-360deg); }
        }
        
        @keyframes shine {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
        
        .animate-spin {
          animation: spin 1s linear infinite;
        }
        
        .animate-spin-reverse {
          animation: spin-reverse 1.5s linear infinite;
        }
        
        .animate-shine {
          animation: shine 2s ease-in-out infinite;
        }
        
        .animate-ping {
          animation: ping 2s cubic-bezier(0, 0, 0.2, 1) infinite;
        }
        
        @keyframes ping {
          75%, 100% {
            transform: scale(1.2);
            opacity: 0;
          }
        }
      `}</style>
    </Container>
  )
}

export default LoadingSpinner