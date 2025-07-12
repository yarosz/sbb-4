"use client"

import Image from "next/image"
import type { Coffee } from "@/lib/types"
import { useCart } from "./CartProvider"

interface ProductCardProps {
  coffee: Coffee
}

export default function ProductCard({ coffee }: ProductCardProps) {
  const { addItem } = useCart()

  const handleAddToCart = (isSubscription = false) => {
    addItem({
      id: coffee.id,
      name: coffee.name,
      price: coffee.price,
      image: coffee.image,
      isSubscription,
    })
  }

  return (
    <div className="bg-white rounded-lg shadow-sm overflow-hidden hover:shadow-md transition-shadow duration-300">
      <div className="aspect-square relative">
        <Image src={coffee.image || "/placeholder.svg"} alt={coffee.name} fill className="object-cover" />
      </div>

      <div className="p-6">
        <h3 className="text-xl font-medium text-amber-900 mb-2">{coffee.name}</h3>
        <p className="text-stone-600 text-sm mb-3">{coffee.description}</p>
        <p className="text-stone-500 text-sm mb-4">
          <span className="font-medium">Notes:</span> {coffee.flavorNotes}
        </p>
        <p className="text-2xl font-light text-amber-900 mb-4">${coffee.price}</p>

        <div className="space-y-2">
          <button
            onClick={() => handleAddToCart(false)}
            className="w-full bg-amber-900 text-white py-2 px-4 rounded-lg hover:bg-amber-800 transition-colors duration-300"
          >
            One-Time Purchase
          </button>
          <button
            onClick={() => handleAddToCart(true)}
            className="w-full border border-amber-900 text-amber-900 py-2 px-4 rounded-lg hover:bg-amber-50 transition-colors duration-300"
          >
            Subscribe & Save 15%
          </button>
        </div>
      </div>
    </div>
  )
}
