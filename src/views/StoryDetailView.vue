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
  await storiesStore.fetchStory(route.params.storyToken)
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
    created_at: story.value.Created,
    updated_at: story.value.Updated,
  }

  try {
    const res = await storiesStore.updateStory(payload)

    if (res.success) {
      message.value = 'Historia actualizada con éxito.'
      editing.value = false
    } else {
      message.value = res.message || 'Error al actualizar.'
    }
  } catch (err) {
    message.value = err.response?.data?.message || 'Error al actualizar.'
  }
}

async function deleteStory() {
  if (confirm('¿Seguro que quieres eliminar esta historia?')) {
    const res = await storiesStore.deleteStory(story.value.Token)
    if (res.success) router.push('/stories')
    else message.value = 'Error al eliminar la historia.'
  }
}

function formatDate(dateString) {
  return new Date(dateString).toLocaleDateString('es-ES', {
    year: 'numeric',
    month: 'numeric',
    day: 'numeric'
  })
}

</script>

<template>
    <div class="max-w-4xl mx-auto mt-10 bg-gray-800 border border-gray-700 text-white shadow rounded-xl p-8">

      <div v-if="loading" class="text-center text-gray-400 py-10">
        Cargando historia...
      </div>

      <div v-else-if="story">

        <!-- Vista normal -->
        <div v-if="!editing">
          <div class="flex justify-between items-start mb-6">

            <h1 class="text-3xl font-bold text-indigo-300">
              {{ story.Title }}
            </h1>

            <div class="space-x-3">
              <button
                @click="editing = true"
                class="px-4 py-2 rounded bg-indigo-600 hover:bg-indigo-700 text-white"
              >
                Editar
              </button>

              <button
                @click="deleteStory"
                class="px-4 py-2 rounded bg-red-600 hover:bg-red-700 text-white"
              >
                Eliminar
              </button>
            </div>
          </div>

          <p class="text-sm text-gray-400 mb-4">
            <span class="text-gray-300">Palabra:</span> {{ story.Word }} &nbsp;|&nbsp;
            <span class="text-gray-300">Lugar:</span> {{ story.Place }}
          </p>

          <p class="whitespace-pre-line leading-relaxed text-gray-200 mb-8">
            {{ story.Content }}
          </p>

          <p class="text-xs text-gray-500">
            Creado: {{ formatDate(story.Created) ?? '—' }} — Actualizado: {{ formatDate(story.Updated) ?? '—' }}
          </p>
        </div>

        <!-- Modo edición -->
        <div v-else>
          <label class="block text-sm font-medium text-gray-300">Título</label>
          <input
            v-model="story.Title"
            class="w-full p-3 rounded bg-gray-700 border border-gray-600 text-white mt-1 mb-4"
          />

          <label class="block text-sm font-medium text-gray-300">Contenido</label>
          <textarea
            v-model="story.Content"
            rows="10"
            class="w-full p-3 rounded bg-gray-700 border border-gray-600 text-white mt-1"
          ></textarea>

          <div class="flex justify-end space-x-3 mt-6">
            <button
              @click="saveChanges"
              class="px-5 py-2 rounded bg-green-600 hover:bg-green-700 text-white"
            >
              Guardar
            </button>

            <button
              @click="editing = false"
              class="px-5 py-2 rounded bg-gray-600 hover:bg-gray-700 text-white"
            >
              Cancelar
            </button>
          </div>
        </div>

        <p
          v-if="message"
          class="mt-6 text-center font-medium"
          :class="message.includes('éxito') ? 'text-green-400' : 'text-red-400'"
        >
          {{ message }}
        </p>
      </div>

      <div v-else class="text-center text-gray-400 py-10">
        No se encontró la historia.
      </div>

    </div>
  
</template>
