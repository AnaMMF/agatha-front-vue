import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

import LoginView from '@/views/LoginView.vue'
import DashboardView from '@/views/DashboardView.vue'
import CreateStoryView from '@/views/MainView.vue'

//rutas
const routes = [
  { path: '/', redirect: '/home' },

  {
    path: '/login',
    name: 'login',
    component: LoginView,
    meta: { requiresGuest: true },
  },
  {
    path: '/register',
    name: 'register',
    component: () => import('@/views/RegisterView.vue'),
    meta: { requiresGuest: true },
  },
  {
    path: '/dashboard',
    name: 'dashboard',
    component: DashboardView,
    meta: { requiresAuth: true },
  },
  {
    path: '/home',
    name: 'home',
    component: CreateStoryView,
    meta: { requiresAuth: true },
  },
  {
    path: '/stories',
    name: 'stories',
    component: () => import('@/views/StoriesView.vue'),
    meta: { requiresAuth: true },
  },
  {
    path: '/story/:storyToken',
    name: 'story-detail',
    component: () => import('@/views/StoryDetailView.vue'),
    meta: { requiresAuth: true },
  },
]

//creación del router (para rutas como las que todos conocemos)
const router = createRouter({
  history: createWebHistory(),
  routes,
})

//guard global para proteger rutas y manejar sesiones expiradas
router.beforeEach((to, from, next) => {
  const authStore = useAuthStore()
  authStore.initializeAuth() //se asegura de que el token este al recargar

  const isAuthenticated = !!authStore.token

  //Si la ruta requiere autentificacion y no hay token redirige al login
  if (to.meta.requiresAuth && !isAuthenticated) {
    next({
      path: '/login',
      query: { expired: authStore.sessionExpired ? 'true' : 'false' },
    })
  }
  //Si intenta acceder a login y ya esta autenticado redirige al home
  else if (to.meta.requiresGuest && isAuthenticated) {
    next('/home')
  } else {
    next()
  }
})

export default router
