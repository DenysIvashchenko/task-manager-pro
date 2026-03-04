import bcrypt from 'bcrypt'
import jwt, { SignOptions } from 'jsonwebtoken'
import type { H3Event } from 'h3'

export const AuthService = {
    async login(event: H3Event, email: string, password: string) {
        const db = await readDb()
        const user = db.users.find((u: any) => u.email === email)

        if (!user)
            throw createError({ statusCode: 401, message: 'Invalid credentials' })

        const valid = await bcrypt.compare(password, user.password)
        if (!valid)
            throw createError({ statusCode: 401, message: 'Invalid credentials' })

        const config = useRuntimeConfig()

        const token = jwt.sign(
            { id: user.id },
            config.jwtSecret as string,
            {
                expiresIn: config.jwtExpiresIn || '60m'
            } as SignOptions
        )

        setCookie(event, 'token', token, {
            httpOnly: true,
            path: '/',
            sameSite: 'lax'
        })

        return {
            message: 'Logged in',
            user: { id: user.id, email: user.email }
        }
    },
    logout(event: H3Event) {
        deleteCookie(event, 'token')
        return { message: 'Logged out' }
    },
    register: async (event: H3Event, email: string, password: string) => {
        const uuid = crypto.randomUUID()

        if (!email || !password)
            throw createError({ statusCode: 400, message: 'Missing fields' })

        const db = await readDb()

        const existing = db.users.find((u: any) => u.email === email)
        if (existing)
            throw createError({ statusCode: 400, message: 'User exists' })

        const hashed = await bcrypt.hash(password, 10)

        const newUser = {
            id: uuid,
            email,
            password: hashed
        }

        db.users.push(newUser)
        await writeDb(db)

        const token = jwt.sign(
            { id: newUser.id },
            process.env.JWT_SECRET!,
            {
                expiresIn: process.env.JWT_EXPIRES_IN || '60m'
            } as SignOptions
        )

        setCookie(event, 'token', token, {
            httpOnly: true,
            path: '/',
            sameSite: 'lax'
        })

        return {
            message: 'Registered',
            user:
                { id: newUser.id, email: newUser.email }
        }
    }
}