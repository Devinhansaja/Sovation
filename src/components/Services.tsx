import Reveal from './Reveal'

const SERVICES = [
  {
    number: '01',
    title: 'Digital Marketing',
    description:
      'Monthly social campaigns, content planning, and hands-on account management for Sri Lankan businesses.',
  },
  {
    number: '02',
    title: 'Branding & Design',
    description: 'Logo concepts, visual identity systems, and standout creative for brands based in Colombo.',
  },
  {
    number: '03',
    title: 'Website Development',
    description: 'Fast, mobile-friendly builds with SEO baked in, delivered by our Sri Lanka-based dev team.',
  },
  {
    number: '04',
    title: 'Business Systems',
    description: 'Bespoke CRM, stock tracking, and point-of-sale tools engineered for local operations.',
  },
]

export default function Services() {
  return (
    <section id="services" className="border-t border-white/10 bg-black px-6 py-24 sm:px-10 lg:px-16 lg:py-32">
      <Reveal className="flex items-center gap-3">
        <span className="h-px w-10 bg-red-600" />
        <span className="font-inter text-xs uppercase tracking-[0.3em] text-white/60">Services</span>
      </Reveal>
      <Reveal delay={100} as="h2" className="mt-6 font-podium text-3xl uppercase text-white sm:text-4xl lg:text-5xl">
        Where We Excel
      </Reveal>

      <div className="mt-14 grid gap-px overflow-hidden border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
        {SERVICES.map((service, i) => (
          <Reveal
            key={service.number}
            delay={i * 120}
            y={32}
            className="group bg-black p-8 transition-all duration-300 hover:-translate-y-1 hover:bg-neutral-950 lg:p-10"
          >
            <span className="font-inter text-4xl font-bold text-white/20 transition-colors duration-300 group-hover:text-red-600">
              {service.number}
            </span>
            <h3 className="mt-6 font-inter text-lg font-semibold uppercase tracking-wide text-white">
              {service.title}
            </h3>
            <p className="mt-3 font-inter text-sm leading-relaxed text-white/50">
              {service.description}
            </p>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
