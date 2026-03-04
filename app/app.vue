<template>
  <UApp>
    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>
  </UApp>
</template>
<script setup lang="ts">
import { useAuth } from './composables/api/useAuth'

const { fetchUser } = useAuth()

await useAsyncData('init-user', fetchUser)

</script>