export type Business = {
  id: number
  name: string
  type: string
  currency: string
  status: 'active' | 'paused' | 'archived'
  created_at: string
}
export type BusinessInput = Pick<Business, 'name' | 'type' | 'currency' | 'status'>