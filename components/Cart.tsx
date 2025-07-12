"use client"

import { X, Plus, Minus } from "lucide-react"
import { useCart } from "./CartProvider"
import Image from "next/image"

interface CartProps {
  isOpen: boolean
  onClose: () => void
}

export default function Cart({ isOpen, onClose }: CartProps) {
  const { items, updateQuantity, removeItem, getTotal } = useCart()

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      <div className="absolute inset-0 bg-black bg-opacity-50" onClick={onClose} />

      <div className="absolute right-0 top-0 h-full w-full max-w-md bg-white shadow-xl">
        <div className="flex flex-col h-full">
          <div className="flex items-center justify-between p-4 border-b">
            <h2 className="text-lg font-medium text-amber-900">Your Cart</h2>
            <button onClick={onClose} className="p-2 text-stone-400 hover:text-stone-600">
              <X size={20} />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-4">
            {items.length === 0 ? (
              <p className="text-stone-500 text-center mt-8">Your cart is empty</p>
            ) : (
              <div className="space-y-4">
                {items.map((item) => (
                  <div
                    key={`${item.id}-${item.isSubscription}`}
                    className="flex items-center space-x-3 bg-stone-50 p-3 rounded-lg"
                  >
                    <Image
                      src={item.image || "/placeholder.svg"}
                      alt={item.name}
                      width={60}
                      height={60}
                      className="rounded object-cover"
                    />
                    <div className="flex-1">
                      <h3 className="font-medium text-amber-900">{item.name}</h3>
                      {item.isSubscription && <p className="text-xs text-green-600">Subscription (15% off)</p>}
                      <p className="text-stone-600">
                        ${item.isSubscription ? (item.price * 0.85).toFixed(2) : item.price.toFixed(2)}
                      </p>
                    </div>
                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => updateQuantity(item.id, item.isSubscription, item.quantity - 1)}
                        className="p-1 text-stone-400 hover:text-stone-600"
                      >
                        <Minus size={16} />
                      </button>
                      <span className="w-8 text-center">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.id, item.isSubscription, item.quantity + 1)}
                        className="p-1 text-stone-400 hover:text-stone-600"
                      >
                        <Plus size={16} />
                      </button>
                    </div>
                    <button
                      onClick={() => removeItem(item.id, item.isSubscription)}
                      className="p-1 text-red-400 hover:text-red-600"
                    >
                      <X size={16} />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {items.length > 0 && (
            <div className="border-t p-4">
              <div className="flex justify-between items-center mb-4">
                <span className="text-lg font-medium text-amber-900">Total</span>
                <span className="text-lg font-medium text-amber-900">${getTotal().toFixed(2)}</span>
              </div>
              <button className="w-full bg-amber-900 text-white py-3 px-4 rounded-lg hover:bg-amber-800 transition-colors duration-300">
                Checkout
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
