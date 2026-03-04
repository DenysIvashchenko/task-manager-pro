import { AuthService } from '~~/server/services/auth.service'

export default defineEventHandler(async (event) => {
  const { email, password } = await readBody(event)

  return AuthService.register(event, email, password)
})