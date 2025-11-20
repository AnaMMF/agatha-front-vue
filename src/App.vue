<script setup>
import { useRoute } from "vue-router"
import MainLayout from "@/views/MainLayout.vue"

const route = useRoute()

const noLayoutRoutes = ["/login"]

const useLayout = () => !noLayoutRoutes.includes(route.path)
</script>

<template>
  <div class="min-h-screen bg-gray-900 text-gray-100">

    <!--si no es login usa el layout-->
    <MainLayout v-if="useLayout()">
      <RouterView />
    </MainLayout>

    <!--si es login solo carga la vista ensi-->
    <RouterView v-else />
    
  </div>
</template>
