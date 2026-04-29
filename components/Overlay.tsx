'use client'

import { MotionValue, motion, useTransform } from 'framer-motion'
import { useLang } from '@/contexts/LangContext'
import { translations } from '@/lib/i18n'

interface OverlayProps {
  scrollYProgress: MotionValue<number>
}

export default function Overlay({ scrollYProgress }: OverlayProps) {
  const { lang } = useLang()
  const tr = translations[lang].hero

  const s1Opacity = useTransform(scrollYProgress, [0, 0.12, 0.22], [1, 1, 0])
  const s1Y = useTransform(scrollYProgress, [0, 0.22], [0, -50])

  const s2Opacity = useTransform(scrollYProgress, [0.26, 0.34, 0.50, 0.57], [0, 1, 1, 0])
  const s2X = useTransform(scrollYProgress, [0.26, 0.36, 0.57], [-60, 0, -60])

  const s3Opacity = useTransform(scrollYProgress, [0.58, 0.66, 0.80, 0.88], [0, 1, 1, 0])
  const s3X = useTransform(scrollYProgress, [0.58, 0.68, 0.88], [60, 0, 60])

  const indicatorOpacity = useTransform(scrollYProgress, [0, 0.06], [1, 0])

  // Text is always white — overlay sits on top of the dark video canvas
  return (
    <div className="absolute inset-0 z-10 pointer-events-none select-none">

      {/* S1 — Center hero */}
      <motion.div
        style={{ opacity: s1Opacity, y: s1Y }}
        className="absolute inset-0 flex items-center justify-center text-center px-6"
      >
        <div>
          <p className="text-white/30 text-xs tracking-[0.4em] uppercase mb-6 font-light">
            {tr.label}
          </p>
          <h1 className="text-[clamp(3rem,9vw,8rem)] font-bold text-white leading-[0.9] tracking-tight">
            {tr.name}<span className="text-white/20">.</span>
          </h1>
          <p className="text-[clamp(1rem,2.5vw,1.75rem)] text-white/40 mt-6 font-light tracking-wide">
            {tr.tagline}
          </p>
        </div>
      </motion.div>

      {/* S2 — Left */}
      <motion.div
        style={{ opacity: s2Opacity, x: s2X }}
        className="absolute inset-y-0 left-0 flex items-center px-8 md:px-20 lg:px-28"
      >
        <div className="max-w-lg">
          <p className="text-white/25 text-xs tracking-[0.4em] uppercase mb-5">{tr.s2.label}</p>
          <h2 className="text-[clamp(2.5rem,6vw,5.5rem)] font-bold text-white leading-[1] tracking-tight">
            {tr.s2.line1}<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-fuchsia-400">
              {tr.s2.accent}
            </span>
            <br />{tr.s2.line3}
          </h2>
        </div>
      </motion.div>

      {/* S3 — Right */}
      <motion.div
        style={{ opacity: s3Opacity, x: s3X }}
        className="absolute inset-y-0 right-0 flex items-center px-8 md:px-20 lg:px-28 text-right"
      >
        <div className="max-w-lg">
          <p className="text-white/25 text-xs tracking-[0.4em] uppercase mb-5">{tr.s3.label}</p>
          <h2 className="text-[clamp(2.5rem,6vw,5.5rem)] font-bold text-white leading-[1] tracking-tight">
            {tr.s3.line1}<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-400">
              {tr.s3.accent}
            </span>
            <br />{tr.s3.line3}
          </h2>
        </div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        style={{ opacity: indicatorOpacity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3"
      >
        <span className="text-white/25 text-[10px] tracking-[0.5em] uppercase">{tr.scroll}</span>
        <div className="relative w-px h-10 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-white/40 to-transparent animate-[slideDown_1.5s_ease-in-out_infinite]" />
        </div>
      </motion.div>

      {/* Cinematic vignette */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse at center, transparent 50%, rgba(0,0,0,0.6) 100%)' }}
      />
    </div>
  )
}
