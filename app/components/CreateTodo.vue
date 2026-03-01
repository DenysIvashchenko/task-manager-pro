<template>
  <div class="space-y-4">
    <UForm
      ref="form"
      :state="state"
      class="space-y-4"
      @submit="onSubmit"
    >
      <UFormField label="Title" name="title">
        <UInput
          v-model="state.title"
          type="text"
          placeholder="Enter title..."
          class="w-full"
        />
      </UFormField>

      <UFormField label="Description" name="description">
        <UInput
          v-model="state.description"
          type="text"
          placeholder="Enter description..."
          class="w-full"
        />
      </UFormField>

      <UFormField label="Completed" name="completed">
        <USelect
          v-model="state.completed"
          :items="completedOptions"
          value-key="value"
          class="w-full"
        />
      </UFormField>

      <UButton type="submit" class="w-full" color="primary">
        Save Todo
      </UButton>
    </UForm>
  </div>
</template>

<script setup lang="ts">
import type { FormSubmitEvent } from '@nuxt/ui'
import { useTodosApi } from '~/composables/api/todos'
import type { Todo } from '~/types/todo.type'

const toast  = useToast()
const form   = useTemplateRef('form')
const { createTodo } = useTodosApi()

const state = reactive<Omit<Todo, 'id'>>({
  title:       '',
  description: '',
  completed:   false,
})

const completedOptions = [
  { label: '⬜  Not completed', value: false },
  { label: '✅  Completed',     value: true  },
]

const onSubmit = async (event: FormSubmitEvent<Omit<Todo, 'id'>>) => {
  try {
    await createTodo(event.data)
    await refreshNuxtData('todos')
    toast.add({
      title:       'Todo created',
      description: `"${event.data.title}" added successfully`,
      color:       'success',
    })

    state.title       = ''
    state.description = ''
    state.completed   = false
  } catch (err) {
    toast.add({
      title: 'Error',
      description: 'Failed to create todo',
      color: 'error',
    })
  }
}
</script>
<style scoped>

</style>