import { ArrowUpRight } from 'lucide-react'
import Reveal from './Reveal'

export default function CTA() {
  return (
    <section className="border-t border-white/10 bg-neutral-950 px-6 py-24 text-center sm:px-10 lg:px-16 lg:py-32">
      <Reveal
        as="h2"
        className="mx-auto max-w-3xl font-podium text-3xl uppercase leading-tight text-white sm:text-5xl lg:text-6xl"
      >
        Ready to map out a plan that actually moves the needle.
      </Reveal>
      <Reveal delay={150}>
        <a
          href="#contact"
          className="group mx-auto mt-10 flex w-fit items-center gap-2 bg-red-600 px-8 py-4 font-inter text-xs uppercase tracking-widest text-white transition hover:bg-red-700"
        >
          Start The Conversation
          <ArrowUpRight className="h-4 w-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </a>
      </Reveal>
    </section>
  )
}
