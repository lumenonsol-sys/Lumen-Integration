<template>
  <div class="glass rounded-xl p-4 md:p-6">
    <div class="flex items-center justify-between mb-6">
      <h2 class="text-xl md:text-2xl font-bold">Recent Transactions</h2>
      <button class="p-2 hover:bg-white/10 rounded-lg transition-colors">
        <Filter class="w-5 h-5" />
      </button>
    </div>

    <div class="space-y-3">
      <div
        v-for="transaction in transactions"
        :key="transaction.id"
        class="flex items-center gap-4 p-4 rounded-lg bg-white/5 border border-white/10 hover:bg-white/10 transition-all cursor-pointer group"
      >
        <div class="w-12 h-12 rounded-lg bg-gradient-lumen/20 flex items-center justify-center text-2xl flex-shrink-0">
          {{ transaction.icon }}
        </div>
        
        <div class="flex-1 min-w-0">
          <div class="flex items-center gap-2 mb-1">
            <h3 class="font-semibold text-sm md:text-base truncate">
              {{ transaction.title }}
            </h3>
            <span
              v-if="transaction.status === 'pending'"
              class="px-2 py-0.5 text-xs rounded-full bg-yellow-500/20 text-yellow-400"
            >
              Pending
            </span>
          </div>
          <p class="text-xs md:text-sm text-gray-400 truncate">
            {{ transaction.description }}
          </p>
          <p class="text-xs text-gray-500 mt-1">{{ transaction.date }}</p>
        </div>

        <div class="flex items-center gap-3 flex-shrink-0">
          <div class="text-right">
            <p
              :class="[
                'font-bold text-sm md:text-base',
                transaction.type === 'income' ? 'text-green-400' : 'text-red-400'
              ]"
            >
              {{ transaction.amount }}
            </p>
          </div>
          <ArrowUpRight
            v-if="transaction.type === 'income'"
            class="w-5 h-5 text-green-400 flex-shrink-0"
          />
          <ArrowDownRight
            v-else
            class="w-5 h-5 text-red-400 flex-shrink-0"
          />
          <button class="p-1 hover:bg-white/10 rounded opacity-0 group-hover:opacity-100 transition-opacity">
            <MoreVertical class="w-4 h-4 text-gray-400" />
          </button>
        </div>
      </div>
    </div>

    <button class="w-full mt-6 py-3 rounded-lg border border-lumen-primary/30 text-lumen-primary hover:bg-lumen-primary/10 transition-colors font-medium">
      View All Transactions
    </button>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { ArrowUpRight, ArrowDownRight, MoreVertical, Filter } from 'lucide-vue-next'
import { dashboardAPI } from '../services/api'

const transactions = ref([])
const loading = ref(true)

const fetchTransactions = async () => {
  try {
    loading.value = true
    const data = await dashboardAPI.getTransactions(10)
    transactions.value = data.transactions
  } catch (error) {
    console.error('Error fetching transactions:', error)
  } finally {
    loading.value = false
  }
}

onMounted(() => {
  fetchTransactions()
})

defineExpose({
  refresh: fetchTransactions
})
</script>

