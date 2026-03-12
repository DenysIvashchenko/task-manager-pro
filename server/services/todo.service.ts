export const TodoService = {
  async getAll(userId: number) {
    return prisma.todo.findMany({
      where: { userId },
      orderBy: { createdAt: 'desc' },
    })
  },

  async getById(id: number, userId: number) {
    const todo = await prisma.todo.findFirst({ where: { id, userId } })

    if (!todo)
      throw createError({ statusCode: 404, message: 'Todo not found' })

    return todo
  },

  async create(data: { title: string; description?: string; completed?: boolean }, userId: number) {
    return prisma.todo.create({
      data: {
        title: data.title,
        description: data.description ?? null,
        completed: data.completed ?? false,
        userId,
      }
    })
  },

  async update(id: number, data: { title?: string; description?: string; completed?: boolean }, userId: number) {
    const exists = await prisma.todo.findFirst({ where: { id, userId } })

    if (!exists)
      throw createError({ statusCode: 404, message: 'Todo not found' })

    return prisma.todo.update({
      where: { id },
      data: {
        ...(data.title !== undefined && { title: data.title }),
        ...(data.description !== undefined && { description: data.description }),
        ...(data.completed !== undefined && { completed: data.completed }),
      }
    })
  },

  async remove(id: number, userId: number) {
    const exists = await prisma.todo.findFirst({ where: { id, userId } })

    if (!exists)
      throw createError({ statusCode: 404, message: 'Todo not found' })

    await prisma.todo.delete({ where: { id } })
    return { message: 'Deleted' }
  }
}