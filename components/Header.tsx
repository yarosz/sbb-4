"use client"

import Link from "next/link"
import { ShoppingBag } from "lucide-react"
import { useCart } from "./CartProvider"
import Cart from "./Cart"
import { useState } from "react"

export default function Header() {
  const { items } = useCart()
  const [isCartOpen, setIsCartOpen] = useState(false)

  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0)

  return (
    <>
      <header className="bg-white shadow-sm sticky top-0 z-40">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="text-2xl font-light text-amber-900">
              Sabbatical Coffee
            </Link>

            <nav className="hidden md:flex space-x-8">
              <Link href="/" className="text-stone-600 hover:text-amber-900 transition-colors">
                Home
              </Link>
              <Link href="/order" className="text-stone-600 hover:text-amber-900 transition-colors">
                Order
              </Link>
              <Link href="/wholesale" className="text-stone-600 hover:text-amber-900 transition-colors">
                Wholesale
              </Link>
            </nav>

            <button
              onClick={() => setIsCartOpen(true)}
              className="relative p-2 text-stone-600 hover:text-amber-900 transition-colors"
            >
              <ShoppingBag size={24} />
              {itemCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-amber-900 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                  {itemCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      <Cart isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </>
  )
}
