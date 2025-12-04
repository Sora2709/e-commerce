import React from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { icons, navItems } from './adminIcons'

const AdminHeader = ({ sidebarOpen, setSidebarOpen, activeTab, user, onRefresh, loading }) => {
  const currentTab = navItems.find(item => item.id === activeTab)
  
  // Quick actions for different tabs
  const getQuickActions = () => {
    const actions = {
      dashboard: [
        { 
          label: 'Export Report', 
          icon: (
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5.586a1 1 0 0 1 .707.293l5.414 5.414a1 1 0 0 1 .293.707V19a2 2 0 0 1-2 2Z" />
            </svg>
          ), 
          action: () => console.log('Export report') 
        }
      ],
      products: [
        { 
          label: 'Add Product', 
          icon: icons.ui.plus,
          action: () => console.log('Add product') 
        },
        { 
          label: 'Bulk Edit', 
          icon: (
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M16.862 4.487 18.549 2.8a2.25 2.25 0 0 1 3.182 3.182l-1.687 1.687M16.862 4.487 9.6 11.75c-.32.32-.564.715-.723 1.143L8.25 15.75l2.856-.672c.428-.159.823-.403 1.143-.723l7.262-7.262Z" />
            </svg>
          ), 
          action: () => console.log('Bulk edit') 
        }
      ],
      orders: [
        { 
          label: 'Export CSV', 
          icon: (
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5M16.5 12 12 16.5m0 0L7.5 12m4.5 4.5V3" />
            </svg>
          ), 
          action: () => console.log('Export orders') 
        }
      ],
      customers: [
        { 
          label: 'Add Customer', 
          icon: icons.ui.plus,
          action: () => console.log('Add customer') 
        },
        { 
          label: 'Send Email', 
          icon: (
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75" />
            </svg>
          ), 
          action: () => console.log('Send email') 
        }
      ],
      analytics: [
        { 
          label: 'Export Data', 
          icon: (
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 13.5 12 16.5 15 13.5M12 16.5V3.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
            </svg>
          ), 
          action: () => console.log('Export data') 
        }
      ]
    }
    return actions[activeTab] || []
  }

  const quickActions = getQuickActions()

  return (
    <motion.header 
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="sticky top-0 z-40 border-b border-gray-100 bg-white/90 backdrop-blur-md"
    >
      <div className="px-6 lg:px-8 py-4">
        <div className="flex items-center justify-between">
          
          {/* Left Section */}
          <div className="flex items-center space-x-4">
            {/* Mobile Menu Button */}
            <button
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 hover:bg-gray-100 rounded-lg transition-colors"
              aria-label="Open menu"
            >
              <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
              </svg>
            </button>

            {/* Page Title */}
            <div className="flex items-center space-x-3">
              <motion.div 
                key={activeTab}
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="p-2 bg-gray-50 rounded-lg"
              >
                <div className="w-5 h-5 text-gray-700">
                  {currentTab?.icon || icons.navigation.dashboard}
                </div>
              </motion.div>
              <div>
                <h1 className="text-lg font-semibold text-gray-900 tracking-tight">
                  {currentTab?.label || 'Dashboard'}
                </h1>
                <p className="text-xs text-gray-500 font-medium mt-0.5">
                  {currentTab?.description || 'Overview and analytics'}
                </p>
              </div>
            </div>
          </div>

          {/* Right Section */}
          <div className="flex items-center space-x-3">
            {/* Quick Actions */}
            <AnimatePresence>
              {quickActions.length > 0 && (
                <motion.div 
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0 }}
                  className="hidden md:flex items-center space-x-2"
                >
                  {quickActions.map((action, index) => (
                    <motion.button
                      key={index}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={action.action}
                      className="flex items-center space-x-2 px-3 py-2 bg-white border border-gray-200 rounded-lg hover:border-gray-300 hover:shadow-sm transition-all text-sm font-medium text-gray-700"
                    >
                      <span className="text-gray-500">{action.icon}</span>
                      <span>{action.label}</span>
                    </motion.button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>

            {/* Refresh Button */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={onRefresh}
              disabled={loading}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              title="Refresh data"
            >
              {loading ? (
                <svg className="animate-spin w-5 h-5 text-gray-600" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
              ) : (
                <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0 3.181 3.183a8.25 8.25 0 0 0 13.803-3.7M4.031 9.865a8.25 8.25 0 0 1 13.803-3.7l3.181 3.182m0-4.991v4.99" />
                </svg>
              )}
            </motion.button>

            {/* User Profile */}
            <motion.div 
              whileHover={{ scale: 1.02 }}
              className="flex items-center space-x-3 pl-3 border-l border-gray-200"
            >
              <div className="text-right hidden md:block">
                <p className="text-sm font-medium text-gray-900">{user?.name || 'Admin User'}</p>
                <p className="text-xs text-gray-500">{user?.email || 'admin@eshop.com'}</p>
              </div>
              <div className="relative">
                <div className="w-8 h-8 bg-gradient-to-br from-gray-800 to-gray-900 rounded-lg flex items-center justify-center text-white font-medium">
                  {user?.name?.charAt(0)?.toUpperCase() || 'A'}
                </div>
                <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-emerald-500 border-2 border-white rounded-full"></div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Progress Bar */}
      <AnimatePresence>
        {loading && (
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            exit={{ scaleX: 0 }}
            className="origin-left h-0.5 bg-gradient-to-r from-blue-500 via-blue-400 to-blue-500"
            transition={{ duration: 0.3 }}
          >
            <div className="h-full w-full bg-gradient-to-r from-transparent via-white/50 to-transparent animate-[shimmer_1.5s_infinite]"></div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}

export default AdminHeader