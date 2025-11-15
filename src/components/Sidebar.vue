<template>
  <!-- Overlay for mobile -->
  <Teleport to="body">
    <div
      v-if="isOpen"
      class="fixed inset-0 bg-black/50 z-40 lg:hidden"
      @click="$emit('close')"
    />
  </Teleport>
  
  <!-- Sidebar -->
  <aside
    :class="[
      'fixed lg:static inset-y-0 left-0 z-50 w-64 glass transform transition-transform duration-300 ease-in-out',
      isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
    ]"
  >
    <div class="flex flex-col h-full p-6">
      <!-- Logo -->
      <div class="flex items-center justify-between mb-8">
        <div class="flex items-center gap-3">
          <div class="w-10 h-10 rounded-lg bg-gradient-lumen flex items-center justify-center glow">
            <span class="text-xl font-bold">L</span>
          </div>
          <span class="text-xl font-bold bg-gradient-to-r from-lumen-primary to-lumen-secondary bg-clip-text text-transparent">
            Lumen
          </span>
        </div>
        <button
          @click="$emit('close')"
          class="lg:hidden p-1 hover:bg-white/10 rounded"
        >
          <X class="w-5 h-5" />
        </button>
      </div>

      <!-- Menu Items -->
      <nav class="flex-1">
        <ul class="space-y-2">
          <li v-for="(item, index) in menuItems" :key="index">
            <router-link
              :to="item.path"
              :class="[
                'flex items-center gap-3 px-4 py-3 rounded-lg transition-all',
                isActive(item.path)
                  ? 'bg-gradient-lumen text-white glow'
                  : 'text-gray-300 hover:bg-white/10 hover:text-white'
              ]"
            >
              <component :is="item.icon" class="w-5 h-5" />
              <span class="font-medium">{{ item.label }}</span>
            </router-link>
          </li>
        </ul>
      </nav>

      <!-- Footer -->
      <div class="mt-auto pt-6 border-t border-white/10">
        <div class="px-4 py-3 rounded-lg bg-gradient-lumen/20 border border-lumen-primary/30">
          <p class="text-sm font-medium mb-1">Upgrade to Pro</p>
          <p class="text-xs text-gray-400">Get access to all features</p>
        </div>
      </div>
    </div>
  </aside>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { 
  LayoutDashboard, 
  CreditCard, 
  ArrowLeftRight, 
  Wallet, 
  Settings, 
  HelpCircle,
  X,
  Plug,
  Code,
  Sparkles
} from 'lucide-vue-next'

defineProps({
  isOpen: {
    type: Boolean,
    default: false
  }
})

defineEmits(['close'])

const route = useRoute()

const isActive = (path) => {
  return route.path === path
}

const menuItems = [
  { icon: LayoutDashboard, label: 'Dashboard', path: '/' },
  { icon: Sparkles, label: 'AI Assistant', path: '/ai-assistant' },
  { icon: CreditCard, label: 'Payments', path: '/payments' },
  { icon: ArrowLeftRight, label: 'Transactions', path: '/transactions' },
  { icon: Plug, label: 'Integrations', path: '/integrations' },
  { icon: Code, label: 'Custom APIs', path: '/custom-apis' },
  { icon: Wallet, label: 'Wallet', path: '/wallet' },
  { icon: Settings, label: 'Settings', path: '/settings' },
  { icon: HelpCircle, label: 'Support', path: '/support' },
]
</script>

