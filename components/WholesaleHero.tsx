export default function WholesaleHero() {
  return (
    <section className="bg-gradient-to-br from-amber-50 to-stone-100 py-20">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-light text-amber-900 mb-6">Partner With Us</h1>
          <p className="text-xl text-stone-600 mb-8 leading-relaxed">
            Elevate your café's coffee experience with our thoughtfully sourced, expertly roasted beans that invite
            customers to pause and savor the moment.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
            <div className="text-center">
              <div className="text-3xl font-light text-amber-900 mb-2">50+</div>
              <p className="text-stone-600">Partner Cafés</p>
            </div>
            <div className="text-center">
              <div className="text-3xl font-light text-amber-900 mb-2">Direct</div>
              <p className="text-stone-600">Farm Relationships</p>
            </div>
            <div className="text-center">
              <div className="text-3xl font-light text-amber-900 mb-2">24hr</div>
              <p className="text-stone-600">Roast-to-Ship</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
