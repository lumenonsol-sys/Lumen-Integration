<template>
  <header class="glass sticky top-0 z-50 p-4 md:p-6 rounded-lg mb-4 md:mb-6">
    <div class="flex items-center justify-between">
      <div class="flex items-center gap-4">
        <button
          @click="$emit('menuClick')"
          class="lg:hidden p-2 hover:bg-white/10 rounded-lg transition-colors"
        >
          <Menu class="w-6 h-6" />
        </button>
        <div class="relative hidden md:block">
          <Search class="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="Search transactions, payments..."
            class="pl-10 pr-4 py-2 bg-white/5 border border-white/10 rounded-lg focus:outline-none focus:border-lumen-primary focus:ring-2 focus:ring-lumen-primary/20 w-64 lg:w-96 text-white placeholder-gray-400"
          />
        </div>
      </div>
      
      <div class="flex items-center gap-3 md:gap-4">
        <button class="relative p-2 hover:bg-white/10 rounded-lg transition-colors">
          <Bell class="w-5 h-5 md:w-6 md:h-6" />
          <span class="absolute top-1 right-1 w-2 h-2 bg-lumen-primary rounded-full"></span>
        </button>
        <div class="flex items-center gap-3 p-2 hover:bg-white/10 rounded-lg transition-colors cursor-pointer">
          <div class="w-8 h-8 md:w-10 md:h-10 rounded-full bg-gradient-lumen flex items-center justify-center">
            <User class="w-4 h-4 md:w-5 md:h-5" />
          </div>
          <div class="hidden md:block text-left">
            <p class="text-sm font-medium">John Doe</p>
            <p class="text-xs text-gray-400">Admin</p>
          </div>
        </div>
      </div>
    </div>
  </header>
</template>

<script setup>
import { Bell, Menu, Search, User } from 'lucide-vue-next'

defineEmits(['menuClick'])
</script>

