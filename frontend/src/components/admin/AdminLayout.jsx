import React, { useState } from 'react'
import { icons, navItems } from './adminIcons'

const AdminLayout = ({
  sidebarOpen: externalSidebarOpen,
  setSidebarOpen: externalSetSidebarOpen,
  activeTab,
  setActiveTab,
  user,
  logout,
  children,
  loading,
  onRefresh,
  onExportData
}) => {
  // Use internal state if external setter is not provided
  const [internalSidebarOpen, internalSetSidebarOpen] = useState(false)
  
  const sidebarOpen = externalSidebarOpen !== undefined ? externalSidebarOpen : internalSidebarOpen
  const setSidebarOpen = externalSetSidebarOpen || internalSetSidebarOpen

  const currentTab = navItems.find(t => t.id === activeTab)

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Mobile sidebar overlay */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-gray-900/50 backdrop-blur-sm lg:hidden z-40 transition-opacity duration-300"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar - Optimized for mobile */}
      <aside className={`
        fixed lg:static inset-y-0 left-0 z-50
        w-64 sm:w-72 bg-white border-r border-gray-200
        transform transition-all duration-300 ease-out
        ${sidebarOpen ? 'translate-x-0 shadow-2xl' : '-translate-x-full lg:translate-x-0'}
        flex flex-col
      `}>
        {/* Sidebar Header */}
        <div className="p-6 sm:p-8 border-b border-gray-100">
          <div className="flex items-center space-x-3">
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-lg bg-gradient-to-br from-gray-900 to-gray-700 flex items-center justify-center shadow-sm">
              <svg className="w-4 h-4 sm:w-5 sm:h-5 text-white" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
              </svg>
            </div>
            <div className="flex-1 min-w-0">
              <h1 className="text-base sm:text-lg font-semibold text-gray-900 tracking-tight truncate">E-Shop Admin</h1>
              <p className="text-xs text-gray-500 font-medium mt-0.5 truncate">Management Console</p>
            </div>
          </div>
        </div>

        {/* User Info */}
        <div className="p-4 sm:p-6 border-b border-gray-100">
          <div className="flex items-center space-x-3">
            <div className="relative">
              <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center text-white font-semibold shadow-sm">
                {user?.name?.charAt(0)?.toUpperCase() || 'A'}
              </div>
              <div className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 sm:w-3 sm:h-3 bg-green-500 border-2 border-white rounded-full"></div>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-gray-900 truncate">{user?.name || 'Admin User'}</p>
              <p className="text-xs text-gray-500 truncate">{user?.email || 'admin@eshop.com'}</p>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-3 sm:p-4 space-y-0.5 sm:space-y-1 overflow-y-auto">
          {navItems.map(item => (
            <button
              key={item.id}
              onClick={() => {
                setActiveTab(item.id)
                setSidebarOpen(false)
              }}
              className={`
                w-full flex items-center space-x-3 px-3 sm:px-4 py-2.5 sm:py-3 rounded-lg
                transition-all duration-200 group
                ${activeTab === item.id 
                  ? 'bg-gray-900 text-white shadow-sm' 
                  : 'text-gray-700 hover:bg-gray-100 hover:text-gray-900'
                }
              `}
            >
              <span className={`${activeTab === item.id ? 'text-white' : 'text-gray-500 group-hover:text-gray-700'}`}>
                {item.icon}
              </span>
              <div className="flex-1 text-left min-w-0">
                <span className="font-medium text-sm tracking-tight block truncate">{item.label}</span>
                <span className={`text-xs ${activeTab === item.id ? 'text-gray-300' : 'text-gray-500'} truncate hidden sm:block`}>
                  {item.description}
                </span>
              </div>
              {activeTab === item.id && (
                <div className="ml-auto w-1.5 h-1.5 rounded-full bg-white flex-shrink-0"></div>
              )}
            </button>
          ))}
        </nav>

        {/* Sidebar Footer */}
        <div className="p-4 sm:p-6 border-t border-gray-100 mt-auto">
          <button
            onClick={logout}
            className="w-full flex items-center justify-center space-x-2 px-3 sm:px-4 py-2.5 sm:py-3 rounded-lg 
              text-gray-700 hover:bg-gray-100 hover:text-gray-900 
              transition-all duration-200 group"
          >
            {icons.ui.logout}
            <span className="font-medium text-sm">Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden bg-white">
        {/* Top Bar - Responsive design */}
        <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-sm border-b border-gray-200 px-4 sm:px-6 lg:px-8 py-3 sm:py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3 sm:space-x-6">
              <button
                onClick={() => setSidebarOpen(!sidebarOpen)}
                className="lg:hidden p-1.5 sm:p-2 rounded-lg hover:bg-gray-100 transition-colors flex-shrink-0"
              >
                {icons.ui.menu}
              </button>
              <div className="min-w-0">
                <h1 className="text-xl sm:text-2xl font-semibold text-gray-900 tracking-tight truncate">
                  {currentTab?.label || 'Dashboard'}
                </h1>
                <p className="text-xs sm:text-sm text-gray-600 mt-0.5 sm:mt-1 truncate">
                  {currentTab?.description || 'Manage your e-commerce operations'}
                </p>
              </div>
            </div>

            <div className="flex items-center space-x-1 sm:space-x-2">
              <button
                onClick={onRefresh}
                disabled={loading}
                className="flex items-center space-x-1.5 sm:space-x-2 px-3 sm:px-4 py-1.5 sm:py-2 text-sm font-medium text-white bg-gray-900 hover:bg-gray-800 rounded-lg transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex-shrink-0"
                title="Refresh Data"
              >
                <span className={`w-4 h-5 ${loading ? 'animate-spin' : ''}`}>
                  {loading ? (
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0l3.181 3.183a8.25 8.25 0 0013.803-3.7M4.031 9.865a8.25 8.25 0 0113.803-3.7l3.181 3.182m0-4.991v4.99" />
                    </svg>
                  ) : icons.ui.refresh}
                </span>
                <span className="hidden sm:inline">{loading ? 'Refreshing...' : 'Refresh'}</span>
              </button>
              
              <button className="relative p-1.5 sm:p-2 rounded-lg hover:bg-gray-100 transition-colors flex-shrink-0">
                <svg className="w-4 h-4 sm:w-5 sm:h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M14.857 17.082a23.848 23.848 0 005.454-1.31A8.967 8.967 0 0118 9.75v-.7V9A6 6 0 006 9v.75a8.967 8.967 0 01-2.312 6.022c1.733.64 3.56 1.085 5.455 1.31m5.714 0a24.255 24.255 0 01-5.714 0m5.714 0a3 3 0 11-5.714 0" />
                </svg>
                <span className="absolute top-1 right-1 w-1.5 h-1.5 sm:w-2 sm:h-2 bg-red-500 rounded-full ring-1 ring-white"></span>
              </button>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto">
          <div className="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto">
            <div className="mb-6 sm:mb-8">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0">
                <div>
                  <h2 className="text-base sm:text-lg font-semibold text-gray-900 mb-2">Overview</h2>
                  <p className="text-xs sm:text-sm text-gray-600">Real-time insights and management tools</p>
                </div>
                <div className="text-xs sm:text-sm text-gray-600 flex items-center space-x-1.5">
                  <svg className="w-3.5 h-3.5 sm:w-4 sm:h-4" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span>Last updated: Just now</span>
                </div>
              </div>
            </div>
            
            {/* Content Container */}
            <div className="bg-white rounded-xl sm:rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
              <div className="p-4 sm:p-6 lg:p-8">
                {children}
              </div>
            </div>
          </div>
        </main>

        {/* Footer - Responsive */}
        <footer className="border-t border-gray-200 px-4 sm:px-6 lg:px-8 py-3 sm:py-4">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between text-sm text-gray-500 space-y-2 sm:space-y-0">
            <div className="flex items-center space-x-4 sm:space-x-6">
              <p className="text-xs sm:text-sm">© {new Date().getFullYear()} E-Shop Admin</p>
              <div className="h-4 w-px bg-gray-300 hidden sm:block"></div>
              <p className="font-medium text-xs sm:text-sm hidden sm:block">v2.1.0</p>
            </div>
            <div className="flex items-center space-x-3 sm:space-x-4">
              <button className="hover:text-gray-700 transition-colors text-xs sm:text-sm">Help</button>
              <button className="hover:text-gray-700 transition-colors text-xs sm:text-sm hidden sm:inline">Documentation</button>
              <button className="hover:text-gray-700 transition-colors text-xs sm:text-sm">Settings</button>
            </div>
          </div>
        </footer>
      </div>
    </div>
  )
}

export default AdminLayout