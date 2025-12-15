<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { register } from '@/services/api.js'

const router = useRouter()
const authStore = useAuthStore()

const name = ref('')
const email = ref('')
const password = ref('')
const password_confirmation = ref('')

const message = ref('')
const isLoading = ref(false)

async function handleRegister() {
    message.value = ''

    if (!name.value || !email.value || !password.value || !password_confirmation.value) {
        message.value = "Por favor, completa todos los campos."
        return
    }

    if (password.value !== password_confirmation.value) {
        message.value = "Las contraseñas no coinciden."
        return
    }

    isLoading.value = true

    try {
        const data = await register({
            name: name.value,
            email: email.value,
            password: password.value,
            password_confirmation: password_confirmation.value,
        })

        if (!data?.success) {
            message.value = data?.message || "No se pudo registrar el usuario."
            return
        }

        authStore.setUser(data.user)
        authStore.setToken(data.token)

        router.push('/home')

    } catch (err) {
        message.value = err.response?.data?.message || "Error al registrar usuario."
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

            <h2 class="text-2xl font-bold mb-6 text-center text-white">
                Crear una cuenta
            </h2>

            <form @submit.prevent="handleRegister" class="space-y-5">

                <div>
                    <label class="block text-sm font-medium text-gray-300 mb-1">Nombre</label>
                    <input v-model="name" type="text"
                        class="w-full p-3 rounded-lg bg-gray-700 text-white border border-gray-600 focus:ring-2 focus:ring-indigo-500" />
                </div>

                <div>
                    <label class="block text-sm font-medium text-gray-300 mb-1">Email</label>
                    <input v-model="email" type="email"
                        class="w-full p-3 rounded-lg bg-gray-700 text-white border border-gray-600 focus:ring-2 focus:ring-indigo-500" />
                </div>

                <div>
                    <label class="block text-sm font-medium text-gray-300 mb-1">Contraseña</label>
                    <input v-model="password" type="password"
                        class="w-full p-3 rounded-lg bg-gray-700 text-white border border-gray-600 focus:ring-2 focus:ring-indigo-500" />
                </div>

                <div>
                    <label class="block text-sm font-medium text-gray-300 mb-1">Confirmar contraseña</label>
                    <input v-model="password_confirmation" type="password"
                        class="w-full p-3 rounded-lg bg-gray-700 text-white border border-gray-600 focus:ring-2 focus:ring-indigo-500" />
                </div>

                <button type="submit" :disabled="isLoading"
                    class="w-full bg-indigo-600 hover:bg-indigo-700 disabled:bg-gray-600 text-white font-semibold py-3 rounded-lg transition">
                    {{ isLoading ? "Creando cuenta..." : "Registrarme" }}
                </button>
            </form>

            <p v-if="message" class="mt-4 text-center text-red-400">
                {{ message }}
            </p>

            <p class="mt-6 text-gray-400 text-center">
                ¿Ya tienes cuenta?
                <router-link class="text-indigo-400 underline" to="/login">Inicia sesión</router-link>
            </p>

        </div>
    </div>
</template>
