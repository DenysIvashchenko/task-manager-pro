import { TodoService } from "~~/server/services/todo.service"

export default defineEventHandler(async (event) => {
    requireAuth(event)
    const id = getRouterParam(event, 'id')
    const userId = event.context.user.id
    const body = await readBody(event)

    return TodoService.update(+id!, body, userId)
})