'use client'

import { motion } from 'framer-motion'
import { useLang } from '@/contexts/LangContext'
import { translations } from '@/lib/i18n'

const skills = [
  'React Native', 'React.js', 'TypeScript', 'Redux Toolkit', 'Firebase',
  'Expo', 'TailwindCSS', 'Node.js', 'PostgreSQL', 'Figma', 'REST API', 'Context API',
  'React Native', 'React.js', 'TypeScript', 'Redux Toolkit', 'Firebase',
  'Expo', 'TailwindCSS', 'Node.js', 'PostgreSQL', 'Figma', 'REST API', 'Context API',
]

export default function About() {
  const { lang } = useLang()
  const tr = translations[lang].about

  return (
    <section id="about" className="relative py-32 md:py-40 px-6 md:px-10">
      <div className="max-w-7xl mx-auto">

        <div className="h-px bg-white/[0.06] mb-24" />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-start mb-24">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          >
            <p className="text-white/30 text-xs tracking-[0.4em] uppercase mb-6">{tr.label}</p>
            <p className="text-[clamp(1.4rem,2.8vw,2.2rem)] font-medium text-white leading-[1.2] tracking-tight mb-8">
              {tr.headline}
            </p>
            <p className="text-white/45 text-base md:text-lg leading-relaxed mb-5">
              {tr.bio1.split('ForGood').map((part, i, arr) =>
                i < arr.length - 1
                  ? <span key={i}>{part}<span className="text-white/70">ForGood</span></span>
                  : <span key={i}>{part}</span>
              )}
            </p>
            <p className="text-white/30 text-base leading-relaxed">{tr.bio2}</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.9, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="grid grid-cols-3 gap-6 lg:pt-16"
          >
            {tr.stats.map((s) => (
              <div key={s.label} className="flex flex-col gap-2">
                <span className="text-3xl md:text-4xl font-bold text-white tracking-tight whitespace-pre-line leading-tight">
                  {s.value}
                </span>
                <span className="text-white/35 text-xs leading-tight">{s.label}</span>
              </div>
            ))}
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="overflow-hidden border-y border-white/[0.06] py-5"
        >
          <div className="flex gap-10 animate-marquee whitespace-nowrap w-max">
            {skills.map((skill, i) => (
              <span key={i} className="text-white/20 text-sm font-medium tracking-widest uppercase">
                {skill}<span className="ml-10 text-white/10">·</span>
              </span>
            ))}
          </div>
        </motion.div>

      </div>
    </section>
  )
}
