<script setup>
import { onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { createStory, getRandomPrompts } from '@/services/api'

const router = useRouter()
const authStore = useAuthStore()

const form = ref({
  title: '',
  content: '',
  user_id: null,
  word: '',
  place: ''
})

const message = ref('')
const isLoading = ref(false)
const isLoadingPrompts = ref(true)

onMounted(async () => {
  if (!authStore.user) await authStore.fetchUser()
  form.value.user_id = authStore.user?.id || null

  try {
    const random = await getRandomPrompts()
    if (random.success) {
      form.value.word = random.word
      form.value.place = random.place
    } else {
      message.value = 'Error al generar palabras aleatorias.'
    }
  } catch (e) {
    message.value = 'Error al obtener palabras.'
  } finally {
    isLoadingPrompts.value = false
  }
})

async function submitStory() {
  if (!form.value.content.trim()) {
    message.value = 'El contenido no puede estar vacío.'
    return
  }

  isLoading.value = true
  message.value = ''

  try {
    const res = await createStory(form.value)

    if (res.success) {
      message.value = 'Historia creada con éxito.'
      setTimeout(() => router.push('/home'), 1000)
    } else {
      message.value = 'Error: ' + (res.message || 'No se pudo guardar la historia.')
    }
  } catch (err) {
  console.error('Error al crear historia:', err)

  //para mostrar mensajes del backend
  if (err.response?.data?.message) {
    message.value = 'Error: ' + err.response.data.message
  } else {
    message.value = 'Error al guardar la historia.'
  }
} finally {
    isLoading.value = false   //Sin esto el boton se queda cargando intentando guardar la historia y no te deja mandarla si antes has tenido un error con las palabras aleatorias
}

}
</script>

<template>
 
    <div class="max-w-3xl mx-auto bg-gray-800 p-8 rounded-xl shadow-xl boeder-gray-700">
      <h1 class="text-2xl font-bold mb-6 text-center text-white">Crear Nueva Historia</h1>

      <form @submit.prevent="submitStory" class="space-y-4">
        <div>
          <label class="block text-sm font-medium text-gray-300 mb-1">Título</label>
          <input
            v-model="form.title"
            type="text"
            class=" rounded-lg p-3 w-full bg-gray-700 text-white border border-gray-600 focus:ring-2 focus:ring-indigo-500"
            placeholder="Título de tu historia"
          />
        </div>

        <div class="grid grid-cols-2 gap-4">
          <div>
            <label class="block text-sm font-medium text-gray-300 mb-1">Palabra aleatoria</label>

            <div v-if="isLoadingPrompts" class="text-gray-400 italic py-3">
              Generando palabra...
            </div>

            <input
              v-else
              v-model="form.word"
              type="text"
              readonly
              class="rounded-lg p-3 w-full  bg-gray-700 text-white border border-gray-600 focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <div>
            <label class="block text-sm font-medium text-gray-300 mb-1">Lugar aleatorio</label>

            <div v-if="isLoadingPrompts" class="text-gray-400 italic py-3">
              Generando lugar...
            </div>

            <input
              v-else
              v-model="form.place"
              type="text"
              readonly
              class="rounded-lg p-3 w-full  bg-gray-700 text-white border border-gray-600 focus:ring-2 focus:ring-indigo-500"
            />
          </div>
        </div>

        <div>
          <label class="block text-sm font-medium text-gray-300 mb-1">Contenido</label>
          <textarea
            v-model="form.content"
            rows="8"
            class=" rounded-lg p-3 w-full bg-gray-700 text-white border border-gray-600 focus:ring-2 focus:ring-indigo-500"
            placeholder="Escribe aquí tu historia..."
          ></textarea>
        </div>

        <button
          type="submit"
          :disabled="isLoading || isLoadingPrompts"
          class="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors disabled:bg-gray-400"
        >
          {{ isLoading ? 'Guardando...' : 'Guardar historia' }}
        </button>
      </form>

      <p
        v-if="message"
        class="mt-4 text-center font-medium"
        :class="message.includes('creada') ? 'text-green-600' : 'text-red-500'"
      >
        {{ message }}
      </p>
    </div>
  
</template>
