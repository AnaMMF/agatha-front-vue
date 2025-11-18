<script setup>
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useStoriesStore } from '@/stores/stories'
import MainLayout from '@/views/MainLayout.vue'

const route = useRoute()
const router = useRouter()
const storiesStore = useStoriesStore()

const story = ref(null)
const editing = ref(false)
const message = ref('')
const loading = ref(true)

onMounted(async () => {
  message.value = ""
  const token = route.params.storyToken
  await storiesStore.fetchStory(token)
  story.value = storiesStore.currentStory
  loading.value = false
})

async function saveChanges() {
  message.value = ''

  if (!story.value.Content.trim()) {
    message.value = 'El contenido no puede estar vacío.'
    return
  }

  const payload = {
    storyToken: story.value.Token,
    title: story.value.Title,
    content: story.value.Content,
    user_id: story.value.UserId,
    word: story.value.Word,
    place: story.value.Place,
  }

  try {
    const res = await storiesStore.updateStory(payload)

    if (res.success) {
      message.value = 'Historia actualizada con éxito.'
      editing.value = false
    } else {
      message.value = 'Error: ' + (res.message || 'Error al actualizar.')
    }

  } catch (err) {
    console.error("Error desde API:", err)

    // mostrar error 422 del backend
    if (err.response && err.response.data && err.response.data.message) {
      message.value = "Error: " + err.response.data.message
    } else {
      message.value = "Error al actualizar."
    }
  }
}


async function deleteStory() {
  if (confirm('¿Seguro que quieres eliminar esta historia?')) {
    const res = await storiesStore.deleteStory(story.value.Token)
    if (res.success) {
      router.push('/stories')
    } else {
      message.value = 'Error al eliminar la historia.'
    }
  }
}
</script>

<template>
  <MainLayout>
    <div class="max-w-4xl mx-auto mt-10 bg-white shadow p-8 rounded-lg">

      <div v-if="loading" class="text-center text-gray-500 py-10 animate-pulse">
        Cargando historia...
      </div>

      <div v-else-if="story">
        <div v-if="!editing">
          <div class="flex justify-between items-center mb-4">
            <h1 class="text-3xl font-bold text-blue-700">{{ story.Title }}</h1>

            <div class="space-x-3">
              <button @click="editing = true" class="bg-yellow-500 text-white px-4 py-2 rounded hover:bg-yellow-600">
                ✏️ Editar
              </button>

              <button @click="deleteStory" class="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600">
                🗑️ Eliminar
              </button>
            </div>
          </div>

          <p class="text-gray-600 mb-4">
            <strong>Palabra:</strong> {{ story.Word }} |
            <strong>Lugar:</strong> {{ story.Place }}
          </p>

          <p class="whitespace-pre-line text-gray-800 leading-relaxed mb-6">
            {{ story.Content }}
          </p>

          <p class="text-xs text-gray-400">
            Creado: {{ story.created_at ?? '—' }} —
            Actualizado: {{ story.updated_at ?? '—' }}
          </p>
        </div>

        <!-- MODO EDICIÓN -->
        <div v-else>
          <label class="block text-sm font-medium text-gray-700 mb-1">Título</label>
          <input v-model="story.Title" class="border rounded-lg p-3 w-full mb-3" />

          <label class="block text-sm font-medium text-gray-700 mb-1">Contenido</label>
          <textarea v-model="story.Content" rows="10" class="border rounded-lg p-3 w-full"></textarea>

          <div class="flex justify-end mt-4 space-x-3">
            <button @click="saveChanges" class="bg-green-600 text-white px-5 py-2 rounded">
              💾 Guardar
            </button>
            <button @click="editing = false" class="bg-gray-400 text-white px-5 py-2 rounded">
              Cancelar
            </button>
          </div>
        </div>

        <p v-if="message" class="mt-4 text-center font-medium"
          :class="message.includes('éxito') ? 'text-green-600' : 'text-red-500'">
          {{ message }}
        </p>
      </div>

      <div v-else class="text-center text-gray-500 py-10">
        No se encontró la historia.
      </div>

    </div>
  </MainLayout>
</template>
