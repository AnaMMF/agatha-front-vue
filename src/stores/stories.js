import { defineStore } from 'pinia'
import { 
  getStories, 
  getStory, 
  createStory, 
  updateStory, 
  deleteStory 
} from '@/services/api'

export const useStoriesStore = defineStore('stories', {
  state: () => ({
    stories: [],
    currentStory: null,
    loading: false,
    error: null,
  }),

  actions: {
    //obtener todas las historias
    async fetchStories() {
      this.loading = true
      try {
        const res = await getStories()
        if (res.success) {
          this.stories = res.historias.map(item => item.data || item)
        }
      } catch (err) {
        console.error('Error al obtener historias:', err)
        this.error = err
      } finally {
        this.loading = false
      }
    },

    //obtener una historia
    async fetchStory(storyToken) {
      this.loading = true
      try {
        const res = await getStory(storyToken)
        if (res.success) {
          this.currentStory = res.historia.data || res.historia
        }
      } catch (err) {
        console.error('Error al obtener historia:', err)
        this.error = err
      } finally {
        this.loading = false
      }
    },

    //crear una historia
    async createStory(story) {
      try {
        const res = await createStory(story)
        if (res.success) {
          this.stories.push(res.story.data || res.story)
        }
        return res
      } catch (err) {
        console.error('Error al crear historia:', err)
        throw err
      }
    },

    //actualizar historia
    async updateStory(payload) {
      try {
        const res = await updateStory(payload)

        if (res.success) {
          //volver a cargar historias
          await this.fetchStories()

          //mantener currentStory sincronizada si estamos en el detalle
          const updated = this.stories.find(s => s.story_token === payload.story_token)
          if (updated) this.currentStory = updated
        }

        return res
      } catch (err) {
        console.error('Error al actualizar historia:', err)
        throw err
      }
    },

    //eliminar historia
    async deleteStory(storyToken) {
      try {
        const res = await deleteStory(storyToken)

        if (res.success) {
          this.stories = this.stories.filter(s => s.story_token !== storyToken)

          if (this.currentStory?.story_token === storyToken) {
            this.currentStory = null
          }
        }

        return res
      } catch (err) {
        console.error('Error al eliminar historia:', err)
        throw err
      }
    }
  }
})
