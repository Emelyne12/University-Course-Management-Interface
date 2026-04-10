const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:3000'
const LOGIN_ENDPOINT = import.meta.env.VITE_AUTH_LOGIN_ENDPOINT ?? '/auth/login'
const COURSES_ENDPOINT = import.meta.env.VITE_COURSES_ENDPOINT ?? '/courses'
const TOKEN_STORAGE_KEY =
  import.meta.env.VITE_AUTH_TOKEN_STORAGE_KEY ?? 'ucm_auth_token'

export { API_BASE_URL, LOGIN_ENDPOINT, COURSES_ENDPOINT, TOKEN_STORAGE_KEY }
