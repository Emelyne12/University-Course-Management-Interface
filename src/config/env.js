const rawBaseUrl =
  import.meta.env.VITE_API_BASE_URL ??
  'https://student-management-system-backend.up.railway.app'

// Normalize trailing slashes to avoid accidental double slashes in requests.
const API_BASE_URL = rawBaseUrl.replace(/\/+$/, '')
const LOGIN_ENDPOINT = import.meta.env.VITE_AUTH_LOGIN_ENDPOINT ?? '/api/auth/login'
const COURSES_ENDPOINT = import.meta.env.VITE_COURSES_ENDPOINT ?? '/api/courses'
const TOKEN_STORAGE_KEY = import.meta.env.VITE_AUTH_TOKEN_STORAGE_KEY ?? 'token'

export { API_BASE_URL, LOGIN_ENDPOINT, COURSES_ENDPOINT, TOKEN_STORAGE_KEY }
