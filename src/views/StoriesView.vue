<script setup>
import { ref, onMounted, computed } from 'vue'
import { useStoriesStore } from '@/stores/stories'
import MainLayout from '@/views/MainLayout.vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const storiesStore = useStoriesStore()

const search = ref('')
const loading = ref(true)

//Carga las historias al montar la vista
onMounted(async () => {
  await storiesStore.fetchStories()
  loading.value = false
})

//Buscar historias
const filteredStories = computed(() => {
  const query = search.value.toLowerCase()
  return storiesStore.stories.filter(story =>
    story.Title?.toLowerCase().includes(query) ||
    story.Content?.toLowerCase().includes(query)
  )
})

//Eliminar historia
async function deleteStory(storyToken) {
  if (confirm('¿Seguro que quieres eliminar esta historia?')) {
    const res = await storiesStore.deleteStory(storyToken)
    if (res.success) await storiesStore.fetchStories()
    else alert('Error al eliminar la historia.')
  }
}

//Editar historia
function editStory(storyToken) {
  router.push(`/story/${storyToken}`)
}
</script>

<template>
  <MainLayout>
    <div class="max-w-5xl mx-auto p-6 bg-white rounded-lg shadow">
      <div class="flex justify-between items-center mb-6">
        <h1 class="text-2xl font-bold text-gray-800">Mis Historias</h1>
        <input
          v-model="search"
          type="text"
          placeholder="Buscar historia..."
          class="border border-gray-300 rounded-lg px-4 py-2 w-64 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
      </div>

      <!--cargando-->
      <div v-if="loading" class="text-center text-gray-500 py-10 animate-pulse">
        Cargando historias...
      </div>

      <!--listar-->
      <div v-else>
        <div v-if="filteredStories.length" class="space-y-4">
          <div
            v-for="story in filteredStories"
            :key="story.Token"
            class="border border-gray-200 rounded-lg p-4 hover:shadow-md transition"
          >
            <div class="flex justify-between items-center">
              <div @click="editStory(story.Token)" class="cursor-pointer">
                <h2 class="text-lg font-semibold text-blue-700 hover:underline">{{ story.Title }}</h2>
                <p class="text-sm text-gray-600 mt-1 line-clamp-2">{{ story.Content }}</p>
                <p class="text-xs text-gray-400 mt-2">
                  Palabra: {{ story.Word }} — Lugar: {{ story.Place }}
                </p>
              </div>

              <button
                @click="deleteStory(story.Token)"
                class="text-red-600 hover:text-red-800 font-medium ml-4"
              >
                🗑️
              </button>
            </div>
          </div>
        </div>

        <!-- Estado vacío -->
        <div v-else class="text-center text-gray-500 py-10">
          No tienes historias aún.
        </div>
      </div>
    </div>
  </MainLayout>
</template>

<style scoped>
.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>
