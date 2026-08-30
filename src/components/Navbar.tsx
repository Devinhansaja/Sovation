import { useState } from 'react'
import { ArrowUpRight, MessageCircle, X } from 'lucide-react'

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Products', href: '#products' },
  { label: 'Work', href: '#portfolio' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <>
      <nav className="absolute inset-x-0 top-0 z-30 flex items-center justify-between px-6 py-5 sm:px-10 lg:px-16 lg:py-7">
        <a href="#hero" className="flex items-center bg-white px-3 py-2 sm:px-4">
          <img src="/logo.png" alt="Sovation" className="h-6 w-auto sm:h-8" />
        </a>

        <div className="hidden items-center gap-4 lg:flex xl:gap-8">
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="whitespace-nowrap font-inter text-sm uppercase tracking-wide text-white/80 transition hover:text-white"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="hidden items-center gap-3 lg:flex xl:gap-4">
          <a
            href="https://wa.me/94703766481"
            target="_blank"
            rel="noreferrer"
            aria-label="WhatsApp"
            className="flex h-11 w-11 shrink-0 items-center justify-center border border-white/30 text-white transition hover:border-white/60 hover:bg-white/10"
          >
            <MessageCircle className="h-4 w-4" />
          </a>
          <a
            href="#contact"
            className="group flex shrink-0 items-center gap-2 whitespace-nowrap border border-red-600 bg-red-600 px-5 py-3 font-inter text-xs uppercase tracking-widest text-white transition hover:bg-red-700 xl:px-6"
          >
            Get a Free Quote
            <ArrowUpRight className="h-4 w-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>

        <button
          aria-label="Open menu"
          onClick={() => setMenuOpen(true)}
          className="flex flex-col items-end space-y-1.5 lg:hidden"
        >
          <div className="h-0.5 w-6 bg-white" />
          <div className="h-0.5 w-6 bg-white" />
          <div className="h-0.5 w-4 bg-white" />
        </button>
      </nav>

      <div
        className={`fixed inset-0 z-50 bg-black/95 backdrop-blur-sm transition-all duration-500 lg:hidden ${
          menuOpen ? 'visible opacity-100' : 'invisible opacity-0'
        }`}
      >
        <div className="flex h-full flex-col">
          <div className="flex items-center justify-between px-6 py-5">
            <div className="flex items-center bg-white px-3 py-2">
              <img src="/logo.png" alt="Sovation" className="h-6 w-auto" />
            </div>
            <button aria-label="Close menu" onClick={() => setMenuOpen(false)}>
              <X className="h-7 w-7 text-white" />
            </button>
          </div>

          <div className="flex flex-1 flex-col items-center justify-center gap-6">
            {NAV_LINKS.map((link, i) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="font-podium text-4xl uppercase text-white transition sm:text-5xl"
                style={{
                  transitionProperty: 'opacity, transform',
                  transitionDuration: '500ms',
                  transitionDelay: `${i * 80 + 100}ms`,
                  opacity: menuOpen ? 1 : 0,
                  transform: menuOpen ? 'translateY(0)' : 'translateY(20px)',
                }}
              >
                {link.label}
              </a>
            ))}

            <a
              href="#contact"
              onClick={() => setMenuOpen(false)}
              className="group mt-6 flex items-center gap-2 border border-red-600 bg-red-600 px-6 py-3 font-inter text-xs uppercase tracking-widest text-white transition hover:bg-red-700"
              style={{
                transitionProperty: 'opacity, transform',
                transitionDuration: '500ms',
                transitionDelay: `${NAV_LINKS.length * 80 + 100}ms`,
                opacity: menuOpen ? 1 : 0,
                transform: menuOpen ? 'translateY(0)' : 'translateY(20px)',
              }}
            >
              Get a Free Quote
              <ArrowUpRight className="h-4 w-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>
        </div>
      </div>
    </>
  )
}
