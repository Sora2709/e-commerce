import React, { useEffect } from 'react'
import { BrowserRouter as Router, Routes, Route, useLocation, useNavigate } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import { CartProvider } from './context/CartContext'
import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'
import Home from './pages/Home'
import Products from './pages/Products'
import ProductDetail from './components/Products/ProductDetail'
import Cart from './components/Products/Cart'
import Checkout from './pages/Checkout'
import Login from './pages/Login'
import Register from './pages/Register'
import Profile from './pages/Profile'
import AdminDashboard from './pages/AdminDashboard'
import OrderSuccess from './components/Products/OrderSuccess'
import UserOrders from './components/Products/UserOrders'
import ProtectedRoute from './components/ProtectedRoute'
import { Toaster } from 'react-hot-toast'
import About from './pages/About'
import Categories from './pages/Categories'
import Contact from './pages/Contact'
import FAQ from './pages/FAQ';
import ShippingInfo from './pages/ShippingInfo';
import ReturnsExchanges from './pages/ReturnsExchanges';
import TrackOrder from './pages/TrackOrder';
import Careers from './pages/Careers';
import Press from './pages/Press';
import Sustainability from './pages/Sustainability';
import AffiliateProgram from './pages/AffiliateProgram';
import TermsOfService from './pages/TermsOfService';
import PrivacyPolicy from './pages/PrivacyPolicy';
import CookiePolicy from './pages/CookiePolicy';
import DataRequest from './pages/DataRequest';
import ForgotPassword from './pages/ForgotPassword';
import HelpCenter from './pages/HelpCenter';
import './index.css'

// ScrollToTop Component (moved inside Router context)
const ScrollToTop = () => {
  const { pathname } = useLocation()

  useEffect(() => {
    const isInitialLoad = sessionStorage.getItem('hasLoaded') === null
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: isInitialLoad ? 'instant' : 'smooth'
    })
    if (!isInitialLoad) sessionStorage.setItem('hasLoaded', 'true')
  }, [pathname])

  return null
}

// Modern Page Transition Wrapper
const PageTransition = ({ children }) => {
  const location = useLocation()
  const [displayLocation, setDisplayLocation] = React.useState(location)
  const [transitionStage, setTransitionStage] = React.useState("fadeIn")

  React.useEffect(() => {
    if (location !== displayLocation) {
      setTransitionStage("fadeOut")
      const timer = setTimeout(() => {
        setTransitionStage("fadeIn")
        setDisplayLocation(location)
      }, 150)
      return () => clearTimeout(timer)
    }
  }, [location, displayLocation])

  return (
    <div className={`page-transition ${transitionStage}`}>
      {children}
    </div>
  )
}

// Enhanced Not Found Component
function NotFound() {
  const navigate = useNavigate()
  
  return (
    <div className="min-h-[calc(100vh-80px)] flex items-center justify-center bg-gradient-to-b from-gray-50 to-white">
      <div className="text-center px-6 py-12 max-w-md">
        <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-gradient-to-br from-gray-100 to-gray-50 border border-gray-200 mb-8">
          <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
        <h1 className="text-5xl font-bold text-gray-900 mb-3 tracking-tight">404</h1>
        <p className="text-gray-500 text-lg mb-2">Page not found</p>
        <p className="text-gray-400 mb-8 max-w-xs mx-auto">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <button
            onClick={() => navigate(-1)}
            className="px-5 py-2.5 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-all duration-200 font-medium"
          >
            Go Back
          </button>
          <button
            onClick={() => navigate('/')}
            className="px-5 py-2.5 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition-all duration-200 font-medium shadow-sm hover:shadow"
          >
            Go Home
          </button>
        </div>
      </div>
    </div>
  )
}

// Main App Layout Component
const AppLayout = () => {
  return (
    <div className="min-h-screen bg-white antialiased">
      <ScrollToTop />
      <Navbar />
      <main className="flex-grow">
        <PageTransition>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/products" element={<Products />} />
            <Route path="/product/:id" element={<ProductDetail />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/order-success" element={<OrderSuccess />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/categories" element={<Categories />} />
            <Route path="/faq" element={<FAQ />} />
            <Route path="/shipping" element={<ShippingInfo />} />
            <Route path="/returns" element={<ReturnsExchanges />} />
            <Route path="/track-order" element={<TrackOrder />} />
            <Route path="/careers" element={<Careers />} />
            <Route path="/press" element={<Press />} />
            <Route path="/sustainability" element={<Sustainability />} />
            <Route path="/affiliate" element={<AffiliateProgram />} />
            <Route path="/terms" element={<TermsOfService />} />
            <Route path="/privacy" element={<PrivacyPolicy />} />
            <Route path="/cookie-policy" element={<CookiePolicy />} />
            <Route path="/data-request" element={<DataRequest />} />
            <Route path="/forgot-password" element={<ForgotPassword />} />
            <Route path="/help" element={<HelpCenter />} />
            <Route path="/support" element={<HelpCenter />} />
            <Route
              path="/checkout"
              element={
                <ProtectedRoute>
                  <Checkout />
                </ProtectedRoute>
              }
            />
            <Route
              path="/profile"
              element={
                <ProtectedRoute>
                  <Profile />
                </ProtectedRoute>
              }
            />
            <Route
              path="/orders"
              element={
                <ProtectedRoute>
                  <UserOrders />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/*"
              element={
                <ProtectedRoute adminOnly={true}>
                  <AdminDashboard />
                </ProtectedRoute>
              }
            />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </PageTransition>
      </main>
      <Footer />
      <Toaster 
        position="top-right"
        toastOptions={{
          duration: 4000,
          style: {
            background: '#1a1a1a',
            color: '#fff',
            backdropFilter: 'blur(10px)',
            borderRadius: '8px',
            padding: '12px 16px',
            fontSize: '14px',
            fontWeight: 500,
            border: '1px solid rgba(255, 255, 255, 0.1)',
            boxShadow: '0 8px 32px rgba(0, 0, 0, 0.12)',
          },
          success: {
            duration: 3000,
            iconTheme: {
              primary: '#10b981',
              secondary: '#fff',
            },
          },
          error: {
            duration: 5000,
            iconTheme: {
              primary: '#ef4444',
              secondary: '#fff',
            },
          },
        }}
      />
    </div>
  )
}

// Main App Component
function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <Router future={{
          v7_startTransition: true,
          v7_relativeSplatPath: true,
        }}>
          <AppLayout />
        </Router>
      </CartProvider>
    </AuthProvider>
  )
}

export default App