import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import http from '@/api/axios'

export const useAuthStore = defineStore('auth', () => {
  const token = ref<string | null>(localStorage.getItem('token'))
  const username = ref<string | null>(null)
  const role = ref<string | null>(null)

  const isLoggedIn = computed(() => !!token.value)

  async function login(credentials: { username: string; password: string }) {
    const { data } = await http.post('/api/auth/login', credentials)
    token.value = data.data.token
    username.value = data.data.username
    role.value = data.data.role
    localStorage.setItem('token', data.data.token)
  }

  function logout() {
    token.value = null
    username.value = null
    role.value = null
    localStorage.removeItem('token')
  }

  return { token, username, role, isLoggedIn, login, logout }
})
