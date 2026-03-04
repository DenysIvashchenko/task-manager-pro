import type { Todo } from "./todo.type";

export type User = { id?: number; email: string, password: string, todo?: Todo[] }