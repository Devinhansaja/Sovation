import { useState } from 'react'
import { Play, ExternalLink, Maximize2 } from 'lucide-react'
import Reveal from './Reveal'
import Lightbox from './Lightbox'

const DEMO_VIDEO_URL =
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260606_154941_df1a96e1-a06f-450c-bd02-d863414cc1a0.mp4'

type Project =
  | { type: 'image'; id: string; title: string; category: string; src: string }
  | { type: 'video'; id: string; title: string; category: string; src: string }
  | { type: 'website'; id: string; title: string; category: string; url: string }

const PROJECTS: Project[] = [
  { type: 'image', id: 'img-1', title: 'Retail Brand Campaign', category: 'Social Media', src: 'https://picsum.photos/seed/sovation-1/900/700' },
  { type: 'video', id: 'vid-1', title: 'Product Launch Video', category: 'Video Editing', src: DEMO_VIDEO_URL },
  { type: 'website', id: 'web-1', title: 'Corporate Site Build', category: 'Websites', url: 'https://example.com' },
  { type: 'image', id: 'img-2', title: 'Instagram Content Series', category: 'Social Media', src: 'https://picsum.photos/seed/sovation-2/900/700' },
  { type: 'website', id: 'web-2', title: 'Online Store Build', category: 'Websites', url: 'https://example.com' },
  { type: 'video', id: 'vid-2', title: 'Brand Story Video', category: 'Video Editing', src: DEMO_VIDEO_URL },
  { type: 'image', id: 'img-3', title: 'Menu & Promo Graphics', category: 'Social Media', src: 'https://picsum.photos/seed/sovation-3/900/700' },
  { type: 'image', id: 'img-4', title: 'Event Photo Set', category: 'Social Media', src: 'https://picsum.photos/seed/sovation-4/900/700' },
]

const FILTERS = ['All', 'Websites', 'Video Editing', 'Social Media']

export default function Portfolio() {
  const [filter, setFilter] = useState('All')
  const [active, setActive] = useState<Project | null>(null)

  const visible = filter === 'All' ? PROJECTS : PROJECTS.filter((p) => p.category === filter)

  return (
    <section id="portfolio" className="border-t border-white/10 bg-black px-6 py-24 sm:px-10 lg:px-16 lg:py-32">
      <Reveal className="flex items-center gap-3">
        <span className="h-px w-10 bg-red-600" />
        <span className="font-inter text-xs uppercase tracking-[0.3em] text-white/60">Portfolio</span>
      </Reveal>
      <Reveal delay={100} as="h2" className="mt-6 font-podium text-3xl uppercase text-white sm:text-4xl lg:text-5xl">
        Selected Projects
      </Reveal>
      <Reveal delay={200} as="p" className="mt-4 max-w-2xl font-inter text-sm text-white/50 sm:text-base">
        A snapshot of past campaigns, edits, and builds. The samples below are placeholders —
        swap them out for your actual project images, videos, and live site links.
      </Reveal>

      <Reveal delay={280} className="mt-10 flex flex-wrap gap-3">
        {FILTERS.map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`border px-5 py-2.5 font-inter text-xs uppercase tracking-widest transition-colors duration-300 ${
              filter === f
                ? 'border-red-600 bg-red-600 text-white'
                : 'border-white/20 text-white/60 hover:border-white/40 hover:text-white'
            }`}
          >
            {f}
          </button>
        ))}
      </Reveal>

      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((project, i) => (
          <Reveal key={project.id} delay={(i % 3) * 100} y={28}>
            <ProjectCard project={project} onOpen={() => setActive(project)} />
          </Reveal>
        ))}
      </div>

      {active && (
        <Lightbox onClose={() => setActive(null)}>
          <ProjectDetail project={active} />
        </Lightbox>
      )}
    </section>
  )
}

function ProjectCard({ project, onOpen }: { project: Project; onOpen: () => void }) {
  return (
    <div className="group relative overflow-hidden border border-white/10 bg-neutral-950 transition-all duration-300 hover:-translate-y-1 hover:border-white/30">
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-black">
        {project.type === 'image' && (
          <img
            src={project.src}
            alt={project.title}
            loading="lazy"
            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          />
        )}

        {project.type === 'video' && (
          <>
            <video
              src={project.src}
              autoPlay
              muted
              loop
              playsInline
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 flex items-center justify-center bg-black/30 transition group-hover:bg-black/50">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-white/90 text-black transition group-hover:scale-110">
                <Play className="ml-0.5 h-5 w-5" fill="currentColor" />
              </div>
            </div>
          </>
        )}

        {project.type === 'website' && (
          <div className="relative h-full w-full">
            <div className="flex h-7 items-center gap-1.5 bg-neutral-900 px-3">
              <span className="h-2 w-2 rounded-full bg-white/20" />
              <span className="h-2 w-2 rounded-full bg-white/20" />
              <span className="h-2 w-2 rounded-full bg-white/20" />
            </div>
            <iframe
              src={project.url}
              title={project.title}
              loading="lazy"
              className="pointer-events-none h-[calc(100%-1.75rem)] w-full origin-top-left border-0"
              style={{ transform: 'scale(1)' }}
            />
            <div className="absolute inset-0 top-7 flex items-center justify-center bg-black/0 transition group-hover:bg-black/40">
              <Maximize2 className="h-8 w-8 text-white opacity-0 transition group-hover:opacity-100" />
            </div>
          </div>
        )}

        <button
          aria-label={`Open ${project.title}`}
          onClick={onOpen}
          className="absolute inset-0 h-full w-full cursor-pointer"
        />
      </div>

      <div className="p-5">
        <span className="font-inter text-[10px] uppercase tracking-widest text-red-600">
          {project.category}
        </span>
        <h3 className="mt-1 font-inter text-sm font-semibold text-white">{project.title}</h3>
      </div>
    </div>
  )
}

function ProjectDetail({ project }: { project: Project }) {
  if (project.type === 'image') {
    return (
      <img src={project.src} alt={project.title} className="max-h-[80vh] w-full object-contain" />
    )
  }

  if (project.type === 'video') {
    return (
      <video
        src={project.src}
        controls
        autoPlay
        playsInline
        className="max-h-[80vh] w-full bg-black"
      />
    )
  }

  return (
    <div className="flex h-[80vh] w-full flex-col overflow-hidden border border-white/10 bg-neutral-950">
      <div className="flex items-center justify-between gap-4 bg-neutral-900 px-4 py-2.5">
        <span className="truncate font-inter text-xs text-white/60">{project.url}</span>
        <a
          href={project.url}
          target="_blank"
          rel="noreferrer"
          className="flex shrink-0 items-center gap-1.5 font-inter text-xs uppercase tracking-widest text-white/70 transition hover:text-red-600"
        >
          Open Live
          <ExternalLink className="h-3.5 w-3.5" />
        </a>
      </div>
      <iframe src={project.url} title={project.title} className="h-full w-full border-0" />
    </div>
  )
}
