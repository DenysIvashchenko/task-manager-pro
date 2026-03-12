import type { User } from '~/types/user.type'
import { useAuthApi } from './useAuthApi'

export const useAuth = () => {
    const user = useState<User | null>('auth_user', () => null)
    const { logout: logoutApi } = useAuthApi()

    const fetchUser = async () => {
        try {
            const data = await $fetch<User>('/api/auth/me')
            user.value = data
            return data
        } catch {
            user.value = null
            return null
        }
    }

    const logout = async () => {
        await logoutApi()
        user.value = null
        await navigateTo('/login')
    }

    return { user, fetchUser, logout }
}