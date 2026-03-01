import bcrypt from 'bcrypt'

export default defineEventHandler(async (event) => {
  const { email, password } = await readBody(event)

  if (!email || !password)
    throw createError({ statusCode: 400, message: 'Missing fields' })

  const db = await readDb()

  const existing = db.users.find((u: any) => u.email === email)
  if (existing)
    throw createError({ statusCode: 400, message: 'User exists' })

  const hashed = await bcrypt.hash(password, 10)

  const newUser = {
    id: Date.now(),
    email,
    password: hashed
  }

  db.users.push(newUser)
  await writeDb(db)

  return { id: newUser.id, email: newUser.email }
})