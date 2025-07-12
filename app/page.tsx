import Hero from "@/components/Hero"
import BrandStory from "@/components/BrandStory"
import TestimonialSlider from "@/components/TestimonialSlider"
import Link from "next/link"

export default function Home() {
  return (
    <main>
      <Hero />
      <BrandStory />
      <TestimonialSlider />

      {/* CTA Section */}
      <section className="py-16 bg-stone-50">
        <div className="container mx-auto px-4 text-center">
          <Link
            href="/order"
            className="inline-block bg-amber-900 text-white px-8 py-4 rounded-lg text-lg font-medium hover:bg-amber-800 transition-colors duration-300"
          >
            Explore Our Beans
          </Link>
        </div>
      </section>
    </main>
  )
}
