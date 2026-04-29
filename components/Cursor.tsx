'use client'

import { useEffect, useRef } from 'react'

export default function Cursor() {
  const dotRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (dotRef.current) dotRef.current.style.transform = 'translate(-200px,-200px) translate(-50%,-50%)'

    const onMove = (e: MouseEvent) => {
      if (dotRef.current)
        dotRef.current.style.transform = `translate(${e.clientX}px,${e.clientY}px) translate(-50%,-50%)`
    }

    window.addEventListener('mousemove', onMove, { passive: true })
    return () => window.removeEventListener('mousemove', onMove)
  }, [])

  return (
    <div
      ref={dotRef}
      className="fixed top-0 left-0 z-[9999] w-[9px] h-[9px] rounded-full bg-white mix-blend-difference pointer-events-none hidden md:block"
      style={{ willChange: 'transform' }}
    />
  )
}
