import type { Todo } from "~/types/todo.type"

export const useTodosApi = () => {
  const { $api } = useNuxtApp()

  const getTodos = () => $api<Todo[]>('/todos')

  const getTodo = (id: string | number) => $api<Todo>(`/todos/${id}`)

  const createTodo = (payload: Todo) =>
    $api<Todo>('/todos', {
      method: 'POST',
      body: payload
    })

  const updateTodo = (id: number, data: any) =>
    $api<Partial<Todo>>(`/todos/${id}`, {
      method: 'PUT',
      body: data
    })

  const deleteTodo = (id: number) =>
    $api<number>(`/todos/${id}`, {
      method: 'DELETE'
    })

  return {
    getTodos,
    getTodo,
    createTodo,
    updateTodo,
    deleteTodo,
  }
}