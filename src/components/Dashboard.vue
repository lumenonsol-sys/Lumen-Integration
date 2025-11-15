<template>
  <div class="space-y-6 w-full">
    <!-- Balance Card -->
    <BalanceCard />
    
    <!-- Stats Grid -->
    <StatsGrid />
    
    <!-- Main Content Grid -->
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start w-full">
      <!-- Recent Transactions - Takes 9 columns on large screens -->
      <div class="lg:col-span-9 min-w-0 w-full">
        <RecentTransactions />
      </div>
      
      <!-- Right Sidebar - Takes 3 columns on large screens -->
      <div class="lg:col-span-3 space-y-6 w-full">
        <QuickActions />
        <PaymentMethods />
      </div>
    </div>
  </div>
</template>

<script setup>
import BalanceCard from './BalanceCard.vue'
import StatsGrid from './StatsGrid.vue'
import RecentTransactions from './RecentTransactions.vue'
import PaymentMethods from './PaymentMethods.vue'
import QuickActions from './QuickActions.vue'
</script>

