import { AuthService } from '~~/server/services/auth.service';

export default defineEventHandler((event) => {
  return AuthService.logout(event)
})