<template>
  <UForm :validate="validate" :state="state" class="space-y-4" @submit.prevent="onSubmit">
    <UFormField label="Email" name="email">
      <UInput v-model="state.email" />
    </UFormField>

    <UFormField label="Password" name="password">
      <UInput v-model="state.password" type="password" />
    </UFormField>

    <UButton type="submit" :loading="loading">
      Submit
    </UButton>
  </UForm>
</template>

<script setup lang="ts">
import type { FormError, FormSubmitEvent } from '@nuxt/ui'
import { useAuth } from '~/composables/api/useAuth'
import { useAuthApi } from '~/composables/api/useAuthApi'

const { fetchUser } = useAuth()
const { login } = useAuthApi()

const loading = ref(false)
const state = reactive({
  email: '',
  password: ''
})

type Schema = typeof state

const validate = (state: Partial<Schema>): FormError[] => {
  const errors = []
  if (!state.email) errors.push({ name: 'email', message: 'Required' })
  if (!state.password) errors.push({ name: 'password', message: 'Required' })
  return errors
}

const toast = useToast()
const onSubmit = async (event: FormSubmitEvent<Schema>) => {
  try {
    loading.value = true

    await login({
      email: event.data.email,
      password: event.data.password
    })
    await fetchUser()    
    await navigateTo('/tasks')

  } catch (error: any) {
    toast.add({
      title: 'Error',
      description: error.data?.message || 'Login failed',
      color: 'error'
    })
  } finally {
    loading.value = false
  }
}
</script>
