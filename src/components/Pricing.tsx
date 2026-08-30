import { useState } from 'react'
import { Check } from 'lucide-react'
import Reveal from './Reveal'

type Plan = {
  badge?: string
  tier: string
  duration: string
  title: string
  description: string
  price: string
  priceNote: string
  priceSuffix: string
  features: string[]
}

type Category = {
  key: string
  label: string
  intro: string
  plans: Plan[]
}

const CATEGORIES: Category[] = [
  {
    key: 'websites',
    label: 'Websites',
    intro:
      'Pick a proven template or go fully custom with a build engineered to convert visitors into customers.',
    plans: [
      {
        tier: 'Starter',
        duration: '5-10 Days',
        title: 'Starter Website',
        description:
          'A great fit for small businesses, salons, and shops looking for an affordable, professional web presence.',
        price: 'LKR 15K',
        priceNote: 'One-Time',
        priceSuffix: 'Onwards',
        features: [
          'Up to 5 pages',
          'Mobile-friendly layout',
          'Contact form & WhatsApp sync',
          'Basic SEO & free SSL',
        ],
      },
      {
        badge: 'Most Popular',
        tier: 'Business',
        duration: '2-4 Weeks',
        title: 'Business Website',
        description:
          'Built for growing companies that need a dynamic blog and an easy-to-manage CMS behind the scenes.',
        price: 'LKR 75K',
        priceNote: 'One-Time',
        priceSuffix: 'Onwards',
        features: [
          'Up to 10-15 pages',
          'Admin panel / CMS access',
          'Blog & dynamic content sections',
          'Advanced on-page SEO',
        ],
      },
      {
        tier: 'Corporate',
        duration: '4-12 Weeks',
        title: 'Premium Corporate',
        description:
          'A fully custom build for large enterprises, premium brands, and international corporations.',
        price: 'LKR 200K',
        priceNote: 'Custom Scope',
        priceSuffix: 'Onwards',
        features: [
          'Bespoke, high-end UI design',
          'API & CRM integration',
          'Payment gateway setup',
          'Priority ongoing support',
        ],
      },
    ],
  },
  {
    key: 'systems',
    label: 'Business Systems',
    intro:
      'Streamline operations, manage stock, track payments, and organize customer data with software built around your business.',
    plans: [
      {
        tier: 'Basic',
        duration: '3-6 Weeks',
        title: 'Basic System',
        description:
          'Straightforward operations tracking and database management for day-to-day business needs.',
        price: 'LKR 80K',
        priceNote: 'One-Time',
        priceSuffix: 'Onwards',
        features: [
          'Secure login system',
          'Operations overview dashboard',
          'User profiles & role permissions',
          'Full create, read, update, delete access',
          'Basic reporting & data storage',
        ],
      },
      {
        badge: 'Most Popular',
        tier: 'Advanced',
        duration: '6-12 Weeks',
        title: 'Advanced Business',
        description:
          'A custom CRM, billing, and point-of-sale toolkit built to run more complex day-to-day operations.',
        price: 'LKR 180K',
        priceNote: 'One-Time',
        priceSuffix: 'Onwards',
        features: [
          'Role-based multi-user access',
          'Interactive charts & reporting',
          'Invoice generation & receipts',
          'API links & cloud data sync',
          'Multi-channel notifications',
        ],
      },
      {
        tier: 'Enterprise',
        duration: '12+ Weeks',
        title: 'Enterprise System',
        description:
          'A fully bespoke platform covering custom logistics software and end-to-end workflow automation.',
        price: 'LKR 500K',
        priceNote: 'Custom Scope',
        priceSuffix: 'Onwards',
        features: [
          'Custom system architecture',
          'Tailored ERP modules & automations',
          'Native iOS / Android app wrapper',
          'Advanced encryption & cloud hosting',
          'Dedicated SLAs & DevOps support',
        ],
      },
    ],
  },
  {
    key: 'social',
    label: 'Social Media',
    intro:
      'Hand off your design, copywriting, strategy, and video work to a dedicated team on a flexible monthly plan.',
    plans: [
      {
        tier: 'Starter',
        duration: 'Monthly',
        title: 'Social Starter',
        description:
          'A monthly plan built to kickstart your organic reach and get consistent content out the door.',
        price: 'LKR 30K',
        priceNote: 'Per Month',
        priceSuffix: 'Onwards',
        features: [
          '6 creative posts per month',
          '2 mobile-ready content reels',
          'Facebook + Instagram management',
          'English captions & hashtags',
          'Simple monthly engagement report',
        ],
      },
      {
        badge: 'Best for SMEs',
        tier: 'Growth',
        duration: 'Monthly',
        title: 'Social Growth',
        description:
          'A results-focused plan for growing SMEs and retail businesses ready to scale their reach.',
        price: 'LKR 50K',
        priceNote: 'Per Month',
        priceSuffix: 'Onwards',
        features: [
          '10 creative posts per month',
          '4 content reels + 1 short video',
          'Facebook + Instagram profile sync',
          'Bilingual (Sinhala + English) captions',
          'Monthly content calendar & ad setup',
          'Monthly performance analytics report',
        ],
      },
      {
        tier: 'Premium',
        duration: 'Monthly',
        title: 'Social Premium',
        description: 'A full-strategy plan run by our senior digital and social media specialists.',
        price: 'LKR 75K',
        priceNote: 'Per Month',
        priceSuffix: 'Onwards',
        features: [
          '15 creative posts per month',
          '6 reels + 2 high-quality short videos',
          'Facebook + Instagram + TikTok management',
          'Dedicated strategy & campaign planning',
          'Full performance analysis dashboard',
        ],
      },
    ],
  },
]

export default function Pricing() {
  const [active, setActive] = useState(CATEGORIES[0].key)
  const category = CATEGORIES.find((c) => c.key === active)!

  return (
    <section id="pricing" className="border-t border-white/10 bg-black px-6 py-24 sm:px-10 lg:px-16 lg:py-32">
      <Reveal className="flex items-center gap-3">
        <span className="h-px w-10 bg-red-600" />
        <span className="font-inter text-xs uppercase tracking-[0.3em] text-white/60">Pricing</span>
      </Reveal>
      <Reveal delay={100} as="h2" className="mt-6 font-podium text-3xl uppercase text-white sm:text-4xl lg:text-5xl">
        Straightforward Pricing
      </Reveal>

      <Reveal delay={200} className="mt-10 flex flex-wrap gap-3">
        {CATEGORIES.map((c) => (
          <button
            key={c.key}
            onClick={() => setActive(c.key)}
            className={`border px-6 py-3 font-inter text-xs uppercase tracking-widest transition-colors duration-300 ${
              active === c.key
                ? 'border-red-600 bg-red-600 text-white'
                : 'border-white/20 text-white/60 hover:border-white/40 hover:text-white'
            }`}
          >
            {c.label}
          </button>
        ))}
      </Reveal>

      <Reveal delay={280} as="p" className="mt-6 max-w-2xl font-inter text-sm text-white/50 sm:text-base">
        {category.intro}
      </Reveal>

      <div className="mt-12 grid gap-6 lg:grid-cols-3">
        {category.plans.map((plan, i) => (
          <Reveal
            key={`${active}-${plan.tier}`}
            delay={i * 130}
            y={32}
            className={`relative flex flex-col border p-8 transition-all duration-300 hover:-translate-y-1 ${
              plan.badge
                ? 'border-red-600 bg-neutral-950 hover:shadow-[0_0_30px_-10px_rgba(220,38,38,0.5)]'
                : 'border-white/10 bg-black hover:border-white/30'
            }`}
          >
            {plan.badge && (
              <span className="absolute -top-3 left-8 bg-red-600 px-3 py-1 font-inter text-[10px] font-semibold uppercase tracking-widest text-white">
                {plan.badge}
              </span>
            )}

            <div className="flex items-center justify-between">
              <span className="font-inter text-xs font-semibold uppercase tracking-widest text-white/50">
                {plan.tier}
              </span>
              <span className="font-inter text-xs uppercase tracking-widest text-white/40">
                {plan.duration}
              </span>
            </div>

            <h3 className="mt-5 font-podium text-2xl uppercase text-white">{plan.title}</h3>
            <p className="mt-3 font-inter text-sm leading-relaxed text-white/50">{plan.description}</p>

            <div className="mt-8 flex items-baseline gap-2">
              <span className="font-inter text-4xl font-bold text-white">{plan.price}</span>
            </div>
            <span className="font-inter text-xs uppercase tracking-widest text-white/40">
              {plan.priceNote} · {plan.priceSuffix}
            </span>

            <ul className="mt-8 flex flex-1 flex-col gap-3">
              {plan.features.map((feature) => (
                <li key={feature} className="flex items-start gap-3 font-inter text-sm text-white/70">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-red-600" />
                  {feature}
                </li>
              ))}
            </ul>

            <a
              href="#contact"
              className={`mt-8 flex items-center justify-center py-3 font-inter text-xs uppercase tracking-widest transition ${
                plan.badge
                  ? 'bg-red-600 text-white hover:bg-red-700'
                  : 'border border-white/30 text-white hover:border-white/60 hover:bg-white/10'
              }`}
            >
              Choose Plan
            </a>
          </Reveal>
        ))}
      </div>

      <Reveal delay={100} as="p" className="mt-10 max-w-3xl font-inter text-xs leading-relaxed text-white/40">
        <span className="font-semibold uppercase tracking-widest text-white/60">Please Note: </span>
        Ad spend, influencer fees, studio hire, talent costs, camera crews, travel, product shoots,
        and premium stock assets are quoted separately depending on your campaign's specific needs.
      </Reveal>
    </section>
  )
}
