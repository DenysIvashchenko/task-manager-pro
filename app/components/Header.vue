<template>
  <header class="shadow-sm bg-slate-700 px-6 py-3">
    <div class="container mx-auto flex items-center justify-between">
      <NuxtLink to="/" class="text-white font-bold text-lg tracking-tight">
        TaskFlow
      </NuxtLink>
      <nav>
        <ul class="flex items-center gap-6">
          <li>
            <NuxtLink to="/" class="nav-link">Home</NuxtLink>
          </li>
          <li>
            <NuxtLink to="/about" class="nav-link">About</NuxtLink>
          </li>
          
          <template v-if="user">
            <li>
              <NuxtLink to="/tasks" class="nav-link">Tasks</NuxtLink>
            </li>
            <li class="flex items-center gap-3 pl-4 border-l border-slate-500">
              <span class="text-slate-300 text-sm">{{ user.email }}</span>
              <UButton size="sm" color="neutral" variant="outline" @click="logout">
                Logout
              </UButton>
            </li>
          </template>

          <template v-else>
            <li>
              <NuxtLink to="/login" class="nav-link">Login</NuxtLink>
            </li>
            <li>
              <UButton size="sm" @click="navigateTo('/register')">
                Get started
              </UButton>
            </li>
          </template>
        </ul>
      </nav>
    </div>

  </header>
</template>

<script setup lang="ts">
import { useAuth } from '~/composables/api/useAuth';

const {user, logout} = useAuth()
</script>

<style scoped>
header {
  padding: 10px;
}
.nav li {
  list-style: none;
}
</style>