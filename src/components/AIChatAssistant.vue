<template>
  <div class="glass rounded-xl p-6 h-full flex flex-col">
    <div class="flex items-center gap-3 mb-6">
      <div class="w-10 h-10 rounded-lg bg-gradient-lumen flex items-center justify-center">
        <Sparkles class="w-6 h-6 text-white" />
      </div>
      <div>
        <h2 class="text-xl font-bold">AI Assistant</h2>
        <p class="text-xs text-gray-400">Powered by GPT-4</p>
      </div>
    </div>

    <!-- Chat Messages -->
    <div ref="chatContainer" class="flex-1 overflow-y-auto space-y-4 mb-4 min-h-[300px] max-h-[400px]">
      <div
        v-for="(message, index) in messages"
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
          <p class="text-xs mt-1 opacity-70">{{ formatTime(message.timestamp) }}</p>
        </div>
      </div>
      <div v-if="loading" class="flex justify-start">
        <div class="bg-white/10 rounded-lg p-3">
          <div class="flex gap-2">
            <div class="w-2 h-2 bg-lumen-primary rounded-full animate-bounce"></div>
            <div class="w-2 h-2 bg-lumen-primary rounded-full animate-bounce" style="animation-delay: 0.2s"></div>
            <div class="w-2 h-2 bg-lumen-primary rounded-full animate-bounce" style="animation-delay: 0.4s"></div>
          </div>
        </div>
      </div>
    </div>

    <!-- Quick Actions -->
    <div v-if="messages.length === 0" class="grid grid-cols-2 gap-2 mb-4">
      <button
        v-for="suggestion in quickSuggestions"
        :key="suggestion"
        @click="sendMessage(suggestion)"
        class="px-3 py-2 text-xs bg-white/5 hover:bg-white/10 rounded-lg transition-colors text-left"
      >
        {{ suggestion }}
      </button>
    </div>

    <!-- Input Area -->
    <div class="flex gap-2">
      <input
        v-model="inputMessage"
        @keyup.enter="handleSend"
        type="text"
        placeholder="Ask me anything about your finances..."
        class="flex-1 px-4 py-2 bg-white/5 border border-white/10 rounded-lg focus:outline-none focus:border-lumen-primary text-white placeholder-gray-400"
        :disabled="loading"
      />
      <button
        @click="handleSend"
        :disabled="loading || !inputMessage.trim()"
        class="px-4 py-2 bg-gradient-lumen rounded-lg hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed"
      >
        <Send class="w-5 h-5" />
      </button>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, nextTick, watch } from 'vue'
import { Send, Sparkles } from 'lucide-vue-next'
import { aiService } from '../services/ai'

const messages = ref([
  {
    role: 'assistant',
    content: 'Hello! I\'m your AI financial assistant. I can help you analyze transactions, answer questions about your finances, and provide insights. How can I help you today?',
    timestamp: new Date()
  }
])

const inputMessage = ref('')
const loading = ref(false)
const chatContainer = ref(null)

const quickSuggestions = [
  'Analyze my spending',
  'Show me insights',
  'Categorize transactions',
  'Predict expenses'
]

const formatTime = (date) => {
  return new Date(date).toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit'
  })
}

const scrollToBottom = async () => {
  await nextTick()
  if (chatContainer.value) {
    chatContainer.value.scrollTop = chatContainer.value.scrollHeight
  }
}

const handleSend = async () => {
  if (!inputMessage.value.trim() || loading.value) return

  const userMessage = {
    role: 'user',
    content: inputMessage.value,
    timestamp: new Date()
  }

  messages.value.push(userMessage)
  const messageToSend = inputMessage.value
  inputMessage.value = ''
  loading.value = true

  await scrollToBottom()

  try {
    const conversationHistory = messages.value
      .slice(0, -1)
      .map(m => ({ role: m.role, content: m.content }))

    const response = await aiService.chat(messageToSend, conversationHistory)
    
    messages.value.push({
      role: 'assistant',
      content: response.message || response.response,
      timestamp: new Date()
    })
  } catch (error) {
    console.error('AI Chat error:', error)
    messages.value.push({
      role: 'assistant',
      content: 'Sorry, I encountered an error. Please try again.',
      timestamp: new Date()
    })
  } finally {
    loading.value = false
    await scrollToBottom()
  }
}

const sendMessage = (message) => {
  inputMessage.value = message
  handleSend()
}

watch(messages, () => {
  scrollToBottom()
}, { deep: true })
</script>

