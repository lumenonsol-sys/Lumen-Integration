<template>
  <div class="space-y-6">
    <div class="flex items-center justify-between">
      <div>
        <h1 class="text-3xl font-bold mb-2">Integrations</h1>
        <p class="text-gray-400">Connect and manage your app integrations</p>
      </div>
    </div>

    <!-- Wallet Integration -->
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <WalletConnect />
      
      <div class="glass rounded-xl p-6">
        <h2 class="text-xl font-bold mb-6">Available Integrations</h2>
        <div class="space-y-4">
          <div
            v-for="integration in integrations"
            :key="integration.id"
            class="p-4 rounded-lg bg-white/5 border border-white/10 hover:bg-white/10 transition-all cursor-pointer"
          >
            <div class="flex items-center justify-between">
              <div class="flex items-center gap-3">
                <div class="w-12 h-12 rounded-lg bg-gradient-lumen/20 flex items-center justify-center">
                  <component :is="integration.icon" class="w-6 h-6 text-lumen-primary" />
                </div>
                <div>
                  <h3 class="font-semibold">{{ integration.name }}</h3>
                  <p class="text-sm text-gray-400">{{ integration.description }}</p>
                </div>
              </div>
              <button
                :class="[
                  'px-4 py-2 rounded-lg font-medium transition-colors',
                  integration.connected
                    ? 'bg-green-500/20 text-green-400'
                    : 'bg-lumen-primary/20 text-lumen-primary hover:bg-lumen-primary/30'
                ]"
              >
                {{ integration.connected ? 'Connected' : 'Connect' }}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Solana Transaction Section -->
    <div v-if="isWalletConnected" class="glass rounded-xl p-6">
      <h2 class="text-xl font-bold mb-6">Send SOL</h2>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label class="block text-sm font-medium mb-2">Recipient Address</label>
          <input
            v-model="sendForm.toAddress"
            type="text"
            placeholder="Enter Solana address"
            class="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-lg focus:outline-none focus:border-lumen-primary text-white placeholder-gray-400"
          />
        </div>
        <div>
          <label class="block text-sm font-medium mb-2">Amount (SOL)</label>
          <input
            v-model.number="sendForm.amount"
            type="number"
            step="0.001"
            placeholder="0.0"
            class="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-lg focus:outline-none focus:border-lumen-primary text-white placeholder-gray-400"
          />
        </div>
      </div>
      <button
        @click="handleSendSol"
        :disabled="sending || !sendForm.toAddress || !sendForm.amount"
        class="mt-6 px-6 py-3 bg-gradient-lumen rounded-lg font-medium hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed"
      >
        <span v-if="!sending">Send SOL</span>
        <span v-else>Sending...</span>
      </button>
      <p v-if="sendError" class="mt-4 text-sm text-red-400">{{ sendError }}</p>
      <p v-if="sendSuccess" class="mt-4 text-sm text-green-400">Transaction sent! Signature: {{ sendSuccess }}</p>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { Wallet, Zap, Database, Globe, CreditCard } from 'lucide-vue-next'
import WalletConnect from '../components/WalletConnect.vue'
import { sendSol, isWalletConnected as checkWalletConnected } from '../services/wallet'

const isWalletConnected = computed(() => checkWalletConnected())

const integrations = [
  {
    id: 1,
    name: 'Phantom Wallet',
    description: 'Solana wallet integration',
    icon: Wallet,
    connected: true
  },
  {
    id: 2,
    name: 'Stripe',
    description: 'Payment processing',
    icon: CreditCard,
    connected: false
  },
  {
    id: 3,
    name: 'Webhook API',
    description: 'Custom webhook endpoints',
    icon: Zap,
    connected: false
  },
  {
    id: 4,
    name: 'Database',
    description: 'Connect external database',
    icon: Database,
    connected: false
  },
  {
    id: 5,
    name: 'External API',
    description: 'Third-party API integration',
    icon: Globe,
    connected: false
  },
]

const sendForm = ref({
  toAddress: '',
  amount: 0
})

const sending = ref(false)
const sendError = ref('')
const sendSuccess = ref('')

const handleSendSol = async () => {
  try {
    sending.value = true
    sendError.value = ''
    sendSuccess.value = ''
    
    const result = await sendSol(sendForm.value.toAddress, sendForm.value.amount)
    sendSuccess.value = result.signature
    sendForm.value = { toAddress: '', amount: 0 }
  } catch (err) {
    sendError.value = err.message || 'Failed to send transaction'
    console.error('Send error:', err)
  } finally {
    sending.value = false
  }
}
</script>

