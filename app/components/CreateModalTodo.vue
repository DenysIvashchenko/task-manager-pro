<template>
  <UButton icon="i-lucide-plus" @click="isOpen = true">
    New Todo
  </UButton>

  <UModal v-model:open="isOpen" title="Create Todo" :ui="{ footer: 'justify-end' }">
    <template #body>
      <UForm :state="state" class="space-y-4" @submit.prevent="onSubmit">
        <UFormField label="Title" name="title">
          <UInput
            v-model="state.title"
            placeholder="Enter title..."
            class="w-full"
          />
        </UFormField>

        <UFormField label="Description" name="description">
          <UInput
            v-model="state.description"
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

        <div class="flex justify-end gap-3 pt-2">
          <UButton color="neutral" variant="outline" @click="isOpen = false">
            Cancel
          </UButton>
          <UButton type="submit" color="primary">
            Save Todo
          </UButton>
        </div>
      </UForm>
    </template>
  </UModal>
</template>

<script setup lang="ts">
import type { FormSubmitEvent } from '@nuxt/ui'
import { useTodosApi } from '~/composables/api/useTodosApi'
import type { Todo } from '~/types/todo.type'

const emit = defineEmits<{ created: [] }>()

const toast = useToast()
const { createTodo } = useTodosApi()

const isOpen = ref(false)

const state = reactive<Omit<Todo, 'id'>>({
  title: '',
  description: '',
  completed: false,
})

const completedOptions = [
  { label: '⬜  Not completed', value: false },
  { label: '✅  Completed', value: true },
]

function resetForm() {
  state.title = ''
  state.description = ''
  state.completed = false
}

const onSubmit = async (event: FormSubmitEvent<Omit<Todo, 'id'>>) => {
  try {
    await createTodo(event.data)
    await refreshNuxtData('todos')
    toast.add({
      title: 'Todo created',
      description: `"${event.data.title}" added successfully`,
      color: 'success',
    })
    resetForm()
    isOpen.value = false
    emit('created')
  } catch {
    toast.add({ title: 'Error', description: 'Failed to create todo', color: 'error' })
  }
}
</script>