<template>
  <div class="container mx-auto py-6 flex flex-col gap-4">

    <div class="flex items-center justify-between">
      <h1 class="text-2xl font-bold">My Tasks</h1>
      <CreateModalTodo />
    </div>

    <USeparator />

    <div v-if="!todos?.length" class="text-center py-12 text-slate-400">
      No tasks yet. Create your first one!
    </div>

    <NuxtLink
      v-for="todo in todos"
      :key="todo.id"
      :to="`/tasks/${todo.id}`"
    >
      <TaskCard v-bind="todo" />
    </NuxtLink>

  </div>
</template>

<script setup lang="ts">
import { useTodosApi } from '~/composables/api/useTodosApi'
useHead({ title: 'Tasks — TaskFlow' })

definePageMeta({ middleware: 'auth' })

const { getTodos } = useTodosApi()
const { data: todos } = await useAsyncData('todos', () => getTodos())
</script>