import axios from 'axios'
import { API_BASE_URL, TOKEN_STORAGE_KEY } from '../config/env'

const LEGACY_TOKEN_KEYS = ['token', 'ucm_auth_token']

function readStoredToken() {
  const primary = localStorage.getItem(TOKEN_STORAGE_KEY)
  if (primary) return primary

  for (const key of LEGACY_TOKEN_KEYS) {
    const token = localStorage.getItem(key)
    if (token) {
      return token
    }
  }

  return null
}

const http = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

export function setAuthToken(token) {
  if (token) {
    http.defaults.headers.common.Authorization = `Bearer ${token}`
  } else {
    delete http.defaults.headers.common.Authorization
  }
}

http.interceptors.request.use((config) => {
  const token = readStoredToken()

  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  } else if (config.headers?.Authorization) {
    delete config.headers.Authorization
  }

  return config
})

export default http
