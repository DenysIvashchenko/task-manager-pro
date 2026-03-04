import { TodoService } from '../services/todo.service'

export default defineEventHandler(async (event) => {
  requireAuth(event)
  const userId = event.context.user.id
  const body = await readBody(event)

  return TodoService.create(body, userId)
})