import { ref } from 'vue'

type User = {
  id: number
  nama: string
  email: string
  role?: string
  lokasi?: string
}

const stored = typeof localStorage !== 'undefined' ? localStorage.getItem('authUser') : null

export const currentUser = ref<User | null>(stored ? JSON.parse(stored) : null)
export const isAuthenticated = ref(!!currentUser.value)

export function loginUser(user: User) {
  currentUser.value = user
  isAuthenticated.value = true
  try {
    localStorage.setItem('authUser', JSON.stringify(user))
  } catch {}
}

export function logoutUser() {
  currentUser.value = null
  isAuthenticated.value = false
  try {
    localStorage.removeItem('authUser')
  } catch {}
}
