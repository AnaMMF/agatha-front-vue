<script setup>
import { ref, onMounted, computed } from 'vue'
import { useStoriesStore } from '@/stores/stories'
import { useRouter } from 'vue-router'

const router = useRouter()
const storiesStore = useStoriesStore()

const search = ref('')
const loading = ref(true)

onMounted(async () => {
  await storiesStore.fetchStories()
  loading.value = false
})

const filteredStories = computed(() => {
  const query = search.value.toLowerCase()
  return storiesStore.stories.filter(story =>
    story.Title?.toLowerCase().includes(query) ||
    story.Content?.toLowerCase().includes(query)
  )
})

async function deleteStory(storyToken) {
  if (confirm('¿Seguro que quieres eliminar esta historia?')) {
    const res = await storiesStore.deleteStory(storyToken)
    if (res.success) await storiesStore.fetchStories()
    else alert('Error al eliminar la historia.')
  }
}

function editStory(storyToken) {
  router.push(`/story/${storyToken}`)
}

/** Recorta el contenido a ~20 palabras */
function snippet(text) {
  if (!text) return ''
  const words = text.trim().split(/\s+/)
  return words.length > 20 ? words.slice(0, 20).join(' ') + '...' : text
}
</script>

<template>
  
    <div class="max-w-4xl mx-auto px-4 py-8 text-white">

      <!-- Header + Search -->
      <div class="flex justify-between items-center mb-6">
        <h1 class="text-3xl font-bold">Mis Historias</h1>

        <input
          v-model="search"
          type="text"
          placeholder="Buscar..."
          class="px-4 py-2 rounded-md bg-gray-800 border border-gray-700 text-gray-200 focus:ring-2 focus:ring-indigo-500"
        />
      </div>

      <!-- Loading -->
      <div v-if="loading" class="text-center text-gray-400 py-10">
        Cargando historias...
      </div>

      <!-- Listado -->
      <div v-else>

        <!-- Si hay historias -->
        <ul v-if="filteredStories.length" role="list" class="divide-y divide-white/5">

          <li
            v-for="story in filteredStories"
            :key="story.Token"
            class="flex justify-between gap-x-6 py-5"
          >
            <!-- Columna izquierda -->
            <div
              class="min-w-0 flex-auto cursor-pointer"
              @click="editStory(story.Token)"
            >
              <p class="text-sm font-semibold text-white">
                {{ story.Title }}
              </p>

              <p class="mt-1 text-xs text-gray-400">
                {{ snippet(story.Content) }}
              </p>

              <p class="mt-1 text-xs text-gray-500">
                Palabra:
                <span class="text-gray-300">{{ story.Word }}</span>
                — Lugar:
                <span class="text-gray-300">{{ story.Place }}</span>
              </p>
            </div>

            <!-- Columna derecha botones -->
            <div class="hidden shrink-0 sm:flex sm:flex-col sm:items-end justify-between">

              <button
                @click="editStory(story.Token)"
                class="text-indigo-400 hover:text-indigo-300 text-sm font-medium"
              >
                Editar
              </button>

              <button
                @click="deleteStory(story.Token)"
                class="text-red-500 hover:text-red-400 text-sm font-medium mt-2"
              >
                Eliminar
              </button>

            </div>
          </li>

        </ul>

        <!-- Si no hay -->
        <div v-else class="text-center text-gray-500 py-10">
          No tienes historias aún.
        </div>

      </div>
    </div>
  
</template>
