import { ArrowUpRight, Share2, Film, Globe, Database } from 'lucide-react'
import Reveal from './Reveal'

const PRODUCTS = [
  {
    icon: Share2,
    title: 'Social Media',
    description:
      'Ongoing content planning, reels, and day-to-day account management across Facebook, Instagram, and TikTok to keep your audience engaged.',
  },
  {
    icon: Film,
    title: 'Video Editing',
    description:
      'Scroll-stopping reels, ad cuts, and polished video content crafted to hold attention and drive real engagement.',
  },
  {
    icon: Globe,
    title: 'Websites',
    description:
      'Fast, mobile-ready builds — from lean single-page sites to fully custom, CMS-driven corporate platforms.',
  },
  {
    icon: Database,
    title: 'Systems',
    description:
      'Purpose-built CRM, POS, and ERP tools that automate everyday tasks and keep your operations running smoothly.',
  },
]

export default function Products() {
  return (
    <section id="products" className="border-t border-white/10 bg-black px-6 py-24 sm:px-10 lg:px-16 lg:py-32">
      <Reveal className="flex items-center gap-3">
        <span className="h-px w-10 bg-red-600" />
        <span className="font-inter text-xs uppercase tracking-[0.3em] text-white/60">Products</span>
      </Reveal>
      <Reveal delay={100} as="h2" className="mt-6 font-podium text-3xl uppercase text-white sm:text-4xl lg:text-5xl">
        Our Product Lines
      </Reveal>
      <Reveal delay={200} as="p" className="mt-4 max-w-2xl font-inter text-sm text-white/50 sm:text-base">
        Four service tracks built to carry your brand from concept through to results.
      </Reveal>

      <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {PRODUCTS.map((product, i) => {
          const Icon = product.icon
          return (
            <Reveal
              key={product.title}
              delay={i * 120}
              y={32}
              className="group flex flex-col border border-white/10 bg-neutral-950 p-8 transition-all duration-300 hover:-translate-y-1 hover:border-white/30"
            >
              <div className="flex h-14 w-14 items-center justify-center border border-white/20 text-red-600 transition-colors duration-300 group-hover:border-red-600">
                <Icon className="h-6 w-6" />
              </div>
              <h3 className="mt-6 font-podium text-xl uppercase text-white">{product.title}</h3>
              <p className="mt-3 flex-1 font-inter text-sm leading-relaxed text-white/50">
                {product.description}
              </p>
              <a
                href="#pricing"
                className="mt-6 flex items-center gap-2 font-inter text-xs uppercase tracking-widest text-white/70 transition hover:text-red-600"
              >
                See Pricing
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </Reveal>
          )
        })}
      </div>
    </section>
  )
}
