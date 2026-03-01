import jwt from 'jsonwebtoken'

export function requireAuth(event: any) {
  const token = getCookie(event, 'token')

  if (!token) {
    throw createError({ statusCode: 401, message: 'Unauthorized' })
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET!)
    event.context.user = { id: (decoded as any).id }
  } catch {
    throw createError({ statusCode: 401, message: 'Invalid token' })
  }
}