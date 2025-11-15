import axios from 'axios'

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api'

const aiApi = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

// AI Service Methods
export const aiService = {
  // Chat with AI assistant
  chat: async (message, conversationHistory = []) => {
    const response = await aiApi.post('/ai/chat', {
      message,
      history: conversationHistory
    })
    return response.data
  },

  // Analyze transactions with AI
  analyzeTransactions: async (transactions) => {
    const response = await aiApi.post('/ai/analyze-transactions', {
      transactions
    })
    return response.data
  },

  // Get AI-powered insights
  getInsights: async () => {
    const response = await aiApi.get('/ai/insights')
    return response.data
  },

  // Get smart recommendations
  getRecommendations: async (userId) => {
    const response = await aiApi.get('/ai/recommendations', {
      params: { userId }
    })
    return response.data
  },

  // Categorize transaction with AI
  categorizeTransaction: async (transaction) => {
    const response = await aiApi.post('/ai/categorize', {
      transaction
    })
    return response.data
  },

  // Detect anomalies with AI
  detectAnomalies: async (transactions) => {
    const response = await aiApi.post('/ai/detect-anomalies', {
      transactions
    })
    return response.data
  },

  // Generate financial report with AI
  generateReport: async (period = 'monthly') => {
    const response = await aiApi.post('/ai/generate-report', {
      period
    })
    return response.data
  },

  // AI-powered expense prediction
  predictExpenses: async (days = 30) => {
    const response = await aiApi.get('/ai/predict-expenses', {
      params: { days }
    })
    return response.data
  }
}

export default aiService

