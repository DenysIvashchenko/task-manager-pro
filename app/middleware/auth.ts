export default defineNuxtRouteMiddleware(async () => {
  try {
    await $fetch('/api/me')
  } catch (err) {
    return navigateTo('/login')
  }
})