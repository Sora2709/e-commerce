import React from 'react'
import { icons, navItems } from './adminIcons'

const AdminSidebar = ({ sidebarOpen, setSidebarOpen, activeTab, setActiveTab, user, logout }) => {
  const currentTab = navItems.find(item => item.id === activeTab)

  return (
    <>
      {/* Mobile Overlay - Minimal blur */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/40 backdrop-blur-sm lg:hidden z-40 transition-opacity duration-300"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar - Premium Design */}
      <div className={`
        fixed inset-y-0 left-0 z-50 
        w-80 bg-white border-r border-gray-100
        transform transition-all duration-300 ease-out
        lg:translate-x-0 lg:static lg:inset-0
        ${sidebarOpen ? 'translate-x-0 shadow-xl' : '-translate-x-full'}
        flex flex-col group/sidebar
      `}>
        
        {/* Sidebar Header - Clean & Minimal */}
        <div className="px-8 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3 group/logo">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-gray-900 to-gray-700 flex items-center justify-center shadow-sm transition-all duration-300 group-hover/logo:shadow-md group-hover/logo:scale-105">
                <svg className="w-5 h-5 text-white transition-transform duration-300 group-hover/logo:rotate-12" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
                </svg>
              </div>
              <div className="overflow-hidden">
                <h1 className="text-lg font-semibold text-gray-900 tracking-tight transition-all duration-300 group-hover/logo:translate-x-0.5">
                  E-Shop Admin
                </h1>
                <p className="text-xs text-gray-500 font-medium mt-0.5 transition-all duration-300 group-hover/logo:translate-x-0.5">
                  Dashboard
                </p>
              </div>
            </div>
            <button
              onClick={() => setSidebarOpen(false)}
              className="lg:hidden p-2 rounded-lg hover:bg-gray-100 transition-all duration-200 hover:rotate-90"
              aria-label="Close sidebar"
            >
              <svg className="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>

        {/* User Profile - Subtle & Elegant */}
        <div className="px-8 py-6 border-b border-gray-100 group/user">
          <div className="flex items-center space-x-3">
            <div className="relative group/avatar">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center text-white font-semibold shadow-sm transition-all duration-300 group-hover/avatar:shadow-md group-hover/avatar:scale-105">
                {user?.name?.charAt(0)?.toUpperCase() || 'A'}
              </div>
              <div className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 bg-emerald-500 rounded-full border-2 border-white transition-all duration-300 group-hover/avatar:scale-110"></div>
            </div>
            <div className="flex-1 min-w-0 overflow-hidden">
              <p className="text-sm font-semibold text-gray-900 truncate transition-all duration-300 group-hover/user:translate-x-0.5">
                {user?.name || 'Admin User'}
              </p>
              <p className="text-xs text-gray-500 truncate transition-all duration-300 group-hover/user:translate-x-0.5">
                {user?.email || 'admin@eshop.com'}
              </p>
              <div className="flex items-center mt-1 space-x-1.5 transition-all duration-300 group-hover/user:translate-x-0.5">
                <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse"></div>
                <span className="text-xs font-medium text-emerald-600 transition-all duration-300 group-hover/user:text-emerald-700">
                  Online
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Navigation - Clean & Spacious with Premium Hover Effects */}
        <nav className="flex-1 px-4 py-6 space-y-0.5 overflow-y-auto">
          {navItems.map((item) => {
            const isActive = activeTab === item.id
            return (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id)
                  setSidebarOpen(false)
                }}
                className={`
                  w-full flex items-center space-x-3 px-4 py-3 rounded-lg
                  transition-all duration-300 group/nav-item relative
                  before:absolute before:inset-0 before:rounded-lg before:transition-all before:duration-300
                  ${isActive
                    ? 'bg-gray-900 text-white shadow-sm before:opacity-100'
                    : 'text-gray-700 before:opacity-0 hover:before:opacity-100 hover:before:bg-gray-50'
                  }
                `}
              >
                {/* Icon with sophisticated hover effect */}
                <div className={`
                  relative z-10 transition-all duration-300
                  ${isActive 
                    ? 'text-white' 
                    : 'text-gray-500 group-hover/nav-item:text-gray-700 group-hover/nav-item:scale-110'
                  }
                `}>
                  <div className="w-5 h-5 transform transition-transform duration-300 group-hover/nav-item:rotate-12">
                    {item.icon}
                  </div>
                </div>

                {/* Text Content with sliding effect */}
                <div className="flex-1 text-left overflow-hidden">
                  <div className="relative">
                    <span className={`
                      font-medium text-sm tracking-tight block transition-all duration-300
                      ${isActive ? 'text-white' : 'text-gray-900'}
                      group-hover/nav-item:translate-x-0.5
                    `}>
                      {item.label}
                    </span>
                    <span className={`
                      text-xs mt-0.5 block transition-all duration-300
                      ${isActive ? 'text-gray-300' : 'text-gray-500'}
                      group-hover/nav-item:translate-x-0.5
                    `}>
                      {item.description}
                    </span>
                  </div>
                </div>

                {/* Active Indicator with animation */}
                {isActive && (
                  <div className="w-1.5 h-1.5 rounded-full bg-white ml-2 animate-pulse z-10"></div>
                )}
                
                {/* Inactive hover indicator */}
                {!isActive && (
                  <div className="w-1.5 h-1.5 rounded-full bg-transparent ml-2 transition-all duration-300 group-hover/nav-item:bg-gray-300 z-10"></div>
                )}
              </button>
            )
          })}
        </nav>

        {/* System Status - Minimal with Hover Effects */}
        <div className="px-8 py-6 border-t border-gray-100">
          <div className="mb-6 group/status">
            <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3 transition-colors duration-300 group-hover/status:text-gray-600">
              System Status
            </h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between group/status-item">
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-emerald-500 rounded-full transition-all duration-300 group-hover/status-item:scale-125 group-hover/status-item:shadow-emerald-300 group-hover/status-item:shadow-sm"></div>
                  <span className="text-sm text-gray-700 transition-colors duration-300 group-hover/status-item:text-gray-900">
                    All Systems
                  </span>
                </div>
                <span className="text-xs font-medium text-emerald-600 transition-all duration-300 group-hover/status-item:scale-105 group-hover/status-item:text-emerald-700">
                  Operational
                </span>
              </div>
              <div className="h-px bg-gray-100 transition-all duration-300 group-hover/status:bg-gray-200"></div>
              <div className="text-xs text-gray-500 transition-colors duration-300 group-hover/status:text-gray-600">
                <span className="font-medium">Last updated:</span> Just now
              </div>
            </div>
          </div>

          {/* Footer Actions */}
          <div className="flex items-center justify-between">
            <div className="group/version">
              <div className="text-xs text-gray-500 font-medium transition-all duration-300 group-hover/version:translate-x-0.5">
                v2.1.0
              </div>
              <div className="text-xs text-gray-400 mt-0.5 transition-all duration-300 group-hover/version:translate-x-0.5">
                Latest
              </div>
            </div>
            <button
              onClick={logout}
              className="flex items-center space-x-2 px-3 py-2 text-sm text-gray-700 rounded-lg 
                transition-all duration-300 group/logout relative overflow-hidden
                hover:text-gray-900 hover:bg-gray-100
                before:absolute before:inset-0 before:bg-gradient-to-r before:from-red-50 before:to-red-100 
                before:opacity-0 before:transition-opacity before:duration-300 hover:before:opacity-100"
              aria-label="Logout"
            >
              <div className="relative z-10 text-gray-500 transition-all duration-300 group-hover/logout:text-red-600 group-hover/logout:rotate-180">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 9V5.25A2.25 2.25 0 0110.5 3h6a2.25 2.25 0 012.25 2.25v13.5A2.25 2.25 0 0116.5 21h-6a2.25 2.25 0 01-2.25-2.25V15M12 9l3 3m0 0l-3 3m3-3H2.25" />
                </svg>
              </div>
              <span className="relative z-10 font-medium transition-all duration-300 group-hover/logout:translate-x-0.5">
                Logout
              </span>
            </button>
          </div>
        </div>
      </div>
    </>
  )
}

export default AdminSidebar