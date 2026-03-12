export default defineNuxtPlugin((nuxtApp) => {
    const api = $fetch.create({
        baseURL: '/api',

        onRequest({ options }) {
            const event = nuxtApp.ssrContext?.event

            if (event) {
                const headers = useRequestHeaders(['cookie'])
                options.headers = {
                    ...options.headers,
                    ...headers,
                }
            }
        },
    })

    return {
        provide: {
            api,
        },
    }
})