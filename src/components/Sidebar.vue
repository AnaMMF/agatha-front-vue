<template>
  <aside class="w-64 bg-gray-800 text-white min-h-screen flex flex-col">
    <div class="p-6 text-2xl font-bold border-b border-gray-700">
      Agatha
    </div>

    <nav class="flex-1 p-4 space-y-2">
      <RouterLink
        to="/home"
        class="block px-4 py-2 rounded hover:bg-gray-700 transition"
        active-class="bg-gray-700"
      >
        Nueva historia
      </RouterLink>

      <RouterLink
        to="/stories"
        class="block px-4 py-2 rounded hover:bg-gray-700 transition"
        active-class="bg-gray-700"
      >
        Mis historias
      </RouterLink>

      <RouterLink
        to="/dashboard"
        class="block px-4 py-2 rounded hover:bg-gray-700 transition"
        active-class="bg-gray-700"
      >
        Mi perfil
      </RouterLink>
    </nav>

    <!--Itera sobre las historia y muestra las más recientes-->
    <div class="p-4 border-t border-gray-700">
      <p class="text-sm text-gray-400 mb-2">Últimas historias</p>
      <ul>
        <li
          v-for="story in lastStories"
          :key="story.Token"
          class="text-sm text-gray-300 truncate hover:text-white cursor-pointer"
          @click="$router.push(`/story/${story.Token}`)"
        >
          • {{ story.Title || 'Sin título' }}
        </li>
      </ul>
    </div>
    <div class="mt-auto pt-6 border-t border-blue-500">
        <button @click="logout" class="w-full bg-red-500 hover:bg-red-600 py-2 rounded mt-3">
          Cerrar sesión
        </button>
      </div>
  </aside>
</template>

<script setup>
import { computed, onMounted } from 'vue'
import { useStoriesStore } from '@/stores/stories'

const storiesStore = useStoriesStore()

onMounted(() => {
  if (!storiesStore.stories.length) storiesStore.fetchStories()
})

//Muestra las 5 últimas historias
const lastStories = computed(() =>
  storiesStore.stories.slice(-5).reverse()
)
</script>

<style scoped>
aside {
  position: fixed;
  top: 0;
  left: 0;
}
</style>
