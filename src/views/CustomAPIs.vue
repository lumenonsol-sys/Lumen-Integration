<template>
  <div class="space-y-6">
    <div class="flex items-center justify-between">
      <div>
        <h1 class="text-3xl font-bold mb-2">Custom APIs</h1>
        <p class="text-gray-400">Create and manage your own API endpoints</p>
      </div>
      <button
        @click="showAddModal = true"
        class="px-6 py-3 bg-gradient-lumen rounded-lg font-medium hover:opacity-90 transition-opacity"
      >
        <Plus class="w-5 h-5 inline mr-2" />
        Add API
      </button>
    </div>

    <!-- API List -->
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <div
        v-for="api in customAPIs"
        :key="api.id"
        class="glass rounded-xl p-6 hover:scale-105 transition-transform"
      >
        <div class="flex items-start justify-between mb-4">
          <div class="flex items-center gap-3">
            <div class="w-12 h-12 rounded-lg bg-gradient-lumen/20 flex items-center justify-center">
              <Globe class="w-6 h-6 text-lumen-primary" />
            </div>
            <div>
              <h3 class="font-semibold text-lg">{{ api.name }}</h3>
              <p class="text-sm text-gray-400">{{ api.method }} {{ api.endpoint }}</p>
            </div>
          </div>
          <div class="flex items-center gap-2">
            <span
              :class="[
                'px-2 py-1 text-xs rounded-full',
                api.active ? 'bg-green-500/20 text-green-400' : 'bg-gray-500/20 text-gray-400'
              ]"
            >
              {{ api.active ? 'Active' : 'Inactive' }}
            </span>
            <button
              @click="deleteAPI(api.id)"
              class="p-2 hover:bg-red-500/20 rounded-lg transition-colors"
            >
              <Trash2 class="w-4 h-4 text-red-400" />
            </button>
          </div>
        </div>
        
        <div class="space-y-2 mb-4">
          <div>
            <p class="text-xs text-gray-400 mb-1">Base URL</p>
            <code class="text-sm bg-white/5 px-2 py-1 rounded">{{ api.baseUrl }}</code>
          </div>
          <div>
            <p class="text-xs text-gray-400 mb-1">Description</p>
            <p class="text-sm">{{ api.description }}</p>
          </div>
        </div>

        <div class="flex gap-2">
          <button
            @click="testAPI(api)"
            class="flex-1 px-4 py-2 bg-white/10 rounded-lg hover:bg-white/20 transition-colors text-sm"
          >
            Test
          </button>
          <button
            @click="editAPI(api)"
            class="flex-1 px-4 py-2 bg-lumen-primary/20 text-lumen-primary rounded-lg hover:bg-lumen-primary/30 transition-colors text-sm"
          >
            Edit
          </button>
        </div>
      </div>
    </div>

    <!-- Add/Edit Modal -->
    <div
      v-if="showAddModal || editingAPI"
      class="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
      @click.self="closeModal"
    >
      <div class="glass rounded-xl p-6 max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div class="flex items-center justify-between mb-6">
          <h2 class="text-2xl font-bold">{{ editingAPI ? 'Edit API' : 'Add New API' }}</h2>
          <button @click="closeModal" class="p-2 hover:bg-white/10 rounded-lg">
            <X class="w-5 h-5" />
          </button>
        </div>

        <form @submit.prevent="saveAPI" class="space-y-4">
          <div>
            <label class="block text-sm font-medium mb-2">API Name</label>
            <input
              v-model="apiForm.name"
              type="text"
              required
              placeholder="My Custom API"
              class="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-lg focus:outline-none focus:border-lumen-primary text-white placeholder-gray-400"
            />
          </div>

          <div>
            <label class="block text-sm font-medium mb-2">Base URL</label>
            <input
              v-model="apiForm.baseUrl"
              type="url"
              required
              placeholder="https://api.example.com"
              class="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-lg focus:outline-none focus:border-lumen-primary text-white placeholder-gray-400"
            />
          </div>

          <div class="grid grid-cols-2 gap-4">
            <div>
              <label class="block text-sm font-medium mb-2">Method</label>
              <select
                v-model="apiForm.method"
                required
                class="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-lg focus:outline-none focus:border-lumen-primary text-white"
              >
                <option value="GET">GET</option>
                <option value="POST">POST</option>
                <option value="PUT">PUT</option>
                <option value="DELETE">DELETE</option>
                <option value="PATCH">PATCH</option>
              </select>
            </div>
            <div>
              <label class="block text-sm font-medium mb-2">Endpoint</label>
              <input
                v-model="apiForm.endpoint"
                type="text"
                required
                placeholder="/api/data"
                class="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-lg focus:outline-none focus:border-lumen-primary text-white placeholder-gray-400"
              />
            </div>
          </div>

          <div>
            <label class="block text-sm font-medium mb-2">Description</label>
            <textarea
              v-model="apiForm.description"
              rows="3"
              placeholder="API description..."
              class="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-lg focus:outline-none focus:border-lumen-primary text-white placeholder-gray-400 resize-none"
            ></textarea>
          </div>

          <div>
            <label class="block text-sm font-medium mb-2">Headers (JSON)</label>
            <textarea
              v-model="apiForm.headers"
              rows="3"
              placeholder='{"Authorization": "Bearer token"}'
              class="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-lg focus:outline-none focus:border-lumen-primary text-white placeholder-gray-400 font-mono text-sm resize-none"
            ></textarea>
          </div>

          <div>
            <label class="flex items-center gap-2">
              <input
                v-model="apiForm.active"
                type="checkbox"
                class="w-4 h-4 rounded bg-white/5 border-white/10 text-lumen-primary focus:ring-lumen-primary"
              />
              <span class="text-sm">Active</span>
            </label>
          </div>

          <div class="flex gap-3 pt-4">
            <button
              type="submit"
              class="flex-1 px-6 py-3 bg-gradient-lumen rounded-lg font-medium hover:opacity-90 transition-opacity"
            >
              {{ editingAPI ? 'Update' : 'Create' }} API
            </button>
            <button
              type="button"
              @click="closeModal"
              class="px-6 py-3 bg-white/10 rounded-lg font-medium hover:bg-white/20 transition-colors"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { Plus, Globe, Trash2, X } from 'lucide-vue-next'
import { customAPI } from '../services/api'

const customAPIs = ref([])
const showAddModal = ref(false)
const editingAPI = ref(null)

const apiForm = ref({
  name: '',
  baseUrl: '',
  method: 'GET',
  endpoint: '',
  description: '',
  headers: '{}',
  active: true
})

const fetchAPIs = async () => {
  try {
    const data = await customAPI.getAll()
    customAPIs.value = data.apis || []
  } catch (error) {
    console.error('Error fetching APIs:', error)
  }
}

const saveAPI = async () => {
  try {
    const headers = JSON.parse(apiForm.value.headers || '{}')
    const apiData = {
      ...apiForm.value,
      headers
    }

    if (editingAPI.value) {
      await customAPI.update(editingAPI.value.id, apiData)
    } else {
      await customAPI.create(apiData)
    }

    await fetchAPIs()
    closeModal()
  } catch (error) {
    console.error('Error saving API:', error)
    alert('Failed to save API. Please check your input.')
  }
}

const editAPI = (api) => {
  editingAPI.value = api
  apiForm.value = {
    name: api.name,
    baseUrl: api.baseUrl,
    method: api.method,
    endpoint: api.endpoint,
    description: api.description,
    headers: JSON.stringify(api.headers || {}, null, 2),
    active: api.active
  }
  showAddModal.value = true
}

const deleteAPI = async (id) => {
  if (!confirm('Are you sure you want to delete this API?')) return

  try {
    await customAPI.delete(id)
    await fetchAPIs()
  } catch (error) {
    console.error('Error deleting API:', error)
  }
}

const testAPI = async (api) => {
  try {
    const result = await customAPI.test(api.id)
    alert(`API Test Result:\n${JSON.stringify(result, null, 2)}`)
  } catch (error) {
    alert(`API Test Failed: ${error.message}`)
  }
}

const closeModal = () => {
  showAddModal.value = false
  editingAPI.value = null
  apiForm.value = {
    name: '',
    baseUrl: '',
    method: 'GET',
    endpoint: '',
    description: '',
    headers: '{}',
    active: true
  }
}

onMounted(() => {
  fetchAPIs()
})
</script>

