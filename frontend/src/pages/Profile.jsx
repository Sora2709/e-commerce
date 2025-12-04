import React, { useState, useEffect } from 'react'
import { useAuth } from '../context/AuthContext'
import toast from 'react-hot-toast'
import ProfileInfo from '../components/Profile/ProfileInfo'
import MyOrders from '../components/Profile/MyOrders'
import SecuritySettings from '../components/Profile/SecuritySettings'
import { 
  User, 
  Package, 
  Shield, 
  Settings, 
  Camera, 
  CheckCircle,
  Sparkles,
  ChevronRight,
  CreditCard,
  Truck,
  Bell,
  LogOut,
  Globe,
  Gift,
  Star,
  TrendingUp,
  Mail,
  Calendar,
  MapPin
} from 'lucide-react'

const Profile = () => {
  const { user, uploadAvatar, uploadingAvatar, logout } = useAuth()
  const [activeTab, setActiveTab] = useState('profile')
  const [isHoveringAvatar, setIsHoveringAvatar] = useState(false)
  const [stats, setStats] = useState({
    totalOrders: 0,
    completedOrders: 0,
    totalSpent: 0,
    loyaltyPoints: 0
  })

  useEffect(() => {
    // Fetch user stats (in real app, this would be an API call)
    const fetchStats = async () => {
      try {
        // Simulated stats - replace with actual API call
        const userStats = {
          totalOrders: 12,
          completedOrders: 10,
          totalSpent: 2456.89,
          loyaltyPoints: 1250
        }
        setStats(userStats)
      } catch (error) {
        console.error('Error fetching stats:', error)
      }
    }

    fetchStats()
  }, [])

  const getImageUrl = (imagePath) => {
    if (!imagePath) return null
    if (imagePath.startsWith('http')) return imagePath
  
    // Use import.meta.env for Vite, fallback to localhost for development
    const baseUrl = import.meta.env.VITE_API_URL || 'http://localhost:5002'
    return `${baseUrl}${imagePath}`
  }

  const handleAvatarUpload = async (e) => {
    const file = e.target.files[0]
    if (!file) return

    if (!file.type.startsWith('image/')) {
      toast.error('Please select an image file')
      return
    }

    if (file.size > 5 * 1024 * 1024) {
      toast.error('Image size should be less than 5MB')
      return
    }

    try {
      const result = await uploadAvatar(file)
      if (result.success) {
        toast.success('Profile photo updated successfully')
      } else {
        toast.error(result.error || 'Failed to upload photo')
      }
    } catch (error) {
      console.error('Error uploading avatar:', error)
      toast.error('Failed to upload photo')
    } finally {
      e.target.value = ''
    }
  }

  const handleLogout = async () => {
    try {
      await logout()
      toast.success('Successfully logged out')
    } catch (error) {
      console.error('Logout error:', error)
      toast.error('Failed to logout')
    }
  }

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount)
  }

  const tabs = [
    { id: 'profile', name: 'Profile', icon: User, color: 'from-blue-500 to-cyan-500' },
    { id: 'orders', name: 'Orders', icon: Package, color: 'from-emerald-500 to-green-500' },
    { id: 'security', name: 'Security', icon: Shield, color: 'from-purple-500 to-violet-500' },
    { id: 'preferences', name: 'Preferences', icon: Settings, color: 'from-amber-500 to-orange-500' }
  ]

  const achievements = [
    { icon: Star, label: 'Premium Member', color: 'text-yellow-500' },
    { icon: Gift, label: 'First Order', color: 'text-pink-500' },
    { icon: Truck, label: 'Fast Shipper', color: 'text-blue-500' },
    { icon: Bell, label: 'Reviewer', color: 'text-green-500' }
  ]

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Header */}
      <div className="relative bg-gradient-to-br from-slate-900 to-slate-800 overflow-hidden">
        <div className="absolute inset-0 bg-grid-white/10 [mask-image:linear-gradient(0deg,transparent,black)]" />
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <div className="flex flex-col lg:flex-row items-center lg:items-start gap-8">
            {/* Avatar Section */}
            <div 
              className="relative group"
              onMouseEnter={() => setIsHoveringAvatar(true)}
              onMouseLeave={() => setIsHoveringAvatar(false)}
            >
              <div className="relative w-32 h-32 lg:w-40 lg:h-40 bg-gradient-to-br from-blue-500/20 to-indigo-500/20 rounded-2xl flex items-center justify-center overflow-hidden border-4 border-white/20 backdrop-blur-sm">
                {user?.avatar ? (
                  <>
                    <img 
                      src={getImageUrl(user.avatar)} 
                      alt="Profile" 
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        e.target.style.display = 'none'
                        const fallback = e.target.nextElementSibling
                        if (fallback) fallback.style.display = 'flex'
                      }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-br from-blue-500 to-indigo-500 flex items-center justify-center text-white text-5xl font-bold hidden">
                      {user?.name?.charAt(0).toUpperCase() || 'U'}
                    </div>
                  </>
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-blue-500 to-indigo-500 flex items-center justify-center text-white text-5xl font-bold">
                    {user?.name?.charAt(0).toUpperCase() || 'U'}
                  </div>
                )}
                
                {uploadingAvatar && (
                  <div className="absolute inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-white"></div>
                  </div>
                )}

                {/* Upload Overlay */}
                <div className={`absolute inset-0 bg-black/60 flex flex-col items-center justify-center gap-2 transition-all duration-300 ${
                  isHoveringAvatar && !uploadingAvatar ? 'opacity-100' : 'opacity-0'
                }`}>
                  <label className="cursor-pointer">
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleAvatarUpload}
                      className="hidden"
                      disabled={uploadingAvatar}
                    />
                    <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white/30 transition-colors">
                      <Camera className="w-5 h-5 text-white" />
                    </div>
                  </label>
                  <span className="text-white text-sm font-medium">Update photo</span>
                </div>
              </div>

              {/* Verified Badge */}
              <div className="absolute -bottom-2 -right-2 bg-gradient-to-r from-emerald-500 to-green-500 text-white p-2 rounded-full shadow-lg">
                <CheckCircle className="w-5 h-5" />
              </div>
            </div>

            {/* User Info */}
            <div className="flex-1 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full text-sm font-medium text-white mb-4">
                <Sparkles className="w-4 h-4" />
                Premium Member
              </div>
              
              <h1 className="text-4xl lg:text-5xl font-bold text-white mb-2">
                {user?.name}
              </h1>
              
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 mb-6">
                <div className="flex items-center gap-2 text-slate-300">
                  <Mail className="w-4 h-4" />
                  {user?.email}
                </div>
                <div className="flex items-center gap-2 text-slate-300">
                  <Calendar className="w-4 h-4" />
                  Joined {new Date(user?.createdAt).toLocaleDateString('en-US', { 
                    month: 'long', 
                    year: 'numeric' 
                  })}
                </div>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20">
                  <div className="text-2xl font-bold text-white mb-1">{stats.totalOrders}</div>
                  <div className="text-slate-300 text-sm">Total Orders</div>
                </div>
                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20">
                  <div className="text-2xl font-bold text-white mb-1">{stats.completedOrders}</div>
                  <div className="text-slate-300 text-sm">Completed</div>
                </div>
                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20">
                  <div className="text-2xl font-bold text-white mb-1">{formatCurrency(stats.totalSpent)}</div>
                  <div className="text-slate-300 text-sm">Total Spent</div>
                </div>
                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20">
                  <div className="text-2xl font-bold text-white mb-1">{stats.loyaltyPoints}</div>
                  <div className="text-slate-300 text-sm">Points</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar */}
          <div className="lg:w-1/4">
            <div className="sticky top-24 space-y-6">
              {/* Navigation Tabs */}
              <div className="bg-white rounded-2xl border border-slate-200 p-4">
                <nav className="space-y-2">
                  {tabs.map((tab) => {
                    const Icon = tab.icon
                    const isActive = activeTab === tab.id
                    return (
                      <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id)}
                        className={`w-full flex items-center justify-between p-3 rounded-xl transition-all duration-300 ${
                          isActive
                            ? 'bg-gradient-to-r ' + tab.color + ' text-white shadow-lg'
                            : 'text-slate-700 hover:bg-slate-50'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <Icon className="w-5 h-5" />
                          <span className="font-medium">{tab.name}</span>
                        </div>
                        {isActive && <ChevronRight className="w-4 h-4" />}
                      </button>
                    )
                  })}
                </nav>
              </div>

              {/* Achievements */}
              <div className="bg-white rounded-2xl border border-slate-200 p-6">
                <h3 className="font-bold text-slate-900 mb-4 flex items-center gap-2">
                  <TrendingUp className="w-5 h-5" />
                  Achievements
                </h3>
                <div className="space-y-3">
                  {achievements.map((achievement, index) => {
                    const Icon = achievement.icon
                    return (
                      <div key={index} className="flex items-center gap-3 p-3 bg-slate-50 rounded-lg">
                        <Icon className={`w-5 h-5 ${achievement.color}`} />
                        <span className="text-sm text-slate-700">{achievement.label}</span>
                      </div>
                    )
                  })}
                </div>
              </div>

              {/* Quick Actions */}
              <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl border border-blue-200 p-6">
                <h3 className="font-bold text-slate-900 mb-4">Quick Actions</h3>
                <div className="space-y-3">
                  <button className="w-full flex items-center gap-3 p-3 bg-white rounded-xl border border-slate-200 hover:border-blue-300 hover:shadow-sm transition-all">
                    <CreditCard className="w-5 h-5 text-slate-600" />
                    <span className="text-sm font-medium text-slate-700">Payment Methods</span>
                  </button>
                  <button className="w-full flex items-center gap-3 p-3 bg-white rounded-xl border border-slate-200 hover:border-blue-300 hover:shadow-sm transition-all">
                    <Bell className="w-5 h-5 text-slate-600" />
                    <span className="text-sm font-medium text-slate-700">Notifications</span>
                  </button>
                  <button className="w-full flex items-center gap-3 p-3 bg-white rounded-xl border border-slate-200 hover:border-blue-300 hover:shadow-sm transition-all">
                    <Globe className="w-5 h-5 text-slate-600" />
                    <span className="text-sm font-medium text-slate-700">Language</span>
                  </button>
                </div>
              </div>

              {/* Logout Button */}
              <button
                onClick={handleLogout}
                className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-white text-slate-700 font-semibold rounded-xl border border-slate-200 hover:border-red-200 hover:bg-red-50 hover:text-red-600 transition-all"
              >
                <LogOut className="w-5 h-5" />
                Sign Out
              </button>
            </div>
          </div>

          {/* Main Content Area */}
          <div className="lg:w-3/4">
            {/* Tab Content */}
            <div className="bg-white rounded-2xl border border-slate-200">
              {/* Tab Header */}
              <div className="border-b border-slate-200 p-6">
                <div className="flex items-center gap-3">
                  {tabs.find(tab => tab.id === activeTab)?.icon && 
                    React.createElement(tabs.find(tab => tab.id === activeTab).icon, {
                      className: "w-6 h-6 text-blue-500"
                    })
                  }
                  <h2 className="text-xl font-bold text-slate-900">
                    {tabs.find(tab => tab.id === activeTab)?.name || 'Profile'}
                  </h2>
                </div>
              </div>

              {/* Tab Content */}
              <div className="p-6">
                {activeTab === 'profile' && <ProfileInfo user={user} />}
                {activeTab === 'orders' && <MyOrders user={user} />}
                {activeTab === 'security' && <SecuritySettings user={user} />}
                {activeTab === 'preferences' && (
                  <div className="text-center py-12">
                    <div className="w-16 h-16 bg-slate-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                      <Settings className="w-8 h-8 text-slate-400" />
                    </div>
                    <h3 className="text-xl font-semibold text-slate-900 mb-2">Preferences</h3>
                    <p className="text-slate-600">Coming soon</p>
                  </div>
                )}
              </div>
            </div>

            {/* Additional Info */}
            <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-6 border border-blue-200">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center">
                    <MapPin className="w-5 h-5 text-blue-500" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-slate-900">Default Address</h3>
                    <p className="text-sm text-slate-600">Manage shipping addresses</p>
                  </div>
                </div>
                <button className="text-blue-500 hover:text-blue-600 font-medium text-sm">
                  View Addresses →
                </button>
              </div>

              <div className="bg-gradient-to-br from-emerald-50 to-green-50 rounded-2xl p-6 border border-emerald-200">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center">
                    <CreditCard className="w-5 h-5 text-emerald-500" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-slate-900">Payment Methods</h3>
                    <p className="text-sm text-slate-600">2 cards saved</p>
                  </div>
                </div>
                <button className="text-emerald-500 hover:text-emerald-600 font-medium text-sm">
                  Manage Payments →
                </button>
              </div>

              <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-6 border border-purple-200">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center">
                    <Bell className="w-5 h-5 text-purple-500" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-slate-900">Notifications</h3>
                    <p className="text-sm text-slate-600">Customize alerts</p>
                  </div>
                </div>
                <button className="text-purple-500 hover:text-purple-600 font-medium text-sm">
                  Configure →
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Stats */}
      <div className="bg-gradient-to-br from-slate-900 to-slate-800 mt-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center">
            <h3 className="text-xl font-bold text-white mb-6">Account Overview</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-white mb-2">{stats.totalOrders}</div>
                <div className="text-slate-300">Orders Placed</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-white mb-2">{formatCurrency(stats.totalSpent)}</div>
                <div className="text-slate-300">Lifetime Value</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-white mb-2">{stats.loyaltyPoints}</div>
                <div className="text-slate-300">Loyalty Points</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-white mb-2">24</div>
                <div className="text-slate-300">Support Tickets</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Profile