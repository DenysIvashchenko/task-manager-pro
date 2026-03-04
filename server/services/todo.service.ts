export const TodoService = {
  async getAll(userId: number) {
    const db = await readDb()
    return db.todos.filter((t: any) => t.userId === userId)
  },

  async getById(id: number, userId: number) {
    const db = await readDb()
    const todo = db.todos.find((t: any) => t.id === id)

    if (!todo || todo.userId !== userId) {
      throw createError({ statusCode: 404, message: 'Todo not found' })
    }

    return todo
  },

  async create(data: any, userId: number) {
    const uuid = crypto.randomUUID()
    const db = await readDb()

    const newTodo = {
      id: uuid,
      title: data.title,
      completed: data.completed ?? false,
      userId
    }

    db.todos.push(newTodo)
    await writeDb(db)

    return newTodo
  },

  async update(id: number, data: any, userId: number) {
    const db = await readDb()

    const todo = db.todos.find((t: any) => t.id === id)

    if (!todo || todo.userId !== userId) {
      throw createError({ statusCode: 404, message: 'Todo not found' })
    }

    todo.title = data.title ?? todo.title
    todo.completed = data.completed ?? todo.completed

    await writeDb(db)

    return todo
  },

  async remove(id: number, userId: number) {
    const db = await readDb()

    const todo = db.todos.find((t: any) => t.id === id)

    if (!todo || todo.userId !== userId) {
      throw createError({ statusCode: 404, message: 'Todo not found' })
    }

    db.todos = db.todos.filter((t: any) => t.id !== id)
    await writeDb(db)

    return { message: 'Deleted' }
  }
}