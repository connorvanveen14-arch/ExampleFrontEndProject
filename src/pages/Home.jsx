export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="bg-linear-to-b from-gray-50 to-white">
        <div className="mx-auto max-w-6xl px-4 py-24">
          <div className="mx-auto max-w-2xl text-center">
            <h1 className="text-4xl font-bold tracking-tight md:text-5xl">
              A minimal starter for any website
            </h1>
            <p className="mt-4 text-gray-600">
              Clean components, sensible defaults, and modern styles. All ready to customize.
            </p>
            <div className="mt-8 flex items-center justify-center gap-3">
              <a href="#get-started" className="rounded-lg bg-black px-4 py-2 text-sm font-medium text-white hover:opacity-90">
                Get Started
              </a>
              <a href="#learn-more" className="rounded-lg border px-4 py-2 text-sm font-medium hover:bg-gray-50">
                Learn More
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="mx-auto max-w-6xl px-4 py-16">
        <div className="grid gap-6 md:grid-cols-3">
          {[
            { title: "Accessible", desc: "Semantic markup and focus states out of the box." },
            { title: "Responsive", desc: "Looks great on phones, tablets, and desktops." },
            { title: "Customizable", desc: "Tweak classes or swap components easily." },
          ].map((f) => (
            <div key={f.title} className="rounded-2xl border p-6 shadow-sm">
              <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl border">
                <span className="text-sm">★</span>
              </div>
              <h3 className="text-lg font-semibold">{f.title}</h3>
              <p className="mt-1 text-sm text-gray-600">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section id="get-started" className="mx-auto max-w-6xl px-4 pb-20">
        <div className="rounded-2xl border p-8 text-center md:p-12">
          <h2 className="text-2xl font-semibold">Ready to build?</h2>
          <p className="mt-2 text-gray-600">Use this as a base and ship your site today.</p>
          <a href="#contact" className="mt-6 inline-flex items-center rounded-lg bg-black px-4 py-2 text-sm font-medium text-white hover:opacity-90">
            Contact Us
          </a>
        </div>
      </section>
    </>
  );
}
