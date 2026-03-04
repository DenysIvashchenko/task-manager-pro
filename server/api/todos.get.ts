import { TodoService } from '../services/todo.service'

export default defineEventHandler(async (event) => {
  requireAuth(event)
  const userId = event.context.user.id
  return TodoService.getAll(userId)
})