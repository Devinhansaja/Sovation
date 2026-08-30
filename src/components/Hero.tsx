import { ArrowUpRight, Award, Crown } from 'lucide-react'

const VIDEO_URL =
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260606_154941_df1a96e1-a06f-450c-bd02-d863414cc1a0.mp4'

const SERVICES = [
  'Social Media Marketing',
  'Visual Identity & Branding',
  'Custom Website Builds',
  'Online Store Development',
  'Tailored Business Software',
  'Workflow Automation',
]

export default function Hero() {
  return (
    <section id="hero" className="relative h-screen w-full overflow-hidden bg-black">
      <video
        className="absolute inset-0 h-full w-full object-cover"
        src={VIDEO_URL}
        autoPlay
        muted
        loop
        playsInline
      />
      <div className="absolute inset-0 bg-black/60" />

      <div className="relative z-10 flex h-full flex-col">
        <div className="flex flex-1 items-center px-6 sm:px-10 lg:px-16">
          <div className="max-w-3xl">
            <div className="animate-fade-up mb-6 flex items-center gap-2 lg:mb-8">
              <Crown className="h-4 w-4 text-white/70" />
              <span className="font-inter text-xs uppercase tracking-[0.3em] text-white/70 sm:text-sm">
                Sovation Digital Studio
              </span>
            </div>

            <h1 className="animate-fade-up-delay-1 font-podium uppercase leading-[0.92] tracking-tight text-white">
              <span className="block text-[clamp(2.8rem,8vw,7rem)]">Strategy.</span>
              <span className="block text-[clamp(2.8rem,8vw,7rem)]">
                Build<span className="text-red-600">.</span>
              </span>
              <span className="block text-[clamp(2.8rem,8vw,7rem)]">Scale.</span>
            </h1>

            <p className="animate-fade-up-delay-2 mt-6 max-w-md font-inter text-sm leading-relaxed text-white/70 sm:text-base lg:mt-8">
              A full-service web and marketing studio based in Sri Lanka —
              <span className="font-bold text-white"> we turn online attention into real business results.</span>
            </p>

            <div className="animate-fade-up-delay-3 mt-8 flex flex-wrap items-center gap-4 sm:gap-6 lg:mt-10">
              <a
                href="#contact"
                className="group flex items-center gap-2 bg-red-600 px-5 py-3 font-inter text-[11px] uppercase tracking-widest text-white transition hover:bg-red-700 sm:px-7 sm:py-4 sm:text-xs"
              >
                Request a Quote
                <ArrowUpRight className="h-4 w-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              <div className="hidden items-center gap-3 sm:flex">
                <Award className="h-8 w-8 text-white/50" />
                <div className="font-inter text-xs uppercase tracking-wider text-white/60">
                  <div>Backed By</div>
                  <div>Local Brands</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="animate-fade-in-delay relative overflow-hidden border-t border-white/10 py-4">
          <div className="marquee flex w-max gap-12 whitespace-nowrap">
            {[...SERVICES, ...SERVICES].map((service, i) => (
              <span
                key={i}
                className="font-inter text-xs uppercase tracking-[0.2em] text-white/50 sm:text-sm"
              >
                {service}
                <span className="ml-12 text-red-600">/</span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
