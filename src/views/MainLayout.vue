<template>
  <div class="flex min-h-screen bg-gray-100">
    <!-- Sidebar -->
    <aside class="w-64 bg-blue-700 text-white flex flex-col p-6">
      <h1 class="text-2xl font-bold mb-8">Agatha</h1>

      <nav class="flex flex-col space-y-3">
        <RouterLink to="/home" class="hover:bg-blue-600 p-2 rounded transition">Nueva historia</RouterLink>
        <RouterLink to="/stories" class="hover:bg-blue-600 p-2 rounded transition">Mis historias</RouterLink>
        <RouterLink to="/dashboard" class="hover:bg-blue-600 p-2 rounded transition">Perfil</RouterLink>
      </nav>

      <div class="mt-auto pt-6 border-t border-blue-500">
        <button @click="logout" class="w-full bg-red-500 hover:bg-red-600 py-2 rounded mt-3">
          Cerrar sesión
        </button>
      </div>
    </aside>

    <!-- Contenido principal -->
    <main class="flex-1 p-10 overflow-y-auto">
      <slot />
    </main>
  </div>
</template>

<script setup>
import { useAuthStore } from '@/stores/auth'
import { useRouter, RouterLink } from 'vue-router'

const authStore = useAuthStore()
const router = useRouter()

function logout() {
  authStore.logout()
  router.push('/login')
}
</script>
