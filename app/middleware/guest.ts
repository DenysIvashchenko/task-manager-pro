export default defineNuxtRouteMiddleware(async () => {
    try {
        const user = await $fetch('/api/auth/me')
        if (user) return navigateTo('/tasks')
    } catch {
    }
})