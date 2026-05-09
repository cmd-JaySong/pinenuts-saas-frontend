import http from './axios'

export interface LoginPayload {
  username: string
  password: string
}

export interface LoginResponse {
  token: string
  username: string
  role: string
}

export function login(payload: LoginPayload) {
  return http.post<{ code: number; message: string; data: LoginResponse }>(
    '/api/auth/login',
    payload
  )
}

export function register(payload: LoginPayload) {
  return http.post<{ code: number; message: string; data: string }>(
    '/api/auth/register',
    payload
  )
}
