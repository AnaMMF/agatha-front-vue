<script setup>
import { ref, onMounted } from 'vue'
import { useAuthStore } from '@/stores/auth'

const authStore = useAuthStore()
const editing = ref(false)
const form = ref({ name: '', email: '', password: '', password_confirmation: '' })
const message = ref('')
const messageType = ref('')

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
  } else {
    message.value = 'Error al actualizar el perfil'
    messageType.value = 'error'
  }

  //ocultar mensaje tras 3 segundos
  setTimeout(() => {
    message.value = ''
  }, 3000)

  editing.value = false
}

function logout() {
  authStore.logout()
  window.location.href = '/login'
}
</script>

<template>
  <div class="max-w-lg mx-auto mt-12 bg-white shadow p-8 rounded-lg">
    <h1 class="text-2xl font-bold mb-6 text-center">Perfil de Usuario</h1>

    <div v-if="authStore.user">
      <div v-if="!editing">
        <p><strong>Nombre:</strong> {{ authStore.user.name }}</p>
        <p><strong>Email:</strong> {{ authStore.user.email }}</p>

        <div class="mt-6 flex justify-between">
          <button @click="editing = true" class="bg-blue-500 text-white px-4 py-2 rounded">Editar</button>
          <button @click="logout" class="bg-red-500 text-white px-4 py-2 rounded">Cerrar sesión</button>
        </div>
      </div>

      <div v-else>
        <label class="block mb-2">Nombre</label>
        <input v-model="form.name" class="border rounded w-full p-2 mb-3" />

        <label class="block mb-2">Email</label>
        <input v-model="form.email" type="email" class="border rounded w-full p-2 mb-3" />

        <label class="block mb-2">Nueva contraseña (opcional)</label>
        <input v-model="form.password" type="password" class="border rounded w-full p-2 mb-3" />
        <input v-model="form.password_confirmation" type="password" placeholder="Confirmar contraseña" class="border rounded w-full p-2 mb-3" />

        <div class="mt-6 flex justify-between">
          <button @click="saveChanges" class="bg-green-500 text-white px-4 py-2 rounded">Guardar</button>
          <button @click="editing = false" class="bg-gray-400 text-white px-4 py-2 rounded">Cancelar</button>
        </div>
      </div>
    </div>

    <div v-else class="text-center text-gray-500">Cargando datos...</div>

    <!-- Mensaje de estado -->
    <p
      v-if="message"
      :class="{
        'text-green-700 bg-green-100 border border-green-300 p-3 rounded mt-4 text-center': messageType === 'success',
        'text-red-700 bg-red-100 border border-red-300 p-3 rounded mt-4 text-center': messageType === 'error'
      }"
    >
      {{ message }}
    </p>
  </div>
</template>
