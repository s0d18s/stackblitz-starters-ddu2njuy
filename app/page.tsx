export default function MobileTyreWebsite() {
  return (
    <div className="min-h-screen bg-gray-950 text-white font-sans">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-red-700/20 to-orange-500/10 blur-3xl"></div>

        <div className="relative max-w-7xl mx-auto px-6 py-24 lg:py-32 grid lg:grid-cols-2 gap-14 items-center">
          <div>
            <div className="inline-flex items-center gap-2 bg-red-600/20 border border-red-500/40 rounded-full px-4 py-2 text-sm mb-6">
              <span className="w-2 h-2 rounded-full bg-red-500"></span>
              Mobile Tyre Fitting & Breakdown Service • 9am - 9pm
            </div>

            <h1 className="text-5xl lg:text-7xl font-black leading-tight tracking-tight">
              49 Safe Tyres Limited
              <span className="block text-red-500">Mobile Tyre Fitting</span>
              & Breakdown Service
            </h1>

            <p className="mt-6 text-lg text-gray-300 max-w-xl leading-relaxed">
              Stuck with a puncture or blown tyre? We come directly to you with professional tyre fitting equipment inside our fully equipped mobile van.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="tel:07811168875"
                className="bg-red-600 hover:bg-red-500 transition px-8 py-4 rounded-2xl font-bold text-lg shadow-lg shadow-red-700/30"
              >
                Call Now
              </a>

              <a
                href="#services"
                className="border border-gray-700 hover:border-gray-500 transition px-8 py-4 rounded-2xl font-semibold text-lg"
              >
                Our Services
              </a>
            </div>

            <div className="mt-10 grid grid-cols-3 gap-4 max-w-lg">
              <div className="bg-gray-900 border border-gray-800 rounded-2xl p-4 text-center">
                <div className="text-3xl font-black text-red-500">9am - 9pm</div>
                <div className="text-sm text-gray-400 mt-1">Service Hours</div>
              </div>

              <div className="bg-gray-900 border border-gray-800 rounded-2xl p-4 text-center">
                <div className="text-3xl font-black text-red-500">30min</div>
                <div className="text-sm text-gray-400 mt-1">Fast Response</div>
              </div>

              <div className="bg-gray-900 border border-gray-800 rounded-2xl p-4 text-center">
                <div className="text-3xl font-black text-red-500">Mobile</div>
                <div className="text-sm text-gray-400 mt-1">We Come To You</div>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-4 bg-red-600/20 blur-3xl rounded-full"></div>

            <div className="relative bg-gray-900 border border-gray-800 rounded-[32px] overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1517524206127-48bbd363f3d7?q=80&w=1600&auto=format&fit=crop"
                alt="Mobile tyre fitting van"
                className="w-full h-[520px] object-cover"
              />

              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black via-black/70 to-transparent p-8">
                <div className="text-2xl font-black">Emergency Tyre Assistance</div>
                <div className="text-gray-300 mt-2">
                  Cars • Vans • Roadside Breakdowns • Home & Workplace Visits
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="max-w-7xl mx-auto px-6 py-24">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-4xl lg:text-5xl font-black">Our Mobile Tyre Services</h2>
          <p className="text-gray-400 mt-4 text-lg">
            Professional roadside tyre services wherever you are. A standard £30 mobile service fee applies.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mt-16">
          {[
            {
              title: 'Emergency Breakdown',
              text: 'Rapid roadside assistance for punctures and damaged tyres.',
            },
            {
              title: 'Mobile Tyre Fitting',
              text: 'New tyres professionally fitted at your home or workplace.',
            },
            {
              title: 'Wheel Balancing',
              text: 'Precision balancing for a smooth and safe drive.',
            },
            {
              title: 'Tyre Replacement',
              text: 'Affordable replacement tyres for most vehicle brands.',
            },
          ].map((service) => (
            <div
              key={service.title}
              className="bg-gray-900 border border-gray-800 rounded-3xl p-8 hover:border-red-500/50 transition"
            >
              <div className="w-14 h-14 rounded-2xl bg-red-600/20 flex items-center justify-center text-red-500 text-2xl font-black">
                ✓
              </div>

              <h3 className="text-2xl font-bold mt-6">{service.title}</h3>
              <p className="text-gray-400 mt-4 leading-relaxed">{service.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="bg-gray-900 border-y border-gray-800">
        <div className="max-w-7xl mx-auto px-6 py-24 grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <img
              src="https://images.unsplash.com/photo-1486006920555-c77dcf18193c?q=80&w=1600&auto=format&fit=crop"
              alt="Tyre repair service"
              className="rounded-[32px] border border-gray-800 shadow-2xl"
            />
          </div>

          <div>
            <div className="text-red-500 font-bold uppercase tracking-widest mb-4">
              Why Drivers Choose Us
            </div>

            <h2 className="text-4xl lg:text-5xl font-black leading-tight">
              Reliable Mobile Tyre Support Across Oldbury
            </h2>

            <div className="space-y-6 mt-10">
              {[
                'Fully equipped mobile tyre fitting van',
                'Fast response times for breakdown emergencies with a £30 callout service fee',
                'Affordable prices with no hidden fees',
                'Professional tyre fitting equipment onboard',
                'Covering a 20 mile radius from Oldbury',
              ].map((item) => (
                <div key={item} className="flex items-start gap-4">
                  <div className="w-8 h-8 rounded-full bg-red-600 flex items-center justify-center font-black">
                    ✓
                  </div>

                  <p className="text-lg text-gray-300">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="max-w-7xl mx-auto px-6 py-24">
        <div className="text-center">
          <h2 className="text-4xl lg:text-5xl font-black">Service Coverage</h2>
          <p className="text-gray-400 mt-4 text-lg">
            Mobile tyre fitting and roadside assistance within a 20 mile radius from Oldbury.
          </p>
        </div>

        <div className="mt-16 bg-gray-900 border border-gray-800 rounded-3xl p-10 text-center">
          <h3 className="text-3xl font-black">Areas We Cover</h3>
          <p className="text-gray-300 mt-6 text-lg leading-relaxed max-w-3xl mx-auto">
            49 Safe Tyres Limited provides mobile tyre fitting, roadside tyre replacement,
            puncture assistance and breakdown support directly at your location.
          </p>

          <div className="mt-10 bg-red-600/10 border border-red-500/30 rounded-2xl p-6 max-w-2xl mx-auto">
            <div className="text-3xl font-black text-red-500">£30 Service Fee</div>
            <p className="text-gray-300 mt-3 text-lg">
              A standard £30 mobile callout fee applies for breakdown assistance and mobile tyre fitting visits.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mt-12">
            <div className="bg-black border border-gray-800 rounded-2xl p-6">
              <div className="text-2xl font-black text-red-500">Fast Response</div>
              <p className="text-gray-400 mt-3">Quick mobile assistance when you need help.</p>
            </div>

            <div className="bg-black border border-gray-800 rounded-2xl p-6">
              <div className="text-2xl font-black text-red-500">Mobile Service</div>
              <p className="text-gray-400 mt-3">We come directly to your home, work or roadside location.</p>
            </div>

            <div className="bg-black border border-gray-800 rounded-2xl p-6">
              <div className="text-2xl font-black text-red-500">9am - 9pm</div>
              <p className="text-gray-400 mt-3">Available every day for tyre fitting and breakdown support.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 pb-24">
        <div className="max-w-6xl mx-auto bg-gradient-to-r from-red-700 to-orange-600 rounded-[40px] p-12 lg:p-16 text-center shadow-2xl shadow-red-900/30">
          <h2 className="text-4xl lg:text-6xl font-black leading-tight">
            Need Emergency Tyre Assistance?
          </h2>

          <p className="mt-6 text-lg text-white/90 max-w-2xl mx-auto leading-relaxed">
            Call now for rapid mobile tyre fitting and roadside breakdown support. Standard £30 service fee applies.
          </p>

          <div className="mt-10 flex justify-center flex-wrap gap-4">
            <a
              href="tel:07811168875"
              className="bg-white text-black hover:bg-gray-100 transition px-8 py-4 rounded-2xl font-black text-lg"
            >
              📞 07811 168875
            </a>

            <a
              href="mailto:Pattan@hotmail.co.uk"
              className="border border-white/40 hover:border-white px-8 py-4 rounded-2xl font-bold text-lg transition"
            >
              Email Us
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-800 bg-black">
        <div className="max-w-7xl mx-auto px-6 py-10 flex flex-col lg:flex-row justify-between items-center gap-4">
          <div>
            <div className="text-2xl font-black text-red-500">49 Safe Tyres Limited</div>
            <div className="text-gray-500 mt-2">
              Mobile Tyre Fitting & Breakdown Services • 9am - 9pm
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
