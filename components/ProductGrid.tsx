"use client"

import ProductCard from "./ProductCard"
import type { Coffee } from "@/lib/types"

const coffees: Coffee[] = [
  {
    id: "1",
    name: "Morning Ritual",
    image: "/placeholder.svg?height=300&width=300",
    flavorNotes: "Chocolate, Caramel, Orange Zest",
    description: "A bright and energizing blend to start your day with intention.",
    price: 18.99,
  },
  {
    id: "2",
    name: "Writer's Roast",
    image: "/placeholder.svg?height=300&width=300",
    flavorNotes: "Dark Chocolate, Toasted Nuts, Vanilla",
    description: "Rich and contemplative, perfect for long creative sessions.",
    price: 19.99,
  },
  {
    id: "3",
    name: "Sabbath Decaf",
    image: "/placeholder.svg?height=300&width=300",
    flavorNotes: "Honey, Almond, Mild Fruit",
    description: "Gentle and soothing, for moments of peaceful reflection.",
    price: 17.99,
  },
  {
    id: "4",
    name: "Wanderer's Blend",
    image: "/placeholder.svg?height=300&width=300",
    flavorNotes: "Berry, Floral, Bright Acidity",
    description: "An adventurous blend that takes your palate on a journey.",
    price: 20.99,
  },
]

export default function ProductGrid() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
      {coffees.map((coffee) => (
        <ProductCard key={coffee.id} coffee={coffee} />
      ))}
    </div>
  )
}
