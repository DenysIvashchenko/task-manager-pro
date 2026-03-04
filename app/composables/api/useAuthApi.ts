import type { User } from "~/types/user.type";

export const useAuthApi = () => {
    const { $api } = useNuxtApp()

    const register = (payload: User) =>
        $api('/auth/register', {
            method: 'POST',
            body: payload
        })

    const login = (payload: User) =>
        $api('/auth/login', {
            method: 'POST',
            body: payload
        })

    const logout = () =>
        $api('/auth/logout', {
            method: 'POST'
        })

    const me = () =>
        $api<User>('/auth/me')

    return {
        register,
        login,
        logout,
        me
    }
}