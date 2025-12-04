import React from 'react'
import { Navigate, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import LoadingSpinner from './admin/LoadingSpinner'

const ProtectedRoute = ({ children, adminOnly = false, redirectTo = "/" }) => {
  const { user, loading } = useAuth()
  const location = useLocation()

  // Show loading spinner while checking authentication
  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <LoadingSpinner />
      </div>
    )
  }

  // Redirect to login if not authenticated
  if (!user) {
    return <Navigate to="/login" state={{ from: location }} replace />
  }

  // Redirect if admin access required but user is not admin
  if (adminOnly && user.role !== 'admin') {
    // Optional: Show toast notification for unauthorized access
    console.warn('Unauthorized admin access attempt by user:', user.email)
    return <Navigate to={redirectTo} replace />
  }

  return children
}

export default ProtectedRoute