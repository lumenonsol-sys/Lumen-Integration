<template>
  <div class="glass rounded-xl p-4 md:p-6 w-full">
    <h2 class="text-xl md:text-2xl font-bold mb-6">Quick Actions</h2>
    
    <div class="grid grid-cols-2 gap-3 w-full">
      <button
        v-for="(action, index) in actions"
        :key="index"
        :class="[
          'group relative p-4 rounded-xl',
          action.gradientClass,
          'hover:scale-105 transition-all duration-200 overflow-hidden'
        ]"
      >
        <div class="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors"></div>
        <div class="relative z-10 flex flex-col items-center gap-2">
          <div class="p-3 rounded-lg bg-white/20 backdrop-blur-sm">
            <component :is="action.icon" class="w-6 h-6 text-white" />
          </div>
          <span class="text-sm font-semibold text-white">{{ action.label }}</span>
        </div>
      </button>
    </div>
  </div>
</template>

<script setup>
import { Send, Download, Upload, QrCode } from 'lucide-vue-next'

const actions = [
  {
    icon: Send,
    label: 'Send Money',
    gradientClass: 'bg-gradient-to-br from-lumen-primary to-lumen-secondary'
  },
  {
    icon: Download,
    label: 'Request',
    gradientClass: 'bg-gradient-to-br from-green-400 to-emerald-500'
  },
  {
    icon: Upload,
    label: 'Deposit',
    gradientClass: 'bg-gradient-to-br from-blue-400 to-cyan-500'
  },
  {
    icon: QrCode,
    label: 'Scan QR',
    gradientClass: 'bg-gradient-to-br from-purple-400 to-pink-500'
  },
]
</script>

