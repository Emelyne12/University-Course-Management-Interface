import { useEffect, useMemo, useState } from 'react'
import toast from 'react-hot-toast'
import { TOKEN_STORAGE_KEY } from '../config/env'
import { loginSupervisor } from '../services/authApi'
import AuthContext from './authContextValue'

function getStoredToken() {
  return localStorage.getItem(TOKEN_STORAGE_KEY)
}

export function AuthProvider({ children }) {
  const [token, setToken] = useState(getStoredToken)
  const [user, setUser] = useState(null)
  const [isLoading, setIsLoading] = useState(false)

  useEffect(() => {
    if (token) {
      localStorage.setItem(TOKEN_STORAGE_KEY, token)
    } else {
      localStorage.removeItem(TOKEN_STORAGE_KEY)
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

          setToken(response.token)
          setUser(response.user)
          toast.success('Welcome back, supervisor.')
          return true
        } catch (error) {
          const message =
            error?.response?.data?.message ?? error.message ?? 'Login failed.'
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
