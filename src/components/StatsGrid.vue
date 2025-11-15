<template>
  <div class="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
    <div
      v-for="(stat, index) in statsData"
      :key="index"
      class="glass p-4 md:p-6 rounded-xl hover:scale-105 transition-transform duration-200"
    >
      <div class="flex items-center justify-between mb-4">
        <div :class="['p-3 rounded-lg', getColorClasses(stat.color).split(' ')[0]]">
          <component 
            :is="stat.icon" 
            :class="['w-5 h-5 md:w-6 md:h-6', getColorClasses(stat.color).split(' ')[1]]" 
          />
        </div>
        <span class="text-xs font-medium px-2 py-1 rounded-full bg-green-500/20 text-green-400">
          {{ stat.change }}
        </span>
      </div>
      <h3 class="text-2xl md:text-3xl font-bold mb-1">{{ stat.value }}</h3>
      <p class="text-sm text-gray-400">{{ stat.label }}</p>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { CreditCard, Users, TrendingUp, DollarSign } from 'lucide-vue-next'
import { dashboardAPI } from '../services/api'

const stats = ref(null)

const statsData = computed(() => {
  if (!stats.value) {
    return [
      { icon: DollarSign, label: 'Total Revenue', value: '$0', change: '+0%', color: 'lumen-primary' },
      { icon: CreditCard, label: 'Active Cards', value: '0', change: '+0', color: 'lumen-secondary' },
      { icon: Users, label: 'Customers', value: '0', change: '+0%', color: 'green-400' },
      { icon: TrendingUp, label: 'Growth Rate', value: '0%', change: '+0%', color: 'yellow-400' },
    ]
  }

  return [
    {
      icon: DollarSign,
      label: 'Total Revenue',
      value: formatCurrency(stats.value.totalRevenue),
      change: `+${stats.value.revenueChange}%`,
      color: 'lumen-primary'
    },
    {
      icon: CreditCard,
      label: 'Active Cards',
      value: stats.value.activeCards.toString(),
      change: `+${stats.value.cardsChange}`,
      color: 'lumen-secondary'
    },
    {
      icon: Users,
      label: 'Customers',
      value: formatNumber(stats.value.customers),
      change: `+${stats.value.customersChange}%`,
      color: 'green-400'
    },
    {
      icon: TrendingUp,
      label: 'Growth Rate',
      value: `${stats.value.growthRate}%`,
      change: `+${stats.value.growthChange}%`,
      color: 'yellow-400'
    },
  ]
})

const formatCurrency = (amount) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  }).format(amount)
}

const formatNumber = (num) => {
  return new Intl.NumberFormat('en-US').format(num)
}

const getColorClasses = (color) => {
  const colorMap = {
    'lumen-primary': 'bg-lumen-primary/20 text-lumen-primary',
    'lumen-secondary': 'bg-lumen-secondary/20 text-lumen-secondary',
    'green-400': 'bg-green-400/20 text-green-400',
    'yellow-400': 'bg-yellow-400/20 text-yellow-400',
  }
  return colorMap[color] || 'bg-gray-400/20 text-gray-400'
}

const fetchStats = async () => {
  try {
    const data = await dashboardAPI.getOverview()
    stats.value = data.stats
  } catch (error) {
    console.error('Error fetching stats:', error)
  }
}

onMounted(() => {
  fetchStats()
})
</script>

