import axios from 'axios'

const PYTHON_API_URL = import.meta.env.VITE_PYTHON_API_URL || 'http://localhost:8000/api'

const pythonApi = axios.create({
  baseURL: PYTHON_API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

// AI Agents Service
export const aiAgentsService = {
  // Chat with AI agent
  chat: async (message, conversationId = null, agentType = 'financial') => {
    const response = await pythonApi.post('/ai/chat', {
      message,
      conversation_id: conversationId,
      agent_type: agentType
    })
    return response.data
  },

  // Analyze transactions with AI agent
  analyzeTransactions: async (transactions, analysisType = 'comprehensive') => {
    const response = await pythonApi.post('/ai/analyze-transactions', {
      transactions,
      analysis_type: analysisType
    })
    return response.data
  },

  // Execute agent task
  executeTask: async (task, agentType, context = {}) => {
    const response = await pythonApi.post('/ai/agent-task', {
      task,
      agent_type: agentType,
      context
    })
    return response.data
  },

  // Predict expenses using ML
  predictExpenses: async (days = 30) => {
    const response = await pythonApi.post('/ai/predict', null, {
      params: { days }
    })
    return response.data
  },

  // List available agents
  listAgents: async () => {
    const response = await pythonApi.get('/ai/agents')
    return response.data
  },

  // Execute with specific agent
  executeWithAgent: async (agentId, task) => {
    const response = await pythonApi.post(`/ai/agent/${agentId}/execute`, null, {
      params: { task }
    })
    return response.data
  }
}

export default aiAgentsService

