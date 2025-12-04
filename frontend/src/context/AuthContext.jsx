import React, { createContext, useContext, useReducer, useEffect, useCallback } from 'react'
import { authService } from '../services/authService'

const AuthContext = createContext()

const authReducer = (state, action) => {
  switch (action.type) {
    case 'AUTH_START':
      return { ...state, loading: true, error: null }
    case 'AUTH_SUCCESS':
      return { ...state, loading: false, user: action.payload, error: null }
    case 'AUTH_FAILURE':
      return { ...state, loading: false, user: null, error: action.payload }
    case 'LOGOUT':
      return { ...state, user: null, error: null }
    case 'CLEAR_ERROR':
      return { ...state, error: null }
    case 'UPDATE_USER':
      return { ...state, user: { ...state.user, ...action.payload } }
    case 'UPLOAD_AVATAR_START':
      return { ...state, uploadingAvatar: true }
    case 'UPLOAD_AVATAR_SUCCESS':
      return { 
        ...state, 
        uploadingAvatar: false, 
        user: { ...state.user, ...action.payload } 
      }
    case 'UPLOAD_AVATAR_FAILURE':
      return { ...state, uploadingAvatar: false, error: action.payload }
    case 'UPDATE_PASSWORD_START':
      return { ...state, updatingPassword: true, error: null }
    case 'UPDATE_PASSWORD_SUCCESS':
      return { ...state, updatingPassword: false }
    case 'UPDATE_PASSWORD_FAILURE':
      return { ...state, updatingPassword: false, error: action.payload }
    default:
      return state
  }
}

const initialState = {
  user: null,
  loading: false,
  uploadingAvatar: false,
  updatingPassword: false,
  error: null,
}

export const AuthProvider = ({ children }) => {
  const [state, dispatch] = useReducer(authReducer, initialState)

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem('user'))
    if (user) {
      dispatch({ type: 'AUTH_SUCCESS', payload: user })
    }
  }, [])

  const login = async (email, password) => {
    dispatch({ type: 'AUTH_START' })
    try {
      const user = await authService.login(email, password)
      dispatch({ type: 'AUTH_SUCCESS', payload: user })
      localStorage.setItem('user', JSON.stringify(user))
      return { success: true }
    } catch (error) {
      dispatch({ type: 'AUTH_FAILURE', payload: error.message })
      return { success: false, error: error.message }
    }
  }

  const register = async (userData) => {
    dispatch({ type: 'AUTH_START' })
    try {
      const user = await authService.register(userData)
      dispatch({ type: 'AUTH_SUCCESS', payload: user })
      localStorage.setItem('user', JSON.stringify(user))
      return { success: true }
    } catch (error) {
      dispatch({ type: 'AUTH_FAILURE', payload: error.message })
      return { success: false, error: error.message }
    }
  }

  const logout = () => {
    dispatch({ type: 'LOGOUT' })
    localStorage.removeItem('user')
  }

  const updateProfile = async (userData) => {
    try {
      const updatedUser = await authService.updateProfile(userData, state.user.token)
      dispatch({ type: 'UPDATE_USER', payload: updatedUser })
      const newUserData = { ...state.user, ...updatedUser }
      localStorage.setItem('user', JSON.stringify(newUserData))
      return { success: true }
    } catch (error) {
      return { success: false, error: error.message }
    }
  }

  const uploadAvatar = async (file) => {
    dispatch({ type: 'UPLOAD_AVATAR_START' })
    try {
      const formData = new FormData()
      formData.append('avatar', file)

      const updatedUser = await authService.uploadAvatar(formData, state.user.token)
      
      dispatch({ type: 'UPLOAD_AVATAR_SUCCESS', payload: updatedUser })
      
      // Update localStorage
      const newUserData = { ...state.user, ...updatedUser }
      localStorage.setItem('user', JSON.stringify(newUserData))
      
      return { success: true }
    } catch (error) {
      dispatch({ type: 'UPLOAD_AVATAR_FAILURE', payload: error.message })
      return { success: false, error: error.message }
    }
  }

  // ADD THIS NEW FUNCTION - Update Password
  const updatePassword = async (passwordData) => {
    dispatch({ type: 'UPDATE_PASSWORD_START' })
    try {
      const result = await authService.updatePassword(passwordData, state.user.token)
      
      dispatch({ type: 'UPDATE_PASSWORD_SUCCESS' })
      return { success: true }
    } catch (error) {
      dispatch({ type: 'UPDATE_PASSWORD_FAILURE', payload: error.message })
      return { success: false, error: error.message }
    }
  }

  const clearError = useCallback(() => {
    dispatch({ type: 'CLEAR_ERROR' })
  }, [])

  return (
    <AuthContext.Provider
      value={{
        ...state,
        login,
        register,
        logout,
        updateProfile,
        uploadAvatar,
        updatePassword, // ADD THIS
        clearError,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}