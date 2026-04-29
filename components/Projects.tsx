'use client'

import { useState, useCallback } from 'react'
import { motion } from 'framer-motion'
import { useLang } from '@/contexts/LangContext'
import { translations } from '@/lib/i18n'

// ─── Phone mockup ─────────────────────────────────────────────────────────────
function PhoneFrame({
  src, index, rotation = 0, scale = 1, zIndex = 0, translateY = 0,
}: {
  src: string; index: number; rotation?: number
  scale?: number; zIndex?: number; translateY?: number
}) {
  const [err, setErr] = useState(false)
  return (
    <div
      className="relative shrink-0"
      style={{ width: 130, aspectRatio: '9 / 19.5', transform: `rotate(${rotation}deg) scale(${scale}) translateY(${translateY}px)`, zIndex, transformOrigin: 'bottom center' }}
    >
      <div className="absolute inset-0 rounded-[13%] bg-[#1a1a1a] shadow-[0_30px_80px_rgba(0,0,0,0.7)] border border-white/[0.08]">
        <div className="absolute -left-[3px] top-[22%] w-[3px] h-[8%] bg-white/10 rounded-l-sm" />
        <div className="absolute -left-[3px] top-[32%] w-[3px] h-[14%] bg-white/10 rounded-l-sm" />
        <div className="absolute -right-[3px] top-[28%] w-[3px] h-[10%] bg-white/10 rounded-r-sm" />
        <div className="absolute inset-[2.5%] rounded-[12%] bg-black overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-[7%] z-10 flex items-center justify-between px-[12%]">
            <span className="text-white/60 text-[5px] font-medium">9:41</span>
            <div className="flex items-center gap-[2px]">
              <div className="w-[8px] h-[4px] border border-white/40 rounded-[1px] relative">
                <div className="absolute left-[1px] top-[1px] bottom-[1px] right-[3px] bg-white/60 rounded-[0.5px]" />
                <div className="absolute -right-[2px] top-[1px] bottom-[1px] w-[1px] bg-white/40 rounded-full" />
              </div>
            </div>
          </div>
          <div className="absolute top-[1.5%] left-1/2 -translate-x-1/2 w-[30%] h-[4%] bg-black rounded-full z-20" />
          {!err ? (
            <img src={src} alt={`Screenshot ${index + 1}`} className="absolute inset-0 w-full h-full object-cover object-top" onError={() => setErr(true)} />
          ) : (
            <div className="absolute inset-0 flex items-center justify-center bg-zinc-900">
              <span className="text-white/15 text-xs font-mono">{String(index + 1).padStart(2, '0')}</span>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

function MobileGallery({ images }: { images: string[] }) {
  const phones = [
    { rotation: -9, scale: 0.88, translateY: 18, zIndex: 1 },
    { rotation: -3, scale: 0.96, translateY: 6,  zIndex: 3 },
    { rotation:  3, scale: 0.96, translateY: 6,  zIndex: 3 },
    { rotation:  9, scale: 0.88, translateY: 18, zIndex: 1 },
  ]
  return (
    <div className="flex items-end justify-center gap-3 py-6 px-2">
      {images.map((src, i) => (
        <PhoneFrame key={i} src={src} index={i} {...phones[i]} />
      ))}
    </div>
  )
}

// ─── Desktop screenshot grid ──────────────────────────────────────────────────
function DesktopGrid({ images, blobGradient }: { images: string[]; blobGradient: string }) {
  const [errors, setErrors] = useState<Record<number, boolean>>({})
  const onError = useCallback((i: number) => setErrors((p) => ({ ...p, [i]: true })), [])
  return (
    <div className="grid grid-cols-2 gap-1.5 rounded-xl overflow-hidden">
      {images.map((src, i) => (
        <div key={i} className={`relative aspect-video bg-gradient-to-br ${blobGradient} border border-white/[0.04] overflow-hidden rounded-sm`}>
          {!errors[i] && <img src={src} alt="" className="w-full h-full object-cover" onError={() => onError(i)} />}
          {errors[i] && (
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-white/10 text-xs font-mono">{String(i + 1).padStart(2, '0')}</span>
            </div>
          )}
        </div>
      ))}
    </div>
  )
}

// ─── Data ─────────────────────────────────────────────────────────────────────
type DescKey = 'forgood' | 'youtubeleague' | 'soniq' | 'gaming'

type Project = {
  id: number; title: string; descKey: DescKey
  tags: string[]; year: string; gradient: string; blobGradient: string
  images?: string[]; isMobile?: boolean; featured?: boolean; link?: string
}

const projects: Project[] = [
  {
    id: 1,
    title: 'ForGood',
    descKey: 'forgood',
    tags: ['React Native', 'Redux Toolkit', 'TypeScript', 'Firebase'],
    year: '2023 – 2026',
    link: 'https://apps.apple.com/dk/app/forgood-love-for-good/id6444334858',
    gradient: 'from-rose-500/10 to-pink-500/5',
    blobGradient: 'from-rose-600/30 via-pink-600/20 to-transparent',
    featured: true,
    isMobile: true,
    images: ['/projects/forgood/0x0ss.png', '/projects/forgood/0xss01.png', '/projects/forgood/0x0ss2.png', '/projects/forgood/0x0ss3.png'],
  },
  {
    id: 2,
    title: 'Youtube Legends League',
    descKey: 'youtubeleague',
    tags: ['React', 'TypeScript', 'TailwindCSS'],
    year: '2022',
    link: 'https://youtubelegends.ge/',
    gradient: 'from-red-500/10 to-orange-500/5',
    blobGradient: 'from-red-600/30 via-orange-600/20 to-transparent',
    featured: true,
    isMobile: false,
    images: ['/projects/youtubeleague/1.png', '/projects/youtubeleague/2.png', '/projects/youtubeleague/3.png', '/projects/youtubeleague/4.png'],
  },
  {
    id: 3,
    title: 'Soniq IQ',
    descKey: 'soniq',
    tags: ['React.js', 'TypeScript', 'CSS Modules'],
    year: '2022',
    link: 'https://www.loup.de/projekt/soniq',
    gradient: 'from-violet-500/10 to-purple-500/5',
    blobGradient: 'from-violet-600/30 via-purple-600/20 to-transparent',
    featured: true,
    isMobile: false,
    images: ['/projects/soniq/1.png', '/projects/soniq/2.png', '/projects/soniq/3.png', '/projects/soniq/4.png'],
  },
  {
    id: 4,
    title: 'Gaming Admin Panel',
    descKey: 'gaming',
    tags: ['React', 'TypeScript', 'json-server', 'Modular Architecture'],
    year: '2024',
    gradient: 'from-emerald-500/10 to-teal-500/5',
    blobGradient: 'from-emerald-600/30 via-teal-600/20 to-transparent',
    featured: true,
    isMobile: false,
    images: ['/projects/gaming/1.png', '/projects/gaming/2.png', '/projects/gaming/3.png', '/projects/gaming/4.png'],
  },
]

// ─── Component ────────────────────────────────────────────────────────────────
export default function Projects() {
  const { lang } = useLang()
  const tr = translations[lang].projects

  return (
    <section id="work" className="relative py-16 md:py-24 px-6 md:px-10">
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="mb-16"
        >
          <p className="text-white/30 text-xs tracking-[0.4em] uppercase mb-4">{tr.label}</p>
          <h2 className="text-[clamp(3rem,7vw,6rem)] font-bold text-white tracking-tight leading-none">
            {tr.title}<span className="text-white/20">.</span>
          </h2>
        </motion.div>

        {/* Featured cards */}
        <div className="flex flex-col gap-5 mb-5">
          {projects.filter((p) => p.featured).map((project, i) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.85, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -4, transition: { duration: 0.25, ease: 'easeOut' } }}
              className="group relative rounded-2xl overflow-hidden"
            >
              <div className={`relative p-7 md:p-10 bg-gradient-to-br ${project.gradient} border border-white/[0.07] rounded-2xl transition-all duration-500 group-hover:border-white/[0.14] overflow-hidden`}>

                <div className={`absolute -top-28 -right-28 w-96 h-96 rounded-full bg-gradient-to-br ${project.blobGradient} blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none`} />

                <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
                  <div className="order-2 lg:order-1">
                    {project.images && (
                      project.isMobile
                        ? <MobileGallery images={project.images} />
                        : <DesktopGrid images={project.images} blobGradient={project.blobGradient} />
                    )}
                  </div>

                  <div className="order-1 lg:order-2 flex flex-col gap-6">
                    <div className="flex justify-between items-start">
                      <span className="font-mono text-white/20 text-sm tabular-nums">
                        {String(project.id).padStart(2, '0')}
                      </span>
                      <span className="text-white/20 text-sm">{project.year}</span>
                    </div>

                    <div>
                      <p className="text-white/30 text-[10px] tracking-[0.35em] uppercase mb-3">
                        {tr.subtitles[project.descKey]}
                      </p>
                      <h3 className="text-[clamp(2rem,4vw,3.2rem)] font-bold text-white leading-none tracking-tight">
                        {project.title}
                      </h3>
                    </div>

                    <p className="text-white/45 text-sm md:text-base leading-relaxed">
                      {tr.descriptions[project.descKey]}
                    </p>

                    <div className="flex items-center justify-between pt-2">
                      <div className="flex flex-wrap gap-1.5">
                        {project.tags.map((tag) => (
                          <span key={tag} className="text-[11px] px-2.5 py-1 rounded-full bg-white/[0.05] border border-white/[0.08] text-white/35 font-medium">
                            {tag}
                          </span>
                        ))}
                      </div>
                      {project.link && (
                        <a
                          href={project.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-2 text-white/30 hover:text-white transition-colors duration-200 shrink-0 ml-4 group/link"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <span className="text-xs tracking-wide hidden sm:block opacity-0 group-hover/link:opacity-100 transition-opacity duration-200">
                            {tr.visit}
                          </span>
                          <svg width="20" height="20" viewBox="0 0 20 20" fill="none"
                            className="group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform duration-200"
                          >
                            <path d="M5 15L15 5M15 5H8M15 5V12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Smaller cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {projects.filter((p) => !p.featured).map((project, i) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.8, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -5, transition: { duration: 0.25, ease: 'easeOut' } }}
              className="group relative rounded-2xl overflow-hidden"
            >
              <div className="relative h-full min-h-[280px] p-8 bg-white/[0.025] border border-white/[0.07] rounded-2xl transition-all duration-500 group-hover:border-white/[0.14] group-hover:bg-white/[0.04] overflow-hidden">
                <div className={`absolute -top-20 -right-20 w-64 h-64 rounded-full bg-gradient-to-br ${project.blobGradient} blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none`} />

                <div className="relative z-10 flex flex-col h-full">
                  <div className="flex justify-between items-start mb-auto">
                    <span className="font-mono text-white/20 text-sm tabular-nums">{String(project.id).padStart(2, '0')}</span>
                    <span className="text-white/20 text-sm">{project.year}</span>
                  </div>

                  <div className="mt-8 mb-3">
                    <p className="text-white/25 text-[10px] tracking-[0.3em] uppercase mb-2">{tr.subtitles[project.descKey]}</p>
                    <h3 className="text-2xl md:text-3xl font-bold text-white leading-none tracking-tight">{project.title}</h3>
                  </div>

                  <p className="text-white/40 text-sm leading-relaxed mb-7">{tr.descriptions[project.descKey]}</p>

                  <div className="flex items-center justify-between mt-auto">
                    <div className="flex flex-wrap gap-1.5">
                      {project.tags.map((tag) => (
                        <span key={tag} className="text-[11px] px-2.5 py-1 rounded-full bg-white/[0.05] border border-white/[0.07] text-white/35 font-medium">
                          {tag}
                        </span>
                      ))}
                    </div>
                    {project.link ? (
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-white/25 hover:text-white transition-colors duration-300 ml-4 shrink-0"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <svg width="18" height="18" viewBox="0 0 18 18" fill="none"
                          className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300"
                        >
                          <path d="M4 14L14 4M14 4H7M14 4V11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </a>
                    ) : (
                      <div className="text-white/20 ml-4 shrink-0">
                        <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                          <path d="M4 14L14 4M14 4H7M14 4V11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

      </div>
    </section>
  )
}
