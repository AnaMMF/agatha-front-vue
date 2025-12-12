import { defineStore } from 'pinia'
import axios from 'axios'
import router from '@/router'
import { getUser, updateUser } from '@/services/api'

export const useAuthStore = defineStore('auth', {
  state: () => ({
    user: null,
    token: localStorage.getItem('token') || null,
    sessionExpired: false,
  }),

  actions: {
    //configura axios automaticamente si ya hay token guardado
    initializeAuth() {
      if (this.token) {
        axios.defaults.headers.common['Authorization'] = `Bearer ${this.token}`
      }
    },

    //guarda usuario
    setUser(user) {
      this.user = user
    },

    //guarda token y lo aplica en axios
    setToken(token) {
      this.token = token
      localStorage.setItem('token', token)
      axios.defaults.headers.common['Authorization'] = `Bearer ${token}`
    },

    //pilla los datos del usuario autenticado
    async fetchUser() {
      try {
        const res = await axios.get('http://agatha-api.test/api/me', {
          headers: { Authorization: `Bearer ${this.token}` },
        })

        if (res.data?.success) {
          this.user = res.data.user
          this.sessionExpired = false
        } else {
          this.logout()
          router.push('/login')
        }
      } catch (err) {
        console.error('Error al obtener usuario:', err)

        if (err.response?.status === 401) {
          this.sessionExpired = true
          this.logout()
          router.push({
            path: '/login',
            query: { expired: 'true' } //pasa al login el valor true para que se muestre un mensaje de sesion expirada
          })
        }
      }
    },

    //actualiza datos del usuario
    async updateUserInfo(payload) {
      try {
        const res = await updateUser(payload)
        this.user = res.user
        return {
          success: true,
          user: res.user
        }
      } catch (err) {
        return {
          success: false,
          message: err.response?.data?.message || 'Error al actualizar usuario',
          errors: err.response?.data?.errors || null
        }
      }
    },

    //logput para limpiar sesion completamente
    logout() {
      this.user = null
      this.token = null
      localStorage.removeItem('token')
      delete axios.defaults.headers.common['Authorization']
    },
  },
})

