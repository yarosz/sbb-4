import ProductGrid from "@/components/ProductGrid"

export default function OrderPage() {
  return (
    <main className="min-h-screen bg-stone-50">
      <div className="container mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-light text-amber-900 mb-4">Our Coffee Collection</h1>
          <p className="text-stone-600 max-w-2xl mx-auto">
            Each blend is carefully crafted to enhance your daily rituals and moments of reflection.
          </p>
        </div>
        <ProductGrid />
      </div>
    </main>
  )
}
