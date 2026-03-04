import jwt from 'jsonwebtoken'

export default defineEventHandler(async (event) => {
  const token = getCookie(event, 'token')
  const db = await readDb()
  if (!token) return null

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET!) as { id: number }

    const user = db.users.find((u: any) => u.id === decoded.id)

    return user ?? null
  } catch {
    return null
  }
})