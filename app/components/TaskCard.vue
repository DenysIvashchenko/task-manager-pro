<template>
  <div
    class="flex items-center gap-4 p-4 rounded-xl border transition-colors group cursor-pointer"
    :class="todo.completed
      ? 'border-slate-700 bg-slate-800/50'
      : 'border-slate-700 bg-slate-800 hover:border-slate-500'"
  >
    <div
      class="flex-shrink-0 w-2 h-10 rounded-full transition-colors"
      :class="todo.completed ? 'bg-emerald-500' : 'bg-indigo-500'"
    />

    <div class="flex-1 min-w-0">
      <p
        class="font-medium text-sm transition-colors"
        :class="todo.completed ? 'line-through text-slate-500' : 'text-slate-100'"
      >
        {{ todo.title }}
      </p>
      <p v-if="todo.description" class="text-xs text-slate-400 mt-0.5 truncate">
        {{ todo.description }}
      </p>
    </div>

    <UBadge
      :color="todo.completed ? 'success' : 'info'"
      variant="subtle"
      size="sm"
      class="flex-shrink-0"
    >
      {{ todo.completed ? 'Done' : 'Pending' }}
    </UBadge>
  </div>
</template>

<script setup lang="ts">
import type { Todo } from '~/types/todo.type'

const todo = defineProps<Todo>()
</script>