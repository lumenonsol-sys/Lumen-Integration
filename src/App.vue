<template>
  <div class="min-h-screen bg-lumen-dark flex">
    <Sidebar :isOpen="sidebarOpen" @close="sidebarOpen = false" />
    <div class="flex-1 flex flex-col lg:ml-64 w-full">
      <Header @menu-click="sidebarOpen = !sidebarOpen" />
      <main class="flex-1 p-4 md:p-6 lg:p-8 w-full max-w-full overflow-x-hidden">
        <RouterView />
      </main>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { RouterView } from 'vue-router'
import Sidebar from './components/Sidebar.vue'
import Header from './components/Header.vue'

const sidebarOpen = ref(false)
</script>

