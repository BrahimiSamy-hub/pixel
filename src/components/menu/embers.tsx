'use client'

import { useEffect, useRef } from 'react'

/** Sparks rising from the grill. Stops when off screen; nothing with reduced motion. */
export function Embers({ color, className }: { color: string; className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    const context = canvas?.getContext('2d')
    if (!canvas || !context || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let frame = 0
    let last = 0
    let width = 0
    let height = 0
    const resize = () => {
      const ratio = Math.min(devicePixelRatio, 2)
      width = canvas.clientWidth
      height = canvas.clientHeight
      canvas.width = width * ratio
      canvas.height = height * ratio
      context.scale(ratio, ratio)
    }
    const spark = (y = height + 10) => ({ x: Math.random() * width, y, r: 0.8 + Math.random() * 2.4, v: 26 + Math.random() * 70, sway: Math.random() * 6 })
    resize()
    const sparks = Array.from({ length: 38 }, () => spark(Math.random() * height))

    const draw = (time: number) => {
      const step = Math.min(0.05, (time - last) / 1000)
      last = time
      context.clearRect(0, 0, width, height)
      context.fillStyle = color
      sparks.forEach((s, i) => {
        s.y -= s.v * step
        s.x += Math.sin(time / 700 + s.sway) * 0.5
        if (s.y < -10) sparks[i] = spark()
        // Sparks die as they climb.
        context.globalAlpha = Math.max(0, Math.min(1, s.y / height)) * (0.55 + 0.45 * Math.sin(time / 90 + s.sway))
        context.beginPath()
        context.arc(s.x, s.y, s.r, 0, Math.PI * 2)
        context.fill()
      })
      frame = requestAnimationFrame(draw)
    }
    const visibility = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame)
      if (entry?.isIntersecting) frame = requestAnimationFrame(draw)
    })
    visibility.observe(canvas)
    addEventListener('resize', resize)
    return () => {
      cancelAnimationFrame(frame)
      visibility.disconnect()
      removeEventListener('resize', resize)
    }
  }, [color])

  return <canvas ref={ref} className={className} aria-hidden />
}
