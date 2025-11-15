<template>
  <div class="glass rounded-xl p-6">
    <div class="flex items-center justify-between mb-6">
      <h2 class="text-xl font-bold">Solana Wallet</h2>
      <div v-if="isConnected" class="flex items-center gap-2">
        <div class="w-2 h-2 rounded-full bg-green-400"></div>
        <span class="text-sm text-green-400">Connected</span>
      </div>
    </div>

    <div v-if="!isConnected" class="text-center py-8">
      <div class="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-lumen flex items-center justify-center">
        <Wallet class="w-8 h-8 text-white" />
      </div>
      <h3 class="text-lg font-semibold mb-2">Connect Phantom Wallet</h3>
      <p class="text-sm text-gray-400 mb-6">Connect your Phantom wallet to manage Solana transactions</p>
      <button
        @click="handleConnect"
        :disabled="connecting"
        class="px-6 py-3 bg-gradient-lumen rounded-lg font-medium hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed"
      >
        <span v-if="!connecting">Connect Phantom</span>
        <span v-else>Connecting...</span>
      </button>
      <p v-if="error" class="mt-4 text-sm text-red-400">{{ error }}</p>
    </div>

    <div v-else class="space-y-4">
      <div class="p-4 rounded-lg bg-white/5 border border-white/10">
        <p class="text-xs text-gray-400 mb-1">Wallet Address</p>
        <div class="flex items-center gap-2">
          <p class="text-sm font-mono">{{ formatAddress(walletAddress) }}</p>
          <button
            @click="copyAddress"
            class="p-1 hover:bg-white/10 rounded transition-colors"
          >
            <Copy class="w-4 h-4 text-gray-400" />
          </button>
        </div>
      </div>

      <div class="p-4 rounded-lg bg-white/5 border border-white/10">
        <p class="text-xs text-gray-400 mb-1">Balance</p>
        <p class="text-2xl font-bold">{{ formatSol(balance) }} SOL</p>
        <p class="text-xs text-gray-400 mt-1">≈ ${{ formatUSD(balance * solPrice) }}</p>
      </div>

      <div class="grid grid-cols-2 gap-3">
        <button
          @click="refreshBalance"
          :disabled="loading"
          class="px-4 py-2 bg-white/10 rounded-lg hover:bg-white/20 transition-colors disabled:opacity-50"
        >
          <RefreshCw :class="['w-4 h-4 mx-auto', loading ? 'animate-spin' : '']" />
        </button>
        <button
          @click="handleDisconnect"
          class="px-4 py-2 bg-red-500/20 text-red-400 rounded-lg hover:bg-red-500/30 transition-colors"
        >
          Disconnect
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { Wallet, Copy, RefreshCw } from 'lucide-vue-next'
import { 
  connectPhantom, 
  disconnectPhantom, 
  getWalletBalance, 
  isWalletConnected, 
  getWalletAddress 
} from '../services/wallet'

const isConnected = ref(false)
const walletAddress = ref(null)
const balance = ref(0)
const connecting = ref(false)
const loading = ref(false)
const error = ref('')
const solPrice = ref(150) // Mock SOL price, in production fetch from API

const formatAddress = (address) => {
  if (!address) return ''
  return `${address.slice(0, 4)}...${address.slice(-4)}`
}

const formatSol = (amount) => {
  return amount.toFixed(4)
}

const formatUSD = (amount) => {
  return amount.toFixed(2)
}

const checkConnection = () => {
  isConnected.value = isWalletConnected()
  if (isConnected.value) {
    walletAddress.value = getWalletAddress()
    refreshBalance()
  }
}

const handleConnect = async () => {
  try {
    connecting.value = true
    error.value = ''
    const result = await connectPhantom()
    isConnected.value = result.connected
    walletAddress.value = result.publicKey
    await refreshBalance()
  } catch (err) {
    error.value = err.message || 'Failed to connect wallet'
    console.error('Connection error:', err)
  } finally {
    connecting.value = false
  }
}

const handleDisconnect = async () => {
  try {
    await disconnectPhantom()
    isConnected.value = false
    walletAddress.value = null
    balance.value = 0
  } catch (err) {
    console.error('Disconnect error:', err)
  }
}

const refreshBalance = async () => {
  if (!walletAddress.value) return
  
  try {
    loading.value = true
    balance.value = await getWalletBalance(walletAddress.value)
  } catch (err) {
    console.error('Error fetching balance:', err)
    error.value = 'Failed to fetch balance'
  } finally {
    loading.value = false
  }
}

const copyAddress = async () => {
  if (walletAddress.value) {
    await navigator.clipboard.writeText(walletAddress.value)
    // You could add a toast notification here
  }
}

// Listen for wallet events
const handleWalletChange = () => {
  checkConnection()
}

onMounted(() => {
  checkConnection()
  if (window.solana) {
    window.solana.on('connect', handleWalletChange)
    window.solana.on('disconnect', handleWalletChange)
  }
})

onUnmounted(() => {
  if (window.solana) {
    window.solana.off('connect', handleWalletChange)
    window.solana.off('disconnect', handleWalletChange)
  }
})
</script>

