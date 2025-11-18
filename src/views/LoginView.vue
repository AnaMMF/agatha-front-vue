<script setup>
import { ref, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { login } from '../services/api.js'

const router = useRouter()
const route = useRoute()
const authStore = useAuthStore()

const email = ref('')
const password = ref('')
const message = ref('')
const isLoading = ref(false)



onMounted(() => {
  const params = new URLSearchParams(window.location.search)
  if (params.get('expired') === 'true') {
    message.value = 'Tu sesión ha expirado. Por favor, inicia sesión nuevamente.'
  }
})


async function handleLogin() {
  if (!email.value || !password.value) {
    message.value = 'Por favor, completa todos los campos'
    return
  }

  isLoading.value = true
  message.value = ''

  try {
    console.log('Intentando login con:', email.value)
    
    const data = await login(email.value, password.value)
    console.log('Data recibida:', data)
    
    if (!data) {
      message.value = 'Error: No se recibió respuesta del servidor'
      return
    }
    if (!data.success) {
      message.value = data.message || 'Credenciales incorrectas'
      return
    }
    if (!data.user) {
      message.value = 'Error: No se recibió información del usuario'
      return
    }

    //guardar datos de usuario y token
    authStore.setUser(data.user)
    authStore.setToken(data.token)
    console.log('Redirigiendo al dashboard...')
    
    router.push('/home')

  } catch (err) {
    console.error('ERROR CAPTURADO:', err)
    message.value = err.response?.data?.message || 'Error al iniciar sesión'
  } finally {
    isLoading.value = false
  }
}
</script>

<template>
  <div class="min-h-screen flex items-center justify-center bg-gray-800">
    <div class="bg-white p-8 rounded-lg shadow-md w-full max-w-md">
      <h2 class="text-2xl font-bold mb-6 text-center text-gray-800">Iniciar Sesión</h2>
      
      <form @submit.prevent="handleLogin" class="space-y-4">
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">Email</label>
          <input 
            v-model="email" 
            type="email"
            placeholder="yourname@example.com" 
            class="border border-gray-300 rounded-lg p-3 w-full focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            :disabled="isLoading"
          />
        </div>
        
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">Contraseña</label>
          <input 
            v-model="password" 
            type="password" 
            placeholder="••••••••" 
            class="border border-gray-300 rounded-lg p-3 w-full focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            :disabled="isLoading"
          />
        </div>
        
        <button 
          type="submit"
          :disabled="isLoading"
          class="bg-blue-500 text-white px-4 py-3 rounded-lg w-full font-semibold hover:bg-blue-600 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed"
        >
          {{ isLoading ? 'Iniciando sesión...' : 'Entrar' }}
        </button>
      </form>
      
      <!-- Mensaje de error o aviso -->
      <p 
        v-if="message" 
        :class="message.includes('Bienvenido') ? 'text-green-600' : 'text-red-500'"
        class="mt-4 text-center font-medium"
      >
        {{ message }}
      </p>
    </div>
  </div>
</template>
