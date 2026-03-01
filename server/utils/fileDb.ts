export async function readDb() {
  const storage = useStorage()

  const db = await storage.getItem<any>('database.json')

  return db || { users: [], todos: [] }
}

export async function writeDb(data: any) {
  const storage = useStorage()

  await storage.setItem('database.json', data)
}