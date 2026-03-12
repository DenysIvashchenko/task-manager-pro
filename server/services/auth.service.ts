import bcrypt from 'bcrypt'
import jwt, { type SignOptions } from 'jsonwebtoken'
import type { H3Event } from 'h3'

export const AuthService = {
    async login(event: H3Event, email: string, password: string) {
        const user = await prisma.user.findUnique({ where: { email } })

        if (!user)
            throw createError({ statusCode: 401, message: 'Invalid credentials' })

        const valid = await bcrypt.compare(password, user.password)
        if (!valid)
            throw createError({ statusCode: 401, message: 'Invalid credentials' })

        const token = jwt.sign(
            { id: user.id },
            process.env.JWT_SECRET!,
            { expiresIn: process.env.JWT_EXPIRES_IN || '60m' } as SignOptions
        )

        setCookie(event, 'token', token, { httpOnly: true, path: '/', sameSite: 'lax' })

        return { message: 'Logged in', user: { id: user.id, email: user.email } }
    },

    logout(event: H3Event) {
        deleteCookie(event, 'token')
        return { message: 'Logged out' }
    },

    async register(event: H3Event, email: string, password: string) {
        if (!email || !password)
            throw createError({ statusCode: 400, message: 'Missing fields' })

        const existing = await prisma.user.findUnique({ where: { email } })
        if (existing)
            throw createError({ statusCode: 400, message: 'User already exists' })

        const hashed = await bcrypt.hash(password, 10)

        const user = await prisma.user.create({
            data: { email, password: hashed }
        })

        const token = jwt.sign(
            { id: user.id },
            process.env.JWT_SECRET!,
            { expiresIn: process.env.JWT_EXPIRES_IN || '60m' } as SignOptions
        )

        setCookie(event, 'token', token, { httpOnly: true, path: '/', sameSite: 'lax' })

        return { message: 'Registered', user: { id: user.id, email: user.email } }
    }
}