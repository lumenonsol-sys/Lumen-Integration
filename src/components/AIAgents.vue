<template>
  <div class="space-y-6">
    <div class="flex items-center justify-between">
      <div>
        <h2 class="text-2xl font-bold mb-2">AI Agents</h2>
        <p class="text-gray-400">Intelligent agents powered by Python and LangChain</p>
      </div>
      <button
        @click="refreshAgents"
        :disabled="loading"
        class="px-4 py-2 bg-gradient-lumen rounded-lg hover:opacity-90 transition-opacity disabled:opacity-50"
      >
        <RefreshCw :class="['w-5 h-5', loading ? 'animate-spin' : '']" />
      </button>
    </div>

    <!-- Available Agents Grid -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      <div
        v-for="agent in agents"
        :key="agent.id"
        class="glass rounded-xl p-6 hover:scale-105 transition-transform cursor-pointer"
        @click="selectAgent(agent)"
      >
        <div class="w-12 h-12 rounded-lg bg-gradient-lumen/20 flex items-center justify-center mb-4">
          <component :is="getAgentIcon(agent.id)" class="w-6 h-6 text-lumen-primary" />
        </div>
        <h3 class="font-semibold mb-2">{{ agent.name }}</h3>
        <p class="text-sm text-gray-400 mb-4">{{ agent.description }}</p>
        <div class="flex flex-wrap gap-2">
          <span
            v-for="capability in agent.capabilities.slice(0, 2)"
            :key="capability"
            class="px-2 py-1 text-xs rounded-full bg-lumen-primary/20 text-lumen-primary"
          >
            {{ capability }}
          </span>
        </div>
      </div>
    </div>

    <!-- Agent Chat Interface -->
    <div v-if="selectedAgent" class="glass rounded-xl p-6">
      <div class="flex items-center justify-between mb-6">
        <div class="flex items-center gap-3">
          <div class="w-10 h-10 rounded-lg bg-gradient-lumen flex items-center justify-center">
            <component :is="getAgentIcon(selectedAgent.id)" class="w-6 h-6 text-white" />
          </div>
          <div>
            <h3 class="font-bold">{{ selectedAgent.name }}</h3>
            <p class="text-sm text-gray-400">{{ selectedAgent.description }}</p>
          </div>
        </div>
        <button
          @click="selectedAgent = null"
          class="p-2 hover:bg-white/10 rounded-lg transition-colors"
        >
          <X class="w-5 h-5" />
        </button>
      </div>

      <!-- Chat Messages -->
      <div ref="chatContainer" class="space-y-4 mb-4 max-h-[400px] overflow-y-auto">
        <div
          v-for="(message, index) in chatMessages"
          :key="index"
          :class="[
            'flex gap-3',
            message.role === 'user' ? 'justify-end' : 'justify-start'
          ]"
        >
          <div
            :class="[
              'max-w-[80%] rounded-lg p-3',
              message.role === 'user'
                ? 'bg-gradient-lumen text-white'
                : 'bg-white/10 text-gray-100'
            ]"
          >
            <p class="text-sm whitespace-pre-wrap">{{ message.content }}</p>
          </div>
        </div>
        <div v-if="chatLoading" class="flex justify-start">
          <div class="bg-white/10 rounded-lg p-3">
            <div class="flex gap-2">
              <div class="w-2 h-2 bg-lumen-primary rounded-full animate-bounce"></div>
              <div class="w-2 h-2 bg-lumen-primary rounded-full animate-bounce" style="animation-delay: 0.2s"></div>
              <div class="w-2 h-2 bg-lumen-primary rounded-full animate-bounce" style="animation-delay: 0.4s"></div>
            </div>
          </div>
        </div>
      </div>

      <!-- Quick Tasks -->
      <div v-if="chatMessages.length === 0" class="grid grid-cols-2 gap-2 mb-4">
        <button
          v-for="task in getQuickTasks(selectedAgent.id)"
          :key="task"
          @click="sendMessage(task)"
          class="px-3 py-2 text-xs bg-white/5 hover:bg-white/10 rounded-lg transition-colors text-left"
        >
          {{ task }}
        </button>
      </div>

      <!-- Input -->
      <div class="flex gap-2">
        <input
          v-model="inputMessage"
          @keyup.enter="handleSend"
          type="text"
          :placeholder="`Ask ${selectedAgent.name}...`"
          class="flex-1 px-4 py-2 bg-white/5 border border-white/10 rounded-lg focus:outline-none focus:border-lumen-primary text-white placeholder-gray-400"
          :disabled="chatLoading"
        />
        <button
          @click="handleSend"
          :disabled="chatLoading || !inputMessage.trim()"
          class="px-4 py-2 bg-gradient-lumen rounded-lg hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <Send class="w-5 h-5" />
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, nextTick, watch } from 'vue'
import { Brain, TrendingUp, BarChart3, MessageSquare, Send, RefreshCw, X } from 'lucide-vue-next'
import { aiAgentsService } from '../services/aiAgents'

const agents = ref([])
const selectedAgent = ref(null)
const chatMessages = ref([])
const inputMessage = ref('')
const loading = ref(false)
const chatLoading = ref(false)
const chatContainer = ref(null)

const getAgentIcon = (agentId) => {
  const icons = {
    financial: Brain,
    transaction: BarChart3,
    predictive: TrendingUp,
    assistant: MessageSquare
  }
  return icons[agentId] || MessageSquare
}

const getQuickTasks = (agentId) => {
  const tasks = {
    financial: [
      'Analyze my spending',
      'Give investment advice',
      'Help with budgeting'
    ],
    transaction: [
      'Analyze transactions',
      'Detect anomalies',
      'Categorize expenses'
    ],
    predictive: [
      'Predict next month expenses',
      'Forecast trends',
      'Risk assessment'
    ],
    assistant: [
      'Help me understand my finances',
      'What can you do?',
      'Explain my dashboard'
    ]
  }
  return tasks[agentId] || []
}

const fetchAgents = async () => {
  try {
    loading.value = true
    const data = await aiAgentsService.listAgents()
    agents.value = data.agents || []
  } catch (error) {
    console.error('Error fetching agents:', error)
    // Fallback agents
    agents.value = [
      {
        id: 'financial',
        name: 'Financial Advisor Agent',
        description: 'Provides financial advice and analysis',
        capabilities: ['spending analysis', 'budget planning', 'investment advice']
      },
      {
        id: 'transaction',
        name: 'Transaction Analyzer Agent',
        description: 'Analyzes transactions and detects patterns',
        capabilities: ['pattern detection', 'anomaly detection', 'categorization']
      },
      {
        id: 'predictive',
        name: 'Predictive Analytics Agent',
        description: 'Predicts future expenses and trends',
        capabilities: ['expense prediction', 'trend forecasting', 'risk assessment']
      },
      {
        id: 'assistant',
        name: 'General Assistant Agent',
        description: 'General purpose AI assistant',
        capabilities: ['chat', 'question answering', 'task execution']
      }
    ]
  } finally {
    loading.value = false
  }
}

const selectAgent = (agent) => {
  selectedAgent.value = agent
  chatMessages.value = [
    {
      role: 'assistant',
      content: `Hello! I'm ${agent.name}. ${agent.description}. How can I help you today?`
    }
  ]
}

const scrollToBottom = async () => {
  await nextTick()
  if (chatContainer.value) {
    chatContainer.value.scrollTop = chatContainer.value.scrollHeight
  }
}

const handleSend = async () => {
  if (!inputMessage.value.trim() || chatLoading.value || !selectedAgent.value) return

  const userMessage = {
    role: 'user',
    content: inputMessage.value
  }

  chatMessages.value.push(userMessage)
  const messageToSend = inputMessage.value
  inputMessage.value = ''
  chatLoading.value = true

  await scrollToBottom()

  try {
    const response = await aiAgentsService.chat(
      messageToSend,
      null,
      selectedAgent.value.id
    )

    chatMessages.value.push({
      role: 'assistant',
      content: response.response || response.message || 'I apologize, but I encountered an error.'
    })
  } catch (error) {
    console.error('Agent chat error:', error)
    chatMessages.value.push({
      role: 'assistant',
      content: 'Sorry, I encountered an error. Please try again or check if the Python AI service is running.'
    })
  } finally {
    chatLoading.value = false
    await scrollToBottom()
  }
}

const sendMessage = (message) => {
  inputMessage.value = message
  handleSend()
}

const refreshAgents = async () => {
  await fetchAgents()
}

watch(chatMessages, () => {
  scrollToBottom()
}, { deep: true })

onMounted(() => {
  fetchAgents()
})
</script>

