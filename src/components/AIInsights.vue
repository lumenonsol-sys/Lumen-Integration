<template>
  <div class="glass rounded-xl p-6">
    <div class="flex items-center justify-between mb-6">
      <div class="flex items-center gap-3">
        <div class="w-10 h-10 rounded-lg bg-gradient-lumen flex items-center justify-center">
          <Brain class="w-6 h-6 text-white" />
        </div>
        <div>
          <h2 class="text-xl font-bold">AI Insights</h2>
          <p class="text-xs text-gray-400">Powered by Machine Learning</p>
        </div>
      </div>
      <button
        @click="refreshInsights"
        :disabled="loading"
        class="p-2 hover:bg-white/10 rounded-lg transition-colors disabled:opacity-50"
      >
        <RefreshCw :class="['w-5 h-5', loading ? 'animate-spin' : '']" />
      </button>
    </div>

    <div v-if="loading && !insights" class="flex items-center justify-center py-12">
      <div class="text-center">
        <div class="w-12 h-12 border-4 border-lumen-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
        <p class="text-sm text-gray-400">Analyzing your data...</p>
      </div>
    </div>

    <div v-else-if="insights" class="space-y-4">
      <!-- Spending Pattern -->
      <div class="p-4 rounded-lg bg-white/5 border border-white/10">
        <div class="flex items-center gap-2 mb-2">
          <TrendingDown class="w-4 h-4 text-yellow-400" />
          <h3 class="font-semibold text-sm">Spending Pattern</h3>
        </div>
        <p class="text-sm text-gray-300">{{ insights.spendingPattern }}</p>
      </div>

      <!-- Top Categories -->
      <div class="p-4 rounded-lg bg-white/5 border border-white/10">
        <div class="flex items-center gap-2 mb-3">
          <PieChart class="w-4 h-4 text-lumen-primary" />
          <h3 class="font-semibold text-sm">Top Categories</h3>
        </div>
        <div class="space-y-2">
          <div
            v-for="(category, index) in insights.topCategories"
            :key="index"
            class="flex items-center justify-between"
          >
            <span class="text-sm text-gray-300">{{ category.name }}</span>
            <span class="text-sm font-semibold text-lumen-primary">{{ category.percentage }}%</span>
          </div>
        </div>
      </div>

      <!-- Recommendations -->
      <div class="p-4 rounded-lg bg-gradient-lumen/20 border border-lumen-primary/30">
        <div class="flex items-center gap-2 mb-3">
          <Lightbulb class="w-4 h-4 text-yellow-400" />
          <h3 class="font-semibold text-sm">AI Recommendations</h3>
        </div>
        <ul class="space-y-2">
          <li
            v-for="(recommendation, index) in insights.recommendations"
            :key="index"
            class="text-sm text-gray-200 flex items-start gap-2"
          >
            <span class="text-lumen-primary mt-1">•</span>
            <span>{{ recommendation }}</span>
          </li>
        </ul>
      </div>

      <!-- Anomaly Detection -->
      <div v-if="insights.anomalies && insights.anomalies.length > 0" class="p-4 rounded-lg bg-red-500/10 border border-red-500/30">
        <div class="flex items-center gap-2 mb-3">
          <AlertTriangle class="w-4 h-4 text-red-400" />
          <h3 class="font-semibold text-sm text-red-400">Anomalies Detected</h3>
        </div>
        <ul class="space-y-2">
          <li
            v-for="(anomaly, index) in insights.anomalies"
            :key="index"
            class="text-sm text-gray-200"
          >
            {{ anomaly }}
          </li>
        </ul>
      </div>
    </div>

    <div v-else class="text-center py-8 text-gray-400">
      <p class="text-sm">No insights available. Start making transactions to get AI-powered insights.</p>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { Brain, RefreshCw, TrendingDown, PieChart, Lightbulb, AlertTriangle } from 'lucide-vue-next'
import { aiService } from '../services/ai'

const insights = ref(null)
const loading = ref(false)

const fetchInsights = async () => {
  try {
    loading.value = true
    const data = await aiService.getInsights()
    insights.value = data.insights
  } catch (error) {
    console.error('Error fetching insights:', error)
    // Fallback mock data
    insights.value = {
      spendingPattern: 'Your spending has increased by 15% compared to last month. Most expenses are in Food & Dining.',
      topCategories: [
        { name: 'Food & Dining', percentage: 35 },
        { name: 'Shopping', percentage: 25 },
        { name: 'Transportation', percentage: 20 },
        { name: 'Bills & Utilities', percentage: 15 },
        { name: 'Entertainment', percentage: 5 }
      ],
      recommendations: [
        'Consider setting a monthly budget for Food & Dining',
        'You could save $200/month by reducing shopping expenses',
        'Set up automatic savings for 10% of your income'
      ],
      anomalies: []
    }
  } finally {
    loading.value = false
  }
}

const refreshInsights = async () => {
  await fetchInsights()
}

onMounted(() => {
  fetchInsights()
})
</script>

