import { createRouter, createWebHistory } from 'vue-router'
import Dashboard from '../components/Dashboard.vue'
import Integrations from '../views/Integrations.vue'
import CustomAPIs from '../views/CustomAPIs.vue'
import AIAssistant from '../views/AIAssistant.vue'

const routes = [
  {
    path: '/',
    name: 'Dashboard',
    component: Dashboard
  },
  {
    path: '/integrations',
    name: 'Integrations',
    component: Integrations
  },
  {
    path: '/custom-apis',
    name: 'CustomAPIs',
    component: CustomAPIs
  },
  {
    path: '/ai-assistant',
    name: 'AIAssistant',
    component: AIAssistant
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router

