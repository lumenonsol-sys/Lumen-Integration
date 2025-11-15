import axios from 'axios'

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api'

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

// API methods
export const dashboardAPI = {
  // Get dashboard overview (balance + stats)
  getOverview: async () => {
    const response = await api.get('/dashboard/overview')
    return response.data
  },

  // Get transactions
  getTransactions: async (limit = 10) => {
    const response = await api.get('/transactions', {
      params: { limit }
    })
    return response.data
  },

  // Add new transaction
  addTransaction: async (transactionData) => {
    const response = await api.post('/transactions', transactionData)
    return response.data
  },

  // Get payment methods
  getPaymentMethods: async () => {
    const response = await api.get('/payment-methods')
    return response.data
  },

  // Add new payment method
  addPaymentMethod: async (cardData) => {
    const response = await api.post('/payment-methods', cardData)
    return response.data
  },
}

// Custom API methods
export const customAPI = {
  // Get all custom APIs
  getAll: async () => {
    const response = await api.get('/custom-apis')
    return response.data
  },

  // Create new custom API
  create: async (apiData) => {
    const response = await api.post('/custom-apis', apiData)
    return response.data
  },

  // Update custom API
  update: async (id, apiData) => {
    const response = await api.put(`/custom-apis/${id}`, apiData)
    return response.data
  },

  // Delete custom API
  delete: async (id) => {
    const response = await api.delete(`/custom-apis/${id}`)
    return response.data
  },

  // Test custom API
  test: async (id) => {
    const response = await api.post(`/custom-apis/${id}/test`)
    return response.data
  },
}

export default api

