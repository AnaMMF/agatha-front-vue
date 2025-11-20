<template>
  <div class="min-h-screen bg-gray-900 text-white">

    <!-- NAVBAR -->
    <nav class="bg-gray-800/60 backdrop-blur">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div class="flex h-16 items-center justify-between">

          <!-- Branding -->
          <div class="flex items-center gap-3">
            <img
              src="https://tailwindcss.com/plus-assets/img/logos/mark.svg?color=indigo&shade=500"
              class="size-8"
            />
            <span class="font-bold text-xl">Agatha</span>
          </div>

          <!-- Desktop Menu -->
          <div class="hidden md:block">
            <div class="flex space-x-4">

              <RouterLink
                to="/home"
                class="menu-link"
                active-class="menu-active"
              >
                Nueva historia
              </RouterLink>

              <RouterLink
                to="/stories"
                class="menu-link"
                active-class="menu-active"
              >
                Mis historias
              </RouterLink>

              <RouterLink
                to="/dashboard"
                class="menu-link"
                active-class="menu-active"
              >
                Perfil
              </RouterLink>

            </div>
          </div>

          <!-- User + Logout -->
          <div class="hidden md:flex items-center gap-4">
            <span class="text-gray-300">{{ user?.name }}</span>

            <button
              @click="logout"
              class="px-3 py-1 bg-red-600 hover:bg-red-700 rounded text-sm"
            >
              Cerrar sesión
            </button>
          </div>

          <!-- Mobile button -->
          <button
            @click="mobileOpen = !mobileOpen"
            class="md:hidden p-2 text-gray-300 hover:text-white"
          >
            <svg v-if="!mobileOpen" class="w-6 h-6" fill="none" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"
                d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
            </svg>
            <svg v-else class="w-6 h-6" fill="none" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"
                d="M6 18 18 6m-12 0 12 12" />
            </svg>
          </button>

        </div>
      </div>

      <!-- Mobile Menu -->
      <div v-if="mobileOpen" class="md:hidden px-4 pb-3 space-y-1 bg-gray-800/80">

        <RouterLink
          to="/home"
          class="mobile-link"
          active-class="mobile-active"
          @click="closeMobile"
        >
          Nueva historia
        </RouterLink>

        <RouterLink
          to="/stories"
          class="mobile-link"
          active-class="mobile-active"
          @click="closeMobile"
        >
          Mis historias
        </RouterLink>

        <RouterLink
          to="/dashboard"
          class="mobile-link"
          active-class="mobile-active"
          @click="closeMobile"
        >
          Perfil
        </RouterLink>

        <button
          @click="logout"
          class="block w-full text-left px-3 py-2 rounded-md text-red-400 hover:bg-white/5"
        >
          Cerrar sesión
        </button>
      </div>

    </nav>

    <!-- CONTENT -->
    <main class="mx-auto max-w-5xl p-6">
      <slot />
    </main>

  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { RouterLink, useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

const authStore = useAuthStore()
const router = useRouter()

const user = computed(() => authStore.user)

const mobileOpen = ref(false)

function closeMobile() {
  mobileOpen.value = false
}

function logout() {
  authStore.logout()
  router.push('/login')
  closeMobile()
}
</script>

<style scoped>
.menu-link {
  @apply px-3 py-2 rounded-md text-sm font-medium text-gray-300 hover:bg-gray-700 hover:text-white transition;
}
.menu-active {
  @apply bg-gray-950/60 text-white;
}

.mobile-link {
  @apply block px-3 py-2 rounded-md text-base font-medium text-gray-300 hover:bg-white/10 hover:text-white;
}
.mobile-active {
  @apply bg-gray-900/40 text-white;
}
</style>
