import React, { useEffect, useState } from 'react'

const EmptyState = ({ 
  icon, 
  title, 
  description, 
  action,
  variant = 'default',
  size = 'medium',
  animated = true
}) => {
  const [isVisible, setIsVisible] = useState(false)
  const [dotAnimation, setDotAnimation] = useState(false)

  useEffect(() => {
    setIsVisible(true)
    
    if (animated) {
      const timer = setTimeout(() => setDotAnimation(true), 500)
      return () => clearTimeout(timer)
    }
  }, [animated])

  const variants = {
    default: {
      container: 'bg-white border border-gray-100',
      iconBg: 'bg-gray-50',
      iconColor: 'text-gray-400',
      title: 'text-gray-900',
      description: 'text-gray-500',
      accent: 'from-gray-400 to-gray-600',
      light: 'bg-gray-50',
      dot: 'bg-gray-400'
    },
    warning: {
      container: 'bg-gradient-to-br from-amber-50 to-yellow-50 border border-amber-100',
      iconBg: 'bg-gradient-to-br from-amber-100 to-yellow-100',
      iconColor: 'text-amber-600',
      title: 'text-amber-900',
      description: 'text-amber-700',
      accent: 'from-amber-500 to-yellow-500',
      light: 'bg-amber-50',
      dot: 'bg-amber-500'
    },
    info: {
      container: 'bg-gradient-to-br from-blue-50 to-cyan-50 border border-blue-100',
      iconBg: 'bg-gradient-to-br from-blue-100 to-cyan-100',
      iconColor: 'text-blue-600',
      title: 'text-blue-900',
      description: 'text-blue-700',
      accent: 'from-blue-500 to-cyan-500',
      light: 'bg-blue-50',
      dot: 'bg-blue-500'
    },
    success: {
      container: 'bg-gradient-to-br from-emerald-50 to-green-50 border border-emerald-100',
      iconBg: 'bg-gradient-to-br from-emerald-100 to-green-100',
      iconColor: 'text-emerald-600',
      title: 'text-emerald-900',
      description: 'text-emerald-700',
      accent: 'from-emerald-500 to-green-500',
      light: 'bg-emerald-50',
      dot: 'bg-emerald-500'
    },
    error: {
      container: 'bg-gradient-to-br from-red-50 to-pink-50 border border-red-100',
      iconBg: 'bg-gradient-to-br from-red-100 to-pink-100',
      iconColor: 'text-red-600',
      title: 'text-red-900',
      description: 'text-red-700',
      accent: 'from-red-500 to-pink-500',
      light: 'bg-red-50',
      dot: 'bg-red-500'
    }
  }

  const sizes = {
    small: {
      padding: 'py-8 px-6',
      iconSize: 'text-5xl',
      iconContainer: 'p-4',
      titleSize: 'text-base font-semibold',
      descriptionSize: 'text-sm',
      gap: 'gap-2'
    },
    medium: {
      padding: 'py-12 px-8',
      iconSize: 'text-6xl',
      iconContainer: 'p-5',
      titleSize: 'text-lg font-semibold',
      descriptionSize: 'text-base',
      gap: 'gap-3'
    },
    large: {
      padding: 'py-16 px-8',
      iconSize: 'text-7xl',
      iconContainer: 'p-6',
      titleSize: 'text-xl font-semibold',
      descriptionSize: 'text-lg',
      gap: 'gap-4'
    }
  }

  const selectedVariant = variants[variant] || variants.default
  const selectedSize = sizes[size] || sizes.medium

  return (
    <div 
      className={`
        text-center rounded-2xl shadow-sm 
        ${selectedVariant.container} 
        ${selectedSize.padding}
        transition-all duration-500
        ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}
      `}
    >
      {/* Icon with Animation */}
      <div className="flex justify-center mb-6">
        <div 
          className={`
            relative rounded-2xl ${selectedSize.iconContainer} 
            ${selectedVariant.iconBg} border ${selectedVariant.container.includes('border') ? selectedVariant.container.split(' ').find(c => c.startsWith('border-')) : 'border-gray-200'}
            transform transition-all duration-700
            ${isVisible ? 'scale-100 rotate-0' : 'scale-75 rotate-12'}
            group hover:scale-105 hover:rotate-3
          `}
        >
          <div className={`${selectedSize.iconSize} ${selectedVariant.iconColor} transition-transform duration-300 group-hover:scale-110`}>
            {icon}
          </div>
          
          {/* Decorative corner elements */}
          <div className="absolute top-0 left-0 w-3 h-3">
            <div className={`w-1.5 h-1.5 rounded-full bg-gradient-to-br ${selectedVariant.accent} opacity-30 group-hover:opacity-50 transition-opacity duration-300`} />
          </div>
          <div className="absolute top-0 right-0 w-3 h-3">
            <div className={`w-1.5 h-1.5 rounded-full bg-gradient-to-br ${selectedVariant.accent} opacity-30 group-hover:opacity-50 transition-opacity duration-300`} />
          </div>
          <div className="absolute bottom-0 left-0 w-3 h-3">
            <div className={`w-1.5 h-1.5 rounded-full bg-gradient-to-br ${selectedVariant.accent} opacity-30 group-hover:opacity-50 transition-opacity duration-300`} />
          </div>
          <div className="absolute bottom-0 right-0 w-3 h-3">
            <div className={`w-1.5 h-1.5 rounded-full bg-gradient-to-br ${selectedVariant.accent} opacity-30 group-hover:opacity-50 transition-opacity duration-300`} />
          </div>
        </div>
      </div>
      
      {/* Title with Animation */}
      <h3 
        className={`
          ${selectedSize.titleSize} ${selectedVariant.title} mb-3
          transition-all duration-700 delay-100
          ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'}
        `}
      >
        {title}
      </h3>
      
      {/* Description with Animation */}
      <p 
        className={`
          ${selectedSize.descriptionSize} ${selectedVariant.description} 
          max-w-md mx-auto leading-relaxed mb-8
          transition-all duration-700 delay-200
          ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'}
        `}
      >
        {description}
      </p>
      
      {/* Actions with Staggered Animation */}
      {action && (
        <div className={`flex flex-col sm:flex-row ${selectedSize.gap} justify-center`}>
          {Array.isArray(action) ? (
            action.map((btn, index) => (
              <div 
                key={index}
                className={`
                  transition-all duration-700
                  ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}
                `}
                style={{ transitionDelay: `${300 + (index * 100)}ms` }}
              >
                {btn}
              </div>
            ))
          ) : (
            <div 
              className={`
                transition-all duration-700 delay-300
                ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}
              `}
            >
              {action}
            </div>
          )}
        </div>
      )}

      {/* Animated Dots */}
      <div className="mt-10 flex justify-center space-x-3">
        {[...Array(3)].map((_, i) => (
          <div 
            key={i}
            className={`
              w-2 h-2 rounded-full ${selectedVariant.light} 
              relative overflow-hidden
              transition-all duration-300
              ${dotAnimation ? 'scale-100' : 'scale-0'}
            `}
            style={{ transitionDelay: `${500 + (i * 100)}ms` }}
          >
            <div 
              className={`absolute inset-0 rounded-full bg-gradient-to-r ${selectedVariant.accent} transform ${
                dotAnimation ? 'translate-x-0' : '-translate-x-full'
              } transition-transform duration-1000`}
              style={{ transitionDelay: `${600 + (i * 100)}ms` }}
            />
          </div>
        ))}
      </div>

      {/* Decorative Background Elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden rounded-2xl">
        {/* Top right decorative */}
        <div 
          className={`
            absolute -top-12 -right-12 w-24 h-24 rounded-full 
            ${selectedVariant.light} opacity-10
            transition-all duration-1000
            ${isVisible ? 'opacity-10' : 'opacity-0'}
          `}
          style={{ transitionDelay: '400ms' }}
        />
        
        {/* Bottom left decorative */}
        <div 
          className={`
            absolute -bottom-12 -left-12 w-24 h-24 rounded-full 
            ${selectedVariant.light} opacity-10
            transition-all duration-1000
            ${isVisible ? 'opacity-10' : 'opacity-0'}
          `}
          style={{ transitionDelay: '600ms' }}
        />
        
        {/* Grid pattern */}
        <div 
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage: `
              linear-gradient(to right, ${selectedVariant.dot} 1px, transparent 1px),
              linear-gradient(to bottom, ${selectedVariant.dot} 1px, transparent 1px)
            `,
            backgroundSize: '20px 20px'
          }}
        />
      </div>

      {/* Subtle shadow effect */}
      <div 
        className={`
          absolute -inset-0.5 bg-gradient-to-br ${selectedVariant.accent} 
          rounded-2xl opacity-0 group-hover:opacity-5 blur 
          transition-opacity duration-300 -z-10
        `}
      />
    </div>
  )
}

export default EmptyState