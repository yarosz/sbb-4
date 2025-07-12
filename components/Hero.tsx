import Image from "next/image"

export default function Hero() {
  return (
    <section className="relative h-screen flex items-center justify-center">
      <div className="absolute inset-0 z-0">
        <Image
          src="/placeholder.svg?height=1080&width=1920"
          alt="Serene coffee brewing moment"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-black bg-opacity-30"></div>
      </div>

      <div className="relative z-10 text-center text-white">
        <h1 className="text-6xl md:text-7xl font-light mb-6 tracking-wide">Pause. Brew. Reflect.</h1>
        <p className="text-xl md:text-2xl font-light opacity-90">Discover the art of mindful coffee</p>
      </div>
    </section>
  )
}
