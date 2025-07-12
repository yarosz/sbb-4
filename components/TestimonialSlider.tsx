"use client"

import { useState, useEffect } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"

const testimonials = [
  {
    quote:
      "Sabbatical Coffee has transformed our café's atmosphere. Our customers linger longer, savoring both the coffee and the moment.",
    author: "Sarah Chen",
    cafe: "Quiet Corner Café",
  },
  {
    quote: "The quality is unmatched. Every cup tells a story of care and craftsmanship that our customers can taste.",
    author: "Marcus Rodriguez",
    cafe: "Morning Light Coffee",
  },
  {
    quote:
      "Working with Sabbatical Coffee feels like a partnership. They understand what it means to create a space for reflection.",
    author: "Emma Thompson",
    cafe: "The Reading Room",
  },
]

export default function TestimonialSlider() {
  const [currentIndex, setCurrentIndex] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonials.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [])

  const goToPrevious = () => {
    setCurrentIndex((prevIndex) => (prevIndex === 0 ? testimonials.length - 1 : prevIndex - 1))
  }

  const goToNext = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonials.length)
  }

  return (
    <section className="py-20 bg-stone-50">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-light text-amber-900 text-center mb-12">What Our Partners Say</h2>

        <div className="relative max-w-4xl mx-auto">
          <div className="text-center">
            <blockquote className="text-xl text-stone-600 mb-6 italic leading-relaxed">
              "{testimonials[currentIndex].quote}"
            </blockquote>
            <div className="text-amber-900">
              <p className="font-medium">{testimonials[currentIndex].author}</p>
              <p className="text-sm opacity-75">{testimonials[currentIndex].cafe}</p>
            </div>
          </div>

          <button
            onClick={goToPrevious}
            className="absolute left-0 top-1/2 transform -translate-y-1/2 p-2 text-stone-400 hover:text-amber-900 transition-colors"
          >
            <ChevronLeft size={24} />
          </button>

          <button
            onClick={goToNext}
            className="absolute right-0 top-1/2 transform -translate-y-1/2 p-2 text-stone-400 hover:text-amber-900 transition-colors"
          >
            <ChevronRight size={24} />
          </button>

          <div className="flex justify-center mt-8 space-x-2">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-2 h-2 rounded-full transition-colors ${
                  index === currentIndex ? "bg-amber-900" : "bg-stone-300"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
