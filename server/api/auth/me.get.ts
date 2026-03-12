import { MeService } from '~~/server/services/me.service';

export default defineEventHandler(async (event) => {
  return await MeService.isMe(event)
})