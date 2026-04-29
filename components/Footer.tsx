'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { useLang } from '@/contexts/LangContext'
import { translations } from '@/lib/i18n'

const EMAIL = 'badu.jgenti@gmail.com'
const RESUME_URL = 'https://drive.google.com/file/d/1hME4Ew-vetIetMMc7TFeFgmvk2bij3NT/view?usp=sharing'
const GITHUB_URL = 'https://github.com/badujgenti'
const LINKEDIN_URL = 'https://www.linkedin.com/in/badu-jgenti-54abb1141/'

export default function Footer() {
  const { lang } = useLang()
  const tr = translations[lang].footer
  const [copied, setCopied] = useState(false)

  function copyEmail() {
    navigator.clipboard.writeText(EMAIL).then(() => {
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    })
  }

  return (
    <footer id="contact" className="relative py-24 md:py-32 px-6 md:px-10 overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] rounded-full bg-white/[0.02] blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        <div className="h-px bg-white/[0.06] mb-24" />

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-20"
        >
          <p className="text-white/25 text-xs tracking-[0.4em] uppercase mb-8">{tr.label}</p>
          <h2 className="text-[clamp(2.5rem,8vw,7rem)] font-bold text-white leading-none tracking-tight mb-14">
            {tr.line1}<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white/60 to-white/20">
              {tr.line2}
            </span>
          </h2>

          {/* Action row */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            {/* Resume */}
            <a
              href={RESUME_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-white text-black text-sm font-semibold hover:bg-white/90 transition-colors duration-200"
            >
              <svg width="15" height="15" viewBox="0 0 15 15" fill="none">
                <path d="M3 1.5A1.5 1.5 0 0 1 4.5 0h6A1.5 1.5 0 0 1 12 1.5v12A1.5 1.5 0 0 1 10.5 15h-6A1.5 1.5 0 0 1 3 13.5v-12ZM4.5 1a.5.5 0 0 0-.5.5v12a.5.5 0 0 0 .5.5h6a.5.5 0 0 0 .5-.5v-12a.5.5 0 0 0-.5-.5h-6Z" fill="currentColor" />
                <path d="M5.5 4h4M5.5 6.5h4M5.5 9h2.5" stroke="currentColor" strokeLinecap="round" />
              </svg>
              Resume
            </a>

            {/* GitHub */}
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-white/[0.06] text-white/80 text-sm font-semibold border border-white/[0.08] hover:bg-white/10 hover:text-white transition-colors duration-200"
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12Z" />
              </svg>
              GitHub
            </a>

            {/* LinkedIn */}
            <a
              href={LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-white/[0.06] text-white/80 text-sm font-semibold border border-white/[0.08] hover:bg-white/10 hover:text-white transition-colors duration-200"
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
              </svg>
              LinkedIn
            </a>

            {/* Email copy */}
            <button
              onClick={copyEmail}
              className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-white/[0.06] text-sm font-semibold border border-white/[0.08] hover:bg-white/10 transition-colors duration-200 cursor-pointer"
              style={{ color: copied ? '#4ade80' : 'rgba(255,255,255,0.8)' }}
            >
              {copied ? (
                <svg width="15" height="15" viewBox="0 0 15 15" fill="none">
                  <path d="M12.5 3.5L6 10 2.5 6.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              ) : (
                <svg width="15" height="15" viewBox="0 0 15 15" fill="none">
                  <rect x="4.5" y="0.5" width="9" height="11" rx="1" stroke="currentColor" />
                  <path d="M1.5 3.5h1m-1 3h1m-1 3h1M3.5 12.5v1a1 1 0 0 0 1 1h7" stroke="currentColor" strokeLinecap="round" />
                </svg>
              )}
              {copied ? 'Copied!' : EMAIL}
            </button>
          </div>
        </motion.div>

        <div className="pt-8 border-t border-white/[0.05] text-center">
          <span className="text-white/20 text-sm">
            © {new Date().getFullYear()} Badu Jgenti. {tr.rights}
          </span>
        </div>
      </div>
    </footer>
  )
}
