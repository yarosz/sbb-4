"use client"

import { createContext, useContext, useReducer, type ReactNode } from "react"
import type { CartItem } from "@/lib/types"

interface CartState {
  items: CartItem[]
}

type CartAction =
  | { type: "ADD_ITEM"; payload: CartItem }
  | { type: "UPDATE_QUANTITY"; payload: { id: string; isSubscription: boolean; quantity: number } }
  | { type: "REMOVE_ITEM"; payload: { id: string; isSubscription: boolean } }

const CartContext = createContext<{
  items: CartItem[]
  addItem: (item: Omit<CartItem, "quantity">) => void
  updateQuantity: (id: string, isSubscription: boolean, quantity: number) => void
  removeItem: (id: string, isSubscription: boolean) => void
  getTotal: () => number
} | null>(null)

function cartReducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case "ADD_ITEM": {
      const existingItemIndex = state.items.findIndex(
        (item) => item.id === action.payload.id && item.isSubscription === action.payload.isSubscription,
      )

      if (existingItemIndex > -1) {
        const newItems = [...state.items]
        newItems[existingItemIndex].quantity += 1
        return { items: newItems }
      }

      return {
        items: [...state.items, { ...action.payload, quantity: 1 }],
      }
    }

    case "UPDATE_QUANTITY": {
      if (action.payload.quantity <= 0) {
        return {
          items: state.items.filter(
            (item) => !(item.id === action.payload.id && item.isSubscription === action.payload.isSubscription),
          ),
        }
      }

      return {
        items: state.items.map((item) =>
          item.id === action.payload.id && item.isSubscription === action.payload.isSubscription
            ? { ...item, quantity: action.payload.quantity }
            : item,
        ),
      }
    }

    case "REMOVE_ITEM": {
      return {
        items: state.items.filter(
          (item) => !(item.id === action.payload.id && item.isSubscription === action.payload.isSubscription),
        ),
      }
    }

    default:
      return state
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(cartReducer, { items: [] })

  const addItem = (item: Omit<CartItem, "quantity">) => {
    dispatch({ type: "ADD_ITEM", payload: { ...item, quantity: 1 } })
  }

  const updateQuantity = (id: string, isSubscription: boolean, quantity: number) => {
    dispatch({ type: "UPDATE_QUANTITY", payload: { id, isSubscription, quantity } })
  }

  const removeItem = (id: string, isSubscription: boolean) => {
    dispatch({ type: "REMOVE_ITEM", payload: { id, isSubscription } })
  }

  const getTotal = () => {
    return state.items.reduce((total, item) => {
      const price = item.isSubscription ? item.price * 0.85 : item.price
      return total + price * item.quantity
    }, 0)
  }

  return (
    <CartContext.Provider
      value={{
        items: state.items,
        addItem,
        updateQuantity,
        removeItem,
        getTotal,
      }}
    >
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  const context = useContext(CartContext)
  if (!context) {
    throw new Error("useCart must be used within a CartProvider")
  }
  return context
}
