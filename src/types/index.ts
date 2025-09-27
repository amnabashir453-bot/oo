// src/types/index.ts

export type Product = {
  id: number
  slug: string
  title: string
  description: string
  price: number
  image: string
}

export type CartItem = {
  product: Product
  quantity: number
}

export type CartContextType = {
  cart: CartItem[]
  addToCart: (product: Product) => void
  removeFromCart: (id: number) => void
  updateQty: (id: number, quantity: number) => void
  clearCart: () => void
}
