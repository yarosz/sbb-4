export interface Coffee {
  id: string
  name: string
  image: string
  flavorNotes: string
  description: string
  price: number
}

export interface CartItem {
  id: string
  name: string
  price: number
  image: string
  quantity: number
  isSubscription: boolean
}
