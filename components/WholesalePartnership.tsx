import { Coffee, Heart, Truck, Users } from "lucide-react"

const benefits = [
  {
    icon: Coffee,
    title: "Premium Quality",
    description:
      "Ethically sourced beans roasted to perfection, ensuring every cup reflects your café's commitment to excellence.",
  },
  {
    icon: Heart,
    title: "Shared Values",
    description: "We partner with cafés that value mindfulness, community, and the ritual of slowing down over coffee.",
  },
  {
    icon: Truck,
    title: "Reliable Supply",
    description: "Consistent delivery schedules and flexible ordering to keep your café stocked without interruption.",
  },
  {
    icon: Users,
    title: "Partnership Support",
    description:
      "Training, marketing materials, and ongoing support to help your team and customers embrace the Sabbatical experience.",
  },
]

export default function WholesalePartnership() {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-light text-amber-900 mb-6">Why Partner With Sabbatical Coffee?</h2>
          <p className="text-lg text-stone-600 max-w-3xl mx-auto">
            We're more than a supplier—we're your partner in creating spaces where people can pause, connect, and find
            moments of reflection in their daily routine.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {benefits.map((benefit, index) => {
            const IconComponent = benefit.icon
            return (
              <div key={index} className="text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-amber-100 rounded-full mb-4">
                  <IconComponent className="w-8 h-8 text-amber-900" />
                </div>
                <h3 className="text-xl font-medium text-amber-900 mb-3">{benefit.title}</h3>
                <p className="text-stone-600 leading-relaxed">{benefit.description}</p>
              </div>
            )
          })}
        </div>

        <div className="mt-16 bg-stone-50 rounded-2xl p-8 md:p-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-3xl font-light text-amber-900 mb-4">Wholesale Pricing</h3>
              <div className="space-y-4">
                <div className="flex justify-between items-center py-2 border-b border-stone-200">
                  <span className="text-stone-600">5-10 bags per month</span>
                  <span className="font-medium text-amber-900">20% off retail</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-stone-200">
                  <span className="text-stone-600">11-25 bags per month</span>
                  <span className="font-medium text-amber-900">25% off retail</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-stone-200">
                  <span className="text-stone-600">26+ bags per month</span>
                  <span className="font-medium text-amber-900">30% off retail</span>
                </div>
              </div>
            </div>
            <div>
              <h3 className="text-3xl font-light text-amber-900 mb-4">What's Included</h3>
              <ul className="space-y-3 text-stone-600">
                <li className="flex items-start">
                  <span className="text-amber-900 mr-2">•</span>
                  Free delivery within 50 miles
                </li>
                <li className="flex items-start">
                  <span className="text-amber-900 mr-2">•</span>
                  Barista training sessions
                </li>
                <li className="flex items-start">
                  <span className="text-amber-900 mr-2">•</span>
                  Custom branded materials
                </li>
                <li className="flex items-start">
                  <span className="text-amber-900 mr-2">•</span>
                  Flexible payment terms
                </li>
                <li className="flex items-start">
                  <span className="text-amber-900 mr-2">•</span>
                  Seasonal blend exclusives
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
