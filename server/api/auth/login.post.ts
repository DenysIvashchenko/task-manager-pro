import { defineEventHandler } from "h3"

import bcrypt from 'bcrypt'
import jwt, { SignOptions } from 'jsonwebtoken'

export default defineEventHandler(async (event) => {
    const { email, password } = await readBody(event)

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
})