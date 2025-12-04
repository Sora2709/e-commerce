import React from 'react'

const StatCard = ({ 
  title, 
  value, 
  icon, 
  color = 'blue',
  trend, 
  subtitle, 
  loading = false,
  onClick,
  className = '',
  variant = 'default'
}) => {
  // Color schemes matching premium design systems
  const colorSchemes = {
    blue: {
      bg: 'bg-blue-50',
      iconBg: 'bg-blue-100',
      border: 'border-blue-100',
      text: 'text-blue-600',
      dark: 'text-blue-700',
      gradient: 'from-blue-500 to-blue-600',
      subtle: 'bg-blue-500/10'
    },
    green: {
      bg: 'bg-emerald-50',
      iconBg: 'bg-emerald-100',
      border: 'border-emerald-100',
      text: 'text-emerald-600',
      dark: 'text-emerald-700',
      gradient: 'from-emerald-500 to-emerald-600',
      subtle: 'bg-emerald-500/10'
    },
    purple: {
      bg: 'bg-violet-50',
      iconBg: 'bg-violet-100',
      border: 'border-violet-100',
      text: 'text-violet-600',
      dark: 'text-violet-700',
      gradient: 'from-violet-500 to-violet-600',
      subtle: 'bg-violet-500/10'
    },
    orange: {
      bg: 'bg-amber-50',
      iconBg: 'bg-amber-100',
      border: 'border-amber-100',
      text: 'text-amber-600',
      dark: 'text-amber-700',
      gradient: 'from-amber-500 to-amber-600',
      subtle: 'bg-amber-500/10'
    },
    gray: {
      bg: 'bg-gray-50',
      iconBg: 'bg-gray-100',
      border: 'border-gray-100',
      text: 'text-gray-600',
      dark: 'text-gray-700',
      gradient: 'from-gray-500 to-gray-600',
      subtle: 'bg-gray-500/10'
    },
    indigo: {
      bg: 'bg-indigo-50',
      iconBg: 'bg-indigo-100',
      border: 'border-indigo-100',
      text: 'text-indigo-600',
      dark: 'text-indigo-700',
      gradient: 'from-indigo-500 to-indigo-600',
      subtle: 'bg-indigo-500/10'
    }
  }

  const scheme = colorSchemes[color] || colorSchemes.blue

  const cardVariants = {
    default: `bg-white rounded-xl shadow-xs border ${scheme.border} hover:shadow-sm`,
    gradient: `bg-gradient-to-br from-white to-gray-50 rounded-xl shadow-xs border ${scheme.border} hover:shadow-sm`,
    minimal: `bg-white rounded-xl border ${scheme.border} hover:border-gray-300`,
    elevated: `bg-white rounded-xl shadow-sm border ${scheme.border} hover:shadow-md`,
    filled: `bg-gradient-to-br ${scheme.gradient} text-white shadow-sm hover:shadow-md`,
    subtle: `${scheme.bg} rounded-xl border ${scheme.border} hover:border-${color}-200`
  }

  const iconVariants = {
    default: `p-3 rounded-xl ${scheme.iconBg} ${scheme.text}`,
    circle: `p-3 rounded-full ${scheme.iconBg} ${scheme.text}`,
    outline: `p-3 rounded-xl border-2 ${scheme.border.replace('border-', 'border-')} bg-white ${scheme.text}`,
    filled: `p-3 rounded-xl bg-white/20 text-white`,
    minimal: `p-2 ${scheme.subtle} rounded-lg ${scheme.text}`
  }

  if (loading) {
    return (
      <div className={`${cardVariants[variant]} p-6 animate-pulse ${className}`}>
        <div className="flex items-center justify-between">
          <div className="space-y-2 flex-1">
            <div className="h-3 bg-gray-200 rounded w-24"></div>
            <div className="h-7 bg-gray-200 rounded w-28"></div>
            <div className="h-2 bg-gray-200 rounded w-32"></div>
          </div>
          <div className="w-12 h-12 bg-gray-200 rounded-xl ml-4"></div>
        </div>
      </div>
    )
  }

  const isFilled = variant === 'filled'
  
  return (
    <div 
      className={`
        ${cardVariants[variant]} 
        p-6 
        transition-all duration-200 
        ${onClick ? 'cursor-pointer hover:-translate-y-0.5 active:scale-[0.99]' : ''}
        ${className}
      `}
      onClick={onClick}
    >
      <div className="flex items-start justify-between">
        <div className="flex-1 min-w-0">
          <p className={`
            text-xs font-medium mb-2 tracking-wide uppercase
            ${isFilled ? 'text-white/80' : 'text-gray-500'}
          `}>
            {title}
          </p>
          
          <p className={`
            text-3xl font-semibold mb-2 tracking-tight
            ${isFilled ? 'text-white' : 'text-gray-900'}
          `}>
            {value}
          </p>
          
          {subtitle && (
            <p className={`
              text-sm mb-3
              ${isFilled ? 'text-white/70' : 'text-gray-500'}
            `}>
              {subtitle}
            </p>
          )}
          
          {trend !== undefined && trend !== null && (
            <div className="flex items-center space-x-2">
              <div className={`
                inline-flex items-center px-2 py-1 rounded-full text-xs font-medium
                ${isFilled ? 'bg-white/20 text-white' : 
                  trend > 0 ? 'bg-emerald-50 text-emerald-700' : 
                  trend < 0 ? 'bg-red-50 text-red-700' : 
                  'bg-gray-100 text-gray-700'
                }
              `}>
                <svg 
                  className={`w-3 h-3 mr-1 ${trend > 0 ? 'rotate-0' : trend < 0 ? 'rotate-180' : ''}`} 
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path 
                    strokeLinecap="round" 
                    strokeLinejoin="round" 
                    strokeWidth={2.5} 
                    d="M5 10l7-7m0 0l7 7m-7-7v18" 
                  />
                </svg>
                {trend > 0 ? '+' : ''}{trend}%
              </div>
              <span className={`
                text-xs
                ${isFilled ? 'text-white/60' : 'text-gray-400'}
              `}>
                from last period
              </span>
            </div>
          )}
        </div>
        
        <div className={`
          ${iconVariants.default} 
          flex-shrink-0 ml-4 
          transition-transform duration-200
          ${onClick ? 'group-hover:scale-105' : ''}
        `}>
          {icon || (
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path 
                strokeLinecap="round" 
                strokeLinejoin="round" 
                strokeWidth={1.5} 
                d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" 
              />
            </svg>
          )}
        </div>
      </div>
      
      {/* Progress bar for certain variants */}
      {(variant === 'filled' || variant === 'subtle') && trend !== undefined && (
        <div className="mt-4">
          <div className="h-1 w-full bg-white/20 rounded-full overflow-hidden">
            <div 
              className={`h-full ${isFilled ? 'bg-white' : scheme.bg.replace('bg-', 'bg-').replace('-50', '-500')}`}
              style={{ 
                width: `${Math.min(Math.abs(trend), 100)}%`,
                transform: `scaleX(${trend > 0 ? 1 : -1})`,
                transformOrigin: 'left'
              }}
            />
          </div>
        </div>
      )}
    </div>
  )
}

export default StatCard