import { useState } from 'react'
import { Mail, Phone, Clock, ArrowUpRight } from 'lucide-react'
import Reveal from './Reveal'

export default function Contact() {
  const [submitted, setSubmitted] = useState(false)

  return (
    <section id="contact" className="border-t border-white/10 bg-black px-6 py-24 sm:px-10 lg:px-16 lg:py-32">
      <Reveal className="flex items-center gap-3">
        <span className="h-px w-10 bg-red-600" />
        <span className="font-inter text-xs uppercase tracking-[0.3em] text-white/60">Contact</span>
      </Reveal>
      <Reveal delay={100} as="h2" className="mt-6 font-podium text-3xl uppercase text-white sm:text-4xl lg:text-5xl">
        Get In Touch
      </Reveal>
      <Reveal delay={200} as="p" className="mt-4 max-w-2xl font-inter text-sm text-white/50 sm:text-base">
        Rather talk directly? Reach our team any time for a consultation or a quick project review.
      </Reveal>

      <div className="mt-14 grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
        <div className="flex flex-col gap-8">
          <Reveal delay={0} className="flex items-start gap-4">
            <Mail className="mt-1 h-5 w-5 text-red-600" />
            <div>
              <div className="font-inter text-xs uppercase tracking-widest text-white/40">
                Email Us
              </div>
              <div className="mt-1 font-inter text-base text-white">info@sovation.lk</div>
            </div>
          </Reveal>
          <Reveal delay={100} className="flex items-start gap-4">
            <Phone className="mt-1 h-5 w-5 text-red-600" />
            <div>
              <div className="font-inter text-xs uppercase tracking-widest text-white/40">Call Us</div>
              <div className="mt-1 font-inter text-base text-white">0703 766 481</div>
            </div>
          </Reveal>
          <Reveal delay={200} className="flex items-start gap-4">
            <Clock className="mt-1 h-5 w-5 text-red-600" />
            <div>
              <div className="font-inter text-xs uppercase tracking-widest text-white/40">
                Business Hours
              </div>
              <div className="mt-1 font-inter text-base text-white">Mon – Fri: 9:00 AM – 6:00 PM</div>
              <div className="font-inter text-base text-white">Saturday: 9:00 AM – 1:00 PM</div>
            </div>
          </Reveal>
        </div>

        <Reveal
          as="form"
          delay={150}
          onSubmit={(e: React.FormEvent) => {
            e.preventDefault()
            setSubmitted(true)
          }}
          className="flex flex-col gap-5"
        >
          <p className="font-inter text-sm text-white/50">
            Send us a few details and one of our consultants will follow up with a tailored proposal.
          </p>

          <div className="grid gap-5 sm:grid-cols-2">
            <label className="flex flex-col gap-2">
              <span className="font-inter text-xs uppercase tracking-widest text-white/40">
                Full Name *
              </span>
              <input
                required
                type="text"
                className="border border-white/20 bg-transparent px-4 py-3 font-inter text-sm text-white outline-none transition focus:border-red-600"
              />
            </label>
            <label className="flex flex-col gap-2">
              <span className="font-inter text-xs uppercase tracking-widest text-white/40">
                Email Address *
              </span>
              <input
                required
                type="email"
                className="border border-white/20 bg-transparent px-4 py-3 font-inter text-sm text-white outline-none transition focus:border-red-600"
              />
            </label>
          </div>

          <label className="flex flex-col gap-2">
            <span className="font-inter text-xs uppercase tracking-widest text-white/40">
              Phone Number
            </span>
            <input
              type="tel"
              className="border border-white/20 bg-transparent px-4 py-3 font-inter text-sm text-white outline-none transition focus:border-red-600"
            />
          </label>

          <label className="flex flex-col gap-2">
            <span className="font-inter text-xs uppercase tracking-widest text-white/40">
              Project Details
            </span>
            <textarea
              rows={4}
              className="border border-white/20 bg-transparent px-4 py-3 font-inter text-sm text-white outline-none transition focus:border-red-600"
            />
          </label>

          <label className="flex flex-col gap-2">
            <span className="font-inter text-xs uppercase tracking-widest text-white/40">
              How Did You Hear About Us?
            </span>
            <select className="border border-white/20 bg-black px-4 py-3 font-inter text-sm text-white outline-none transition focus:border-red-600">
              <option value="">Select an option...</option>
              <option value="google">Google Search</option>
              <option value="social">Social Media</option>
              <option value="referral">Referral</option>
              <option value="other">Other</option>
            </select>
          </label>

          <button
            type="submit"
            className="group mt-2 flex w-fit items-center gap-2 bg-red-600 px-8 py-4 font-inter text-xs uppercase tracking-widest text-white transition hover:bg-red-700"
          >
            {submitted ? 'Message Sent' : 'Send Message'}
            <ArrowUpRight className="h-4 w-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>
        </Reveal>
      </div>
    </section>
  )
}
