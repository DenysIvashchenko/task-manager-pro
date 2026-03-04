<template>
  <UForm :validate="validate" :state="state" class="space-y-4" @submit.prevent="onSubmit">
    <UFormField label="Email" name="email">
      <UInput v-model="state.email" />
    </UFormField>

    <UFormField label="Password" name="password">
      <UInput v-model="state.password" type="password" />
    </UFormField>

    <UFormField label="Confirm Password" name="confirmPassword">
      <UInput v-model="state.confirmPassword" type="password" />
    </UFormField>

    <UButton type="submit" :loading="loading">
      Register
    </UButton>
  </UForm>
</template>

<script setup lang="ts">
import type { FormError, FormSubmitEvent } from '@nuxt/ui'
import { useAuth } from '~/composables/api/useAuth'
import { useAuthApi } from '~/composables/api/useAuthApi'

const { fetchUser } = useAuth()
const { register } = useAuthApi()
const toast = useToast()

const loading = ref(false)

const state = reactive({
  email: '',
  password: '',
  confirmPassword: ''
})

type Schema = typeof state

const validate = (state: Partial<Schema>): FormError[] => {
  const errors: FormError[] = []

  if (!state.email)
    errors.push({ name: 'email', message: 'Required' })

  if (!state.password)
    errors.push({ name: 'password', message: 'Required' })

  if (!state.confirmPassword)
    errors.push({ name: 'confirmPassword', message: 'Required' })

  if (
    state.password &&
    state.confirmPassword &&
    state.password !== state.confirmPassword
  ) {
    errors.push({ name: 'confirmPassword', message: 'Passwords do not match' })
  }

  return errors
}

const onSubmit = async (event: FormSubmitEvent<Schema>) => {

  try {
    loading.value = true

    await register({
      email: event.data.email,
      password: event.data.password
    })

    toast.add({
      title: 'Success',
      description: 'Account created successfully',
      color: 'success'
    })

    await fetchUser()         
    await navigateTo('/tasks')

  } catch (error: any) {
    toast.add({
      title: 'Error',
      description: error.data?.message || 'Registration failed',
      color: 'error'
    })
  } finally {
    loading.value = false
  }
}
</script>