<template>
  <div class="min-h-screen flex bg-gray-50 text-gray-900">
    <!-- Sidebar solo visible en rutas distintas a login o dashboard -->
    <Sidebar v-if="showSidebar" />

    <!-- Contenido principal -->
    <div class="flex-1">
      <nav class="p-4 bg-blue-600 text-white">
        <h1 class="text-lg font-semibold">Agatha Front</h1>
      </nav>

      <main class="p-4">
        <RouterView />
      </main>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import Sidebar from '@/components/Sidebar.vue'

const route = useRoute()

//ocultar el sidebar en login y dashboard
const showSidebar = computed(() => !['/login', '/dashboard'].includes(route.path))
</script>
