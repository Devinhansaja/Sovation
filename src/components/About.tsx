import Reveal from './Reveal'

export default function About() {
  return (
    <section id="about" className="bg-black px-6 py-24 sm:px-10 lg:px-16 lg:py-32">
      <div className="grid gap-10 lg:grid-cols-[1fr_2fr] lg:gap-16">
        <Reveal className="flex items-center gap-3">
          <span className="h-px w-10 bg-red-600" />
          <span className="font-inter text-xs uppercase tracking-[0.3em] text-white/60">About Us</span>
        </Reveal>

        <div>
          <Reveal delay={100}>
            <h2 className="font-podium text-3xl uppercase leading-tight text-white sm:text-4xl lg:text-5xl">
              Sovation is a web and marketing studio based in Sri Lanka, built to help
              local brands grow with confidence.
            </h2>
          </Reveal>
          <Reveal delay={220}>
            <p className="mt-6 max-w-2xl font-inter text-sm leading-relaxed text-white/60 sm:text-base">
              From performance-driven marketing and tailored business software to online stores
              and corporate branding — we bring every piece together to drive growth you can
              measure.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
