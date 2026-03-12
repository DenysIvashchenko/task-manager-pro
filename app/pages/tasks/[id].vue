<template>
    <div>
        <p v-if="pending">Loading...</p>
        <p v-if="error">error</p>
        {{ todos?.title }}
        {{ todos?.id }}
    </div>
</template>

<script setup lang="ts">
import type { Todo } from '~/types/todo.type';
import { useTodosApi } from '~/composables/api/useTodosApi';
definePageMeta({
  middleware: 'auth'
})

const { id } = useRoute<string>().params
useHead({ title: `Tasks — ${id}` })

const { getTodo } = useTodosApi()

const { data: todos, pending, error } = await useAsyncData<Todo>( `todo-${id}`,() => getTodo(+id!))
</script>

<style scoped>

</style>