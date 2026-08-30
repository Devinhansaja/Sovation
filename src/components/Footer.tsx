import { useState } from 'react'
import { ArrowRight } from 'lucide-react'
import Reveal from './Reveal'

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Products', href: '#products' },
  { label: 'Work', href: '#portfolio' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Contact', href: '#contact' },
]

export default function Footer() {
  const [subscribed, setSubscribed] = useState(false)

  return (
    <footer className="border-t border-white/10 bg-black px-6 py-16 sm:px-10 lg:px-16">
      <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1.4fr]">
        <Reveal>
          <div className="flex w-fit items-center bg-white px-3 py-2">
            <img src="/logo.png" alt="Sovation" className="h-7 w-auto" />
          </div>
          <p className="mt-4 max-w-sm font-inter text-sm leading-relaxed text-white/50">
            A Sri Lanka-based digital studio focused on high-performing websites, custom business
            software, and social media strategy for brands on the way up.
          </p>
        </Reveal>

        <Reveal delay={120}>
          <div className="font-inter text-xs uppercase tracking-widest text-white/40">Navigation</div>
          <div className="mt-4 flex flex-col gap-3">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="font-inter text-sm text-white/70 transition hover:text-white"
              >
                {link.label}
              </a>
            ))}
          </div>
        </Reveal>

        <Reveal delay={240}>
          <div className="font-inter text-xs uppercase tracking-widest text-white/40">
            Subscribe to Our Newsletter
          </div>
          <form
            onSubmit={(e) => {
              e.preventDefault()
              setSubscribed(true)
            }}
            className="mt-4 flex max-w-sm border border-white/20"
          >
            <input
              required
              type="email"
              placeholder="Your email address"
              className="w-full bg-transparent px-4 py-3 font-inter text-sm text-white outline-none placeholder:text-white/30"
            />
            <button
              type="submit"
              aria-label="Subscribe"
              className="flex items-center justify-center bg-red-600 px-4 transition hover:bg-red-700"
            >
              <ArrowRight className="h-4 w-4 text-white" />
            </button>
          </form>
          {subscribed && (
            <p className="mt-2 font-inter text-xs text-white/50">Thanks for subscribing.</p>
          )}
        </Reveal>
      </div>

      <div className="mt-16 border-t border-white/10 pt-8 font-inter text-xs uppercase tracking-widest text-white/30">
        © 2026 Sovation. All rights reserved.
      </div>
    </footer>
  )
}
