'use client'

import { useScroll, useTransform, motion } from 'framer-motion'
import Link from 'next/link'
import { useLang } from '@/contexts/LangContext'
import { translations } from '@/lib/i18n'
import type { Lang } from '@/lib/i18n'

export default function Nav() {
  const { scrollY } = useScroll()
  const bgOpacity = useTransform(scrollY, [0, 80], [0, 1])
  const { lang, setLang } = useLang()
  const tr = translations[lang].nav

  return (
    <motion.header className="fixed top-0 left-0 right-0 z-50 px-6 md:px-10 py-5 flex items-center justify-between">

      <motion.div
        style={{ opacity: bgOpacity }}
        className="absolute inset-0 bg-black/40 backdrop-blur-xl border-b border-white/[0.04] pointer-events-none"
      />

      <Link href="/" className="relative z-10 text-white font-bold text-lg tracking-tight select-none">
        BJ<span className="text-white/25">.</span>
      </Link>

      <div className="relative z-10 flex items-center gap-4 md:gap-5">

        <nav className="hidden md:flex items-center gap-7">
          {tr.links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="text-sm text-white/45 hover:text-white transition-colors duration-200"
            >
              {l.label}
            </Link>
          ))}
        </nav>

        {/* Language toggle */}
        <div className="flex items-center gap-0.5 bg-white/[0.06] rounded-full p-[3px]">
          {(['en', 'ka'] as Lang[]).map((l) => (
            <button
              key={l}
              onClick={() => setLang(l)}
              className={`text-[10px] font-bold px-2.5 py-[3px] rounded-full transition-all duration-200 tracking-widest uppercase ${
                lang === l
                  ? 'bg-white text-black'
                  : 'text-white/40 hover:text-white/70'
              }`}
            >
              {l}
            </button>
          ))}
        </div>

        <Link
          href="#contact"
          className="hidden md:inline-flex text-sm px-4 py-2 rounded-full bg-white text-black font-medium hover:bg-white/90 transition-colors duration-200"
        >
          {tr.cta}
        </Link>

        <button className="md:hidden flex flex-col gap-1.5 p-1">
          <span className="w-6 h-px bg-white/70 block" />
          <span className="w-4 h-px bg-white/70 block" />
        </button>
      </div>
    </motion.header>
  )
}
