export type Category = {
  id: number
  type: 'income' | 'expense'
  name: string
  parent_id: number | null
  color: string | null
}
export type CategoryInput = Omit<Category, 'id'>