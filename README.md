```markdown
# Agatha - Frontend

Frontend desarrollado con:

- Vue 3 (Composition API + Script Setup)
- Vite
- Pinia (gestión de estado)
- Vue Router
- Tailwind CSS
- Integración completa con la API Laravel (Sanctum)
- Flujo completo: login, register, perfil y CRUD de historias

## Instalación y uso

### Requisitos

- Node.js 18 o superior
- npm o yarn

### Clonar el repositorio

```bash
git clone https://github.com/usuario/agatha-frontend.git
cd agatha-frontend
```

### Instalar dependencias

```bash
npm install
```

### Configurar variables de entorno

Crear archivo .env en la raíz del proyecto:

```env
VITE_API_URL=http://agatha-api.test/api
```

### Ejecutar servidor de desarrollo

```bash
npm run dev
```

El frontend estará disponible en:  
http://localhost:5173

### Build para producción

```bash
npm run build
```

## Servicios API (src/services/api.js)

Incluye métodos para:

- login / logout
- getUser
- updateUser
- getStories
- createStory
- updateStory
- deleteStory
- randomWords

Con interceptor automático que añade el token Bearer a todas las peticiones.

## Autenticación en frontend

- El token se guarda en localStorage mediante Pinia: authStore.setToken(token)
- Las rutas protegidas redirigen automáticamente al login si no hay token o está caducado
- Persistencia del estado de autenticación al recargar la página


## Vistas principales

- LoginView
- RegisterView
- Dashboard (perfil de usuario)
- CreateStoryView
- StoriesView (listado de historias)
- StoryDetailView

```