<template>
  <div class="glass rounded-xl p-4 md:p-6 w-full">
    <h2 class="text-xl md:text-2xl font-bold mb-6">Payment Methods</h2>
    
    <div class="space-y-3 w-full">
      <div
        v-for="card in cards"
        :key="card.id"
        :class="[
          'relative p-4 rounded-lg border-2 transition-all',
          card.primary
            ? 'border-lumen-primary bg-gradient-lumen/10'
            : 'border-white/10 bg-white/5'
        ]"
      >
        <div class="flex items-center justify-between mb-3">
          <div class="flex items-center gap-2">
            <CreditCard class="w-5 h-5 text-lumen-primary" />
            <span class="font-semibold text-sm">{{ card.type }}</span>
          </div>
          <span
            v-if="card.primary"
            class="px-2 py-1 text-xs rounded-full bg-lumen-primary/20 text-lumen-primary"
          >
            Primary
          </span>
        </div>
        <p class="text-lg font-bold mb-1">{{ card.number }}</p>
        <div class="flex items-center justify-between text-xs text-gray-400">
          <span>{{ card.name }}</span>
          <span>{{ card.expiry }}</span>
        </div>
      </div>
      
      <button 
        @click="handleAddCard"
        class="w-full p-4 rounded-lg border-2 border-dashed border-white/20 hover:border-lumen-primary/50 hover:bg-lumen-primary/5 transition-all flex items-center justify-center gap-2 text-gray-400 hover:text-lumen-primary"
      >
        <Plus class="w-5 h-5" />
        <span class="font-medium">Add New Card</span>
      </button>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { CreditCard, Plus } from 'lucide-vue-next'
import { dashboardAPI } from '../services/api'

const cards = ref([])
const loading = ref(true)

const fetchPaymentMethods = async () => {
  try {
    loading.value = true
    const data = await dashboardAPI.getPaymentMethods()
    cards.value = data.cards
  } catch (error) {
    console.error('Error fetching payment methods:', error)
  } finally {
    loading.value = false
  }
}

const handleAddCard = async () => {
  // This would typically open a modal/form
  // For now, just refresh the list
  await fetchPaymentMethods()
}

onMounted(() => {
  fetchPaymentMethods()
})

defineExpose({
  refresh: fetchPaymentMethods
})
</script>

