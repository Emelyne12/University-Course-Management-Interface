import { LOGIN_ENDPOINT } from '../config/env'
import http from './http'

function extractToken(payload) {
  return (
    payload?.token ??
    payload?.accessToken ??
    payload?.jwt ??
    payload?.data?.token ??
    payload?.data?.accessToken ??
    null
  )
}

function extractUser(payload) {
  return payload?.user ?? payload?.data?.user ?? null
}

export async function loginSupervisor(email, password) {
  const response = await http.post(LOGIN_ENDPOINT, {
    email,
    password,
  })

  return {
    token: extractToken(response.data),
    user: extractUser(response.data),
    raw: response.data,
  }
}
