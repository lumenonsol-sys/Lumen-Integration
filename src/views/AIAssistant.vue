<template>
  <div class="space-y-6">
    <div class="flex items-center justify-between">
      <div>
        <h1 class="text-3xl font-bold mb-2 flex items-center gap-3">
          <Sparkles class="w-8 h-8 text-lumen-primary" />
          AI Assistant
        </h1>
        <p class="text-gray-400">Get intelligent insights and recommendations powered by AI</p>
      </div>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <!-- AI Chat Assistant -->
      <div class="lg:col-span-2">
        <AIChatAssistant />
      </div>

      <!-- AI Insights -->
      <div class="lg:col-span-1">
        <AIInsights />
      </div>
    </div>

    <!-- AI Agents Section -->
    <div class="glass rounded-xl p-6">
      <h2 class="text-xl font-bold mb-4">AI Agents (Python-powered)</h2>
      <AIAgents />
    </div>

    <!-- AI Features Grid -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      <div
        v-for="feature in aiFeatures"
        :key="feature.id"
        class="glass rounded-xl p-6 hover:scale-105 transition-transform cursor-pointer"
        @click="handleFeatureClick(feature)"
      >
        <div class="w-12 h-12 rounded-lg bg-gradient-lumen/20 flex items-center justify-center mb-4">
          <component :is="feature.icon" class="w-6 h-6 text-lumen-primary" />
        </div>
        <h3 class="font-semibold mb-2">{{ feature.title }}</h3>
        <p class="text-sm text-gray-400">{{ feature.description }}</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { Sparkles, Brain, BarChart3, Shield, Zap, TrendingUp, AlertCircle, FileText } from 'lucide-vue-next'
import AIChatAssistant from '../components/AIChatAssistant.vue'
import AIInsights from '../components/AIInsights.vue'
import AIAgents from '../components/AIAgents.vue'
import { aiService } from '../services/ai'

const aiFeatures = [
  {
    id: 1,
    title: 'Transaction Analysis',
    description: 'AI-powered analysis of your spending patterns',
    icon: BarChart3,
    action: 'analyze'
  },
  {
    id: 2,
    title: 'Fraud Detection',
    description: 'Detect suspicious transactions automatically',
    icon: Shield,
    action: 'detect'
  },
  {
    id: 3,
    title: 'Smart Categorization',
    description: 'Automatically categorize your transactions',
    icon: Zap,
    action: 'categorize'
  },
  {
    id: 4,
    title: 'Expense Prediction',
    description: 'Predict future expenses using ML models',
    icon: TrendingUp,
    action: 'predict'
  },
  {
    id: 5,
    title: 'Anomaly Detection',
    description: 'Identify unusual spending patterns',
    icon: AlertCircle,
    action: 'anomalies'
  },
  {
    id: 6,
    title: 'Financial Reports',
    description: 'Generate AI-powered financial reports',
    icon: FileText,
    action: 'report'
  },
  {
    id: 7,
    title: 'Smart Recommendations',
    description: 'Get personalized financial advice',
    icon: Brain,
    action: 'recommendations'
  },
  {
    id: 8,
    title: 'Budget Optimization',
    description: 'AI-suggested budget improvements',
    icon: TrendingUp,
    action: 'budget'
  }
]

const handleFeatureClick = async (feature) => {
  try {
    switch (feature.action) {
      case 'analyze':
        // Trigger transaction analysis
        console.log('Analyzing transactions...')
        break
      case 'detect':
        // Trigger fraud detection
        console.log('Detecting fraud...')
        break
      case 'categorize':
        // Trigger categorization
        console.log('Categorizing transactions...')
        break
      case 'predict':
        const prediction = await aiService.predictExpenses(30)
        alert(`Predicted expenses for next 30 days: $${prediction.predictedAmount}`)
        break
      case 'anomalies':
        // Trigger anomaly detection
        console.log('Detecting anomalies...')
        break
      case 'report':
        const report = await aiService.generateReport('monthly')
        alert('Report generated! Check your downloads.')
        break
      case 'recommendations':
        const recommendations = await aiService.getRecommendations('user123')
        alert(`Recommendations: ${recommendations.recommendations.join(', ')}`)
        break
      default:
        console.log('Feature clicked:', feature.title)
    }
  } catch (error) {
    console.error('Error executing feature:', error)
    alert('Feature coming soon!')
  }
}
</script>

