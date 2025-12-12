import axios from 'axios'

//configuracion base de Axios
const api = axios.create({
  baseURL: 'http://agatha-api.test/api',
  headers: { 'Content-Type': 'application/json' },
  withCredentials: true,
})

//añade el token de autenticacion automaticamente
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

export async function getRandomPrompts() {
  const { data } = await api.get('/story/random')
  return data
}


//AUTH
export const login = async (email, password) => {
  const res = await api.post('/login', { email, password })
  return res.data
}

export const register = async (payload) => {
  const res = await api.post('/register', payload)
  return res.data
}

export const getUser = async () => {
  const res = await api.get('/user')
  return res.data
}

export const updateUser = async (payload) => {
  const res = await api.put('/user', payload)
  return res.data
}

//STORIES
export async function getStories() {
  const { data } = await api.get('/story/list')
  return data
}

export async function getStory(storyToken) {
  const { data } = await api.get('/story/show', { params: { storyToken } })
  return data
}

export async function createStory(story) {
  const payload = {
    title: story.title || '',
    word: story.word || '',
    place: story.place || '',
    content: story.content,
    user_id: story.user_id,
  }
  const { data } = await api.post('/story/store', payload)
  return data
}

export async function updateStory(story) {
  const { data } = await api.put('/story/update', story)
  return data
}

export async function deleteStory(storyToken) {
  const { data } = await api.delete('/story/destroy', { params: { storyToken } })
  return data
}

export default api
