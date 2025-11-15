<template>
  <div class="relative overflow-hidden rounded-2xl glass p-6 md:p-8">
    <!-- Background Gradient Effect -->
    <div class="absolute inset-0 bg-gradient-to-br from-lumen-primary/20 via-lumen-secondary/20 to-transparent opacity-50"></div>
    
    <div class="relative z-10">
      <div class="flex items-center justify-between mb-6">
        <div>
          <p class="text-gray-400 text-sm mb-1">Total Balance</p>
          <div class="flex items-center gap-2">
            <h2 class="text-3xl md:text-4xl font-bold">
              {{ showBalance ? formatCurrency(balance?.totalBalance || 0) : '•••••••' }}
            </h2>
            <button
              @click="showBalance = !showBalance"
              class="p-1 hover:bg-white/10 rounded transition-colors"
            >
              <EyeOff v-if="showBalance" class="w-5 h-5 text-gray-400" />
              <Eye v-else class="w-5 h-5 text-gray-400" />
            </button>
          </div>
        </div>
        <div class="hidden md:flex items-center gap-2 px-4 py-2 rounded-lg bg-lumen-primary/20 border border-lumen-primary/30">
          <TrendingUp class="w-5 h-5 text-lumen-primary" />
          <span class="text-sm font-medium text-lumen-primary">+{{ balance?.balanceChange || 0 }}%</span>
        </div>
      </div>

      <div class="grid grid-cols-2 md:grid-cols-3 gap-4 mt-8">
        <div class="p-4 rounded-lg bg-white/5 border border-white/10">
          <div class="flex items-center gap-2 mb-2">
            <ArrowUpRight class="w-4 h-4 text-green-400" />
            <span class="text-xs text-gray-400">Income</span>
          </div>
          <p class="text-lg font-semibold">{{ formatCurrency(balance?.income || 0) }}</p>
          <p class="text-xs text-green-400 mt-1">+{{ balance?.incomeChange || 0 }}% from last month</p>
        </div>
        
        <div class="p-4 rounded-lg bg-white/5 border border-white/10">
          <div class="flex items-center gap-2 mb-2">
            <ArrowDownRight class="w-4 h-4 text-red-400" />
            <span class="text-xs text-gray-400">Expenses</span>
          </div>
          <p class="text-lg font-semibold">{{ formatCurrency(balance?.expenses || 0) }}</p>
          <p class="text-xs text-red-400 mt-1">{{ balance?.expensesChange || 0 }}% from last month</p>
        </div>
        
        <div class="p-4 rounded-lg bg-white/5 border border-white/10 col-span-2 md:col-span-1">
          <div class="flex items-center gap-2 mb-2">
            <div class="w-4 h-4 rounded-full bg-lumen-primary"></div>
            <span class="text-xs text-gray-400">Savings</span>
          </div>
          <p class="text-lg font-semibold">{{ formatCurrency(balance?.savings || 0) }}</p>
          <p class="text-xs text-lumen-primary mt-1">+{{ balance?.savingsChange || 0 }}% from last month</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { Eye, EyeOff, TrendingUp, ArrowUpRight, ArrowDownRight } from 'lucide-vue-next'
import { dashboardAPI } from '../services/api'

const showBalance = ref(true)
const balance = ref(null)
const loading = ref(true)

const formatCurrency = (amount) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  }).format(amount)
}

const fetchBalance = async () => {
  try {
    loading.value = true
    const data = await dashboardAPI.getOverview()
    balance.value = data.balance
  } catch (error) {
    console.error('Error fetching balance:', error)
  } finally {
    loading.value = false
  }
}

onMounted(() => {
  fetchBalance()
})

defineExpose({
  refresh: fetchBalance
})
</script>

