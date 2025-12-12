<script setup>
import { ref, onMounted } from 'vue'
import { useAuthStore } from '@/stores/auth'

const authStore = useAuthStore()
const editing = ref(false)

const form = ref({
  name: '',
  email: '',
  password: '',
  password_confirmation: ''
})

const message = ref('')
const messageType = ref('')
const errors = ref(null)

onMounted(async () => {
  if (!authStore.user) {
    await authStore.fetchUser()
  }
  form.value.name = authStore.user?.name || ''
  form.value.email = authStore.user?.email || ''
})

async function saveChanges() {
  const res = await authStore.updateUserInfo(form.value)

  if (res.success) {
    message.value = 'Perfil actualizado correctamente'
    messageType.value = 'success'
    editing.value = false
  } else {
    message.value = res.message
    messageType.value = 'error'
    errors.value = res.errors
  }
}

function logout() {
  authStore.logout()
  window.location.href = '/login'
}
</script>

<template>
  <div class="max-w-xl mx-auto mt-12 bg-gray-800 border border-gray-700 p-8 rounded-xl text-white">

    <h1 class="text-3xl font-bold mb-8 text-center text-indigo-300">
      Perfil de Usuario
    </h1>

    <div v-if="authStore.user">

      <!-- Vista normal -->
      <div v-if="!editing" class="space-y-4">
        <p><span class="text-gray-400">Nombre:</span> {{ authStore.user.name }}</p>
        <p><span class="text-gray-400">Email:</span> {{ authStore.user.email }}</p>

        <div class="flex justify-between mt-6">
          <button @click="editing = true" class="bg-indigo-600 hover:bg-indigo-700 px-4 py-2 rounded text-white">
            Editar
          </button>

          <button @click="logout" class="bg-red-600 hover:bg-red-700 px-4 py-2 rounded text-white">
            Cerrar sesión
          </button>
        </div>
      </div>

      <!-- Modo edición -->
      <div v-else>

        <label class="block text-sm text-gray-300 mb-1">Nombre</label>
        <input v-model="form.name" class="w-full p-3 mb-4 rounded bg-gray-700 border border-gray-600 text-white" />

        <label class="block text-sm text-gray-300 mb-1">Email</label>
        <input v-model="form.email" type="email"
          class="w-full p-3 mb-4 rounded bg-gray-700 border border-gray-600 text-white" />

        <label class="block text-sm text-gray-300 mb-1">Nueva contraseña (opcional)</label>
        <input v-model="form.password" type="password"
          class="w-full p-3 mb-3 rounded bg-gray-700 border border-gray-600 text-white" />

        <input v-model="form.password_confirmation" type="password" placeholder="Confirmar contraseña"
          class="w-full p-3 mb-4 rounded bg-gray-700 border border-gray-600 text-white" />

        <div class="flex justify-between">
          <button @click="saveChanges" class="bg-green-600 hover:bg-green-700 px-4 py-2 rounded text-white">
            Guardar
          </button>

          <button @click="editing = false" class="bg-gray-600 hover:bg-gray-700 px-4 py-2 rounded text-white">
            Cancelar
          </button>
        </div>
      </div>
    </div>

    <div v-else class="text-center text-gray-400 py-6">
      Cargando datos...
    </div>

    <!-- Mensaje -->
    <ul v-if="errors && messageType === 'error'"
      class="mt-4 p-3 rounded bg-red-900/20 border border-red-700 text-red-300 text-sm">
      <li v-for="(fieldErrors, field) in errors" :key="field">
        <strong>{{ field }}:</strong>
        <ul class="ml-4 list-disc">
          <li v-for="err in fieldErrors" :key="err">{{ err }}</li>
        </ul>
      </li>
    </ul>

    <p v-if="!errors && messageType === 'success'" class="mt-6 text-center p-3 rounded border" :class="{
      'text-green-300 bg-green-900/20 border-green-700': messageType === 'success',
    }">
      {{ message }}

    </p>

  </div>
</template>
