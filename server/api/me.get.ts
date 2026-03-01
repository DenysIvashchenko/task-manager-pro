

export default defineEventHandler(async (event) => {
  const userId = event.context.user.id
  const db = await readDb()

  const user = db.users.find((u: any) => u.id === userId)

  return {
    id: user.id,
    email: user.email
  }
})