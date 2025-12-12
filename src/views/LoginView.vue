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
    const data = await login(email.value, password.value)

    if (!data?.success) {
      message.value = data?.message || 'Credenciales incorrectas'
      return
    }

    authStore.setUser(data.user)
    authStore.setToken(data.token)

    router.push('/home')

  } catch (err) {
    message.value = err.response?.data?.message || 'Error al iniciar sesión'
  } finally {
    isLoading.value = false
  }
}
</script>

<template>

  <div class="min-h-screen flex flex-col items-center justify-center bg-gray-900 px-4">
    <div class="flex flex-col items-center mb-6">
      <img src="/agatha_books_logo.svg" class="w-14 mb-3" />
      <h1 class="text-3xl font-bold text-white">Agatha</h1>
    </div>
    <div class="bg-gray-800 p-8 rounded-xl shadow-xl w-full max-w-md border border-gray-700">

      <h2 class="text-xl font-semibold mb-6 text-center text-gray-200">
        Iniciar sesión
      </h2>

      <!-- FORM -->
      <form @submit.prevent="handleLogin" class="space-y-5">

        <div>
          <label class="block text-sm font-medium text-gray-300 mb-1">Email</label>
          <input v-model="email" type="email" placeholder="tucorreo@example.com"
            class="w-full p-3 rounded-lg bg-gray-700 text-white border border-gray-600 focus:ring-2 focus:ring-indigo-500" />
        </div>

        <div>
          <label class="block text-sm font-medium text-gray-300 mb-1">Contraseña</label>
          <input v-model="password" type="password" placeholder="••••••••"
            class="w-full p-3 rounded-lg bg-gray-700 text-white border border-gray-600 focus:ring-2 focus:ring-indigo-500" />
        </div>

        <button type="submit" :disabled="isLoading"
          class="w-full bg-indigo-600 hover:bg-indigo-700 disabled:bg-gray-600 text-white font-semibold py-3 rounded-lg transition">
          {{ isLoading ? 'Iniciando...' : 'Entrar' }}
        </button>
      </form>

      <p v-if="message" class="mt-4 text-center font-medium"
        :class="message.includes('expirado') ? 'text-yellow-400' : 'text-red-400'">
        {{ message }}
      </p>

      <p class="mt-6 text-center text-gray-400">
        ¿No tienes cuenta?
        <router-link to="/register" class="text-indigo-400 hover:text-indigo-300 font-medium underline">
          Regístrate aquí
        </router-link>
      </p>

    </div>
  </div>
</template>
