import { useEffect, useMemo, useState } from 'react'
import toast from 'react-hot-toast'
import { API_BASE_URL, TOKEN_STORAGE_KEY } from '../config/env'
import { loginSupervisor } from '../services/authApi'
import { setAuthToken } from '../services/http'
import AuthContext from './authContextValue'

function getStoredToken() {
  const token =
    localStorage.getItem(TOKEN_STORAGE_KEY) ??
    localStorage.getItem('token') ??
    localStorage.getItem('ucm_auth_token')

  if (token && !localStorage.getItem(TOKEN_STORAGE_KEY)) {
    localStorage.setItem(TOKEN_STORAGE_KEY, token)
  }

  return token
}

export function AuthProvider({ children }) {
  const [token, setToken] = useState(getStoredToken)
  const [user, setUser] = useState(null)
  const [isLoading, setIsLoading] = useState(false)

  useEffect(() => {
    if (token) {
      localStorage.setItem(TOKEN_STORAGE_KEY, token)
      setAuthToken(token)
    } else {
      localStorage.removeItem(TOKEN_STORAGE_KEY)
      localStorage.removeItem('token')
      localStorage.removeItem('ucm_auth_token')
      setAuthToken(null)
    }
  }, [token])

  const value = useMemo(
    () => ({
      token,
      user,
      isAuthenticated: Boolean(token),
      isLoading,
      async login(email, password) {
        setIsLoading(true)

        try {
          const response = await loginSupervisor(email, password)

          if (!response.token) {
            throw new Error('Login succeeded but no token was returned by API.')
          }

          localStorage.setItem(TOKEN_STORAGE_KEY, response.token)
          setAuthToken(response.token)
          setToken(response.token)
          setUser(response.user)
          toast.success('Welcome back, supervisor.')
          return true
        } catch (error) {
          const message =
            error?.response?.data?.message ??
            (error?.message === 'Network Error'
              ? `Network Error: Cannot reach API at ${API_BASE_URL}. Check your .env API URL and ensure backend/CORS are running.`
              : error?.message) ??
            'Login failed.'
          toast.error(message)
          return false
        } finally {
          setIsLoading(false)
        }
      },
      logout() {
        setToken(null)
        setUser(null)
        toast.success('You are logged out.')
      },
    }),
    [token, user, isLoading],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
