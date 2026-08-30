import { useState } from 'react'
import { Plus } from 'lucide-react'
import Reveal from './Reveal'

const FAQS = [
  {
    question: 'How do I know which package fits my business?',
    answer:
      "Go with Starter if you just need a clean, simple online presence. Business (our most popular pick) suits growing companies that want a blog, an admin dashboard, map integrations, and stronger SEO. Corporate and Premium tiers are built for custom database work, multi-language sites, payment integrations, or fully custom enterprise apps.",
  },
  {
    question: 'Can I pair a website plan with social media management?',
    answer:
      'Definitely — most of our clients combine a website package with ongoing social media management for stronger, more consistent outreach. We offer discounted bundle rates, so reach out and we can put together a combined proposal.',
  },
  {
    question: "What's excluded from the package pricing?",
    answer:
      'Domain registration, hosting, paid plugins or templates, API keys, SMS gateways, payment gateway fees, and ad spend are all billed separately. Shoots, travel, and product photography are quoted individually based on where you\'re located.',
  },
  {
    question: 'How quickly can a project go live?',
    answer:
      'Starter sites are typically ready in 5-10 working days, Business sites in 2-4 weeks, and Corporate or Enterprise builds in 4-12+ weeks depending on scope. Basic business systems take 3-6 weeks, with advanced CRM/POS builds running 6-12 weeks.',
  },
  {
    question: 'How does payment work?',
    answer:
      "We use a simple 50-40-10 milestone structure: 50% upfront to begin work, 40% once you've reviewed the design/build, and the final 10% at launch and handover. Monthly social media plans are billed at the start of each month.",
  },
]

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0)

  return (
    <section id="faq" className="border-t border-white/10 bg-black px-6 py-24 sm:px-10 lg:px-16 lg:py-32">
      <Reveal className="flex items-center gap-3">
        <span className="h-px w-10 bg-red-600" />
        <span className="font-inter text-xs uppercase tracking-[0.3em] text-white/60">FAQ</span>
      </Reveal>
      <Reveal delay={100} as="h2" className="mt-6 font-podium text-3xl uppercase text-white sm:text-4xl lg:text-5xl">
        Common Questions
      </Reveal>
      <Reveal delay={200} as="p" className="mt-4 max-w-2xl font-inter text-sm text-white/50 sm:text-base">
        Curious about our packages, process, or turnaround times? We've answered the questions we
        hear most often below.
      </Reveal>

      <div className="mt-12 divide-y divide-white/10 border-y border-white/10">
        {FAQS.map((faq, i) => {
          const isOpen = open === i
          return (
            <Reveal key={faq.question} delay={i * 90} as="div">
              <button
                onClick={() => setOpen(isOpen ? null : i)}
                className="flex w-full items-center justify-between gap-6 py-6 text-left"
              >
                <span className="font-inter text-base font-medium text-white sm:text-lg">
                  {faq.question}
                </span>
                <Plus
                  className={`h-5 w-5 shrink-0 text-red-600 transition-transform duration-300 ${
                    isOpen ? 'rotate-45' : ''
                  }`}
                />
              </button>
              <div
                className="grid overflow-hidden transition-all duration-300"
                style={{ gridTemplateRows: isOpen ? '1fr' : '0fr' }}
              >
                <div className="overflow-hidden">
                  <p className="pb-6 font-inter text-sm leading-relaxed text-white/50 sm:text-base">
                    {faq.answer}
                  </p>
                </div>
              </div>
            </Reveal>
          )
        })}
      </div>
    </section>
  )
}
