<template>
    <div class="flex flex-col gap-2">
        <div class="flex items-center justify-center">
            <CreateTodo/>
        </div>
        
        <USeparator />
        <NuxtLink v-for="todo in todos" :key="todo.id" :to="`tasks/${todo.id}`">
            <TaskCard v-bind="todo"/>
        </NuxtLink>
    </div>

</template>

<script setup lang="ts">
import { useTodosApi } from '~/composables/api/useTodosApi';

definePageMeta({
  middleware: 'auth'
})

const { getTodos,  } = useTodosApi()
const { data: todos } = await useAsyncData('todos', () => getTodos())

</script>

<style scoped>

</style>