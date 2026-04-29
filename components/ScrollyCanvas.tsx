'use client'

import { useEffect, useRef, useCallback } from 'react'
import { useScroll, useMotionValueEvent } from 'framer-motion'
import Overlay from './Overlay'

const FRAME_COUNT = 90
const frameUrl = (n: number) =>
  `/sequence2/frame_${String(n).padStart(2, '0')}_delay-0.067s.png`

// Lerp factor: controls how fast the displayed frame catches up to the scroll target.
// Higher = snappier (good for trackpad), lower = smoother (good for mouse wheel).
// 0.10 gives ~100ms settle time — smooth for mouse, barely perceptible on trackpad.
const LERP = 0.10

export default function ScrollyCanvas() {
  const containerRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const imagesRef = useRef<HTMLImageElement[]>([])

  // target: the frame index scroll wants to be at (can be fractional)
  const targetRef = useRef(0)
  // displayed: the lerped float value that approaches target
  const displayedRef = useRef(0)
  // last rendered integer frame
  const lastFrameRef = useRef(-1)

  const loopRafRef = useRef<number>(0)

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  })

  // Object-fit: cover draw — uses physical canvas pixels throughout (no ctx.scale)
  const drawFrame = useCallback((index: number) => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    const img = imagesRef.current[index]
    if (!img?.complete || !img.naturalWidth) return

    const cw = canvas.width
    const ch = canvas.height
    const scale = Math.max(cw / img.naturalWidth, ch / img.naturalHeight)
    const dw = img.naturalWidth * scale
    const dh = img.naturalHeight * scale

    ctx.clearRect(0, 0, cw, ch)
    ctx.drawImage(img, (cw - dw) / 2, (ch - dh) / 2, dw, dh)
  }, [])

  const resizeCanvas = useCallback(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const dpr = window.devicePixelRatio || 1
    canvas.width = window.innerWidth * dpr
    canvas.height = window.innerHeight * dpr
    canvas.style.width = '100%'
    canvas.style.height = '100%'
    drawFrame(Math.round(displayedRef.current))
  }, [drawFrame])

  // Continuous RAF loop — lerps displayedRef toward targetRef each frame
  const startLoop = useCallback(() => {
    const loop = () => {
      const target = targetRef.current
      const current = displayedRef.current
      const diff = target - current

      if (Math.abs(diff) > 0.05) {
        displayedRef.current = current + diff * LERP
      } else {
        displayedRef.current = target
      }

      const frame = Math.max(0, Math.min(FRAME_COUNT - 1, Math.round(displayedRef.current)))
      if (frame !== lastFrameRef.current) {
        lastFrameRef.current = frame
        drawFrame(frame)
      }

      loopRafRef.current = requestAnimationFrame(loop)
    }
    loopRafRef.current = requestAnimationFrame(loop)
  }, [drawFrame])

  useEffect(() => {
    // Preload all frames — frame 0 draws immediately when ready
    imagesRef.current = Array.from({ length: FRAME_COUNT }, (_, i) => {
      const img = new Image()
      img.src = frameUrl(i)
      img.onload = () => { if (i === 0) drawFrame(0) }
      return img
    })

    resizeCanvas()
    startLoop()
    window.addEventListener('resize', resizeCanvas)
    return () => {
      window.removeEventListener('resize', resizeCanvas)
      cancelAnimationFrame(loopRafRef.current)
    }
  }, [drawFrame, resizeCanvas, startLoop])

  // Scroll value updates target only — lerp loop handles rendering
  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    targetRef.current = latest * (FRAME_COUNT - 1)
  })

  return (
    <section ref={containerRef} className="relative h-[500vh]">
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        <canvas
          ref={canvasRef}
          className="absolute inset-0 w-full h-full"
          style={{ background: '#121212' }}
        />
        <Overlay scrollYProgress={scrollYProgress} />
      </div>
    </section>
  )
}
