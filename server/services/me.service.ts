import type { H3Event } from 'h3'
import jwt from 'jsonwebtoken'

export const MeService = {
    async isMe(event: H3Event) {
        const token = getCookie(event, 'token')
        if (!token) return null

        try {
            const decoded = jwt.verify(token, process.env.JWT_SECRET!) as { id: number }

            return await prisma.user.findUnique({
                where: { id: decoded.id },
                select: { id: true, email: true }
            })
        } catch {
            return null
        }

    }
}