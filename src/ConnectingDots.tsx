import { useEffect, useRef } from 'react'

// Tweak these to change the look.
const LINE_COLOR = '46, 111, 64'
const DOT_COLORS = [LINE_COLOR, LINE_COLOR, LINE_COLOR, LINE_COLOR, '0, 0, 0']
const MAX_SPEED = 15 // px per second, per axis
const MAX_DOT_RADIUS = 1.5

type Dot = {
  x: number
  y: number
  vx: number
  vy: number
  radius: number
  color: string
}

// linkDistance: how close two dots must be to connect.
// clusterRadius: how far from the mouse connections appear (0 = no lines).
function settingsFor(width: number) {
  if (width > 1600) return { count: 600, linkDistance: 70, clusterRadius: 300 }
  if (width > 1300) return { count: 575, linkDistance: 60, clusterRadius: 280 }
  if (width > 1100) return { count: 500, linkDistance: 55, clusterRadius: 250 }
  if (width > 800) return { count: 300, linkDistance: 0, clusterRadius: 0 }
  if (width > 600) return { count: 200, linkDistance: 0, clusterRadius: 0 }
  return { count: 100, linkDistance: 0, clusterRadius: 0 }
}

// The calmer version that sits behind the page sections: fewer dots and no lines.
function ambientSettingsFor(width: number) {
  const count = width > 1600 ? 100 : width > 1300 ? 75 : width > 1100 ? 50 : 30
  return { count, linkDistance: 0, clusterRadius: 0 }
}

function createDot(width: number, height: number): Dot {
  return {
    x: Math.random() * width,
    y: Math.random() * height,
    vx: (Math.random() * 2 - 1) * MAX_SPEED,
    vy: (Math.random() * 2 - 1) * MAX_SPEED,
    radius: Math.random() * MAX_DOT_RADIUS,
    color: DOT_COLORS[Math.floor(Math.random() * DOT_COLORS.length)],
  }
}

/**
 * Fills its nearest positioned parent with drifting dots that link up near the mouse.
 * With `ambient`, the dots just drift and ignore the mouse.
 */
export default function ConnectingDots({ ambient = false }: { ambient?: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let width = 0
    let height = 0
    const getSettings = ambient ? ambientSettingsFor : settingsFor
    let settings = getSettings(0)
    let dots: Dot[] = []
    let mouse = { x: 0, y: 0 }
    let frame = 0
    let lastTime = 0

    const draw = () => {
      ctx.clearRect(0, 0, width, height)

      // Dots fade out the further they are from the mouse.
      const fadeDistance = width / 1.7
      for (const dot of dots) {
        const alpha = 1 - Math.hypot(dot.x - mouse.x, dot.y - mouse.y) / fadeDistance
        if (alpha <= 0) continue
        ctx.fillStyle = `rgba(${dot.color}, ${alpha})`
        ctx.beginPath()
        ctx.arc(dot.x, dot.y, dot.radius, 0, Math.PI * 2)
        ctx.fill()
      }

      const { linkDistance, clusterRadius } = settings
      if (clusterRadius === 0) return

      // Only dots near the mouse can connect, plus the mouse itself.
      const cluster = [
        { ...mouse, fromMouse: 0 },
        ...dots
          .map(({ x, y }) => ({ x, y, fromMouse: Math.hypot(x - mouse.x, y - mouse.y) }))
          .filter((dot) => dot.fromMouse < clusterRadius),
      ]
      ctx.lineWidth = 0.6
      for (let i = 0; i < cluster.length; i++) {
        for (let j = i + 1; j < cluster.length; j++) {
          const a = cluster[i]
          const b = cluster[j]
          if (Math.hypot(a.x - b.x, a.y - b.y) > linkDistance) continue
          const alpha = Math.min(1, 1.3 - Math.max(a.fromMouse, b.fromMouse) / clusterRadius)
          ctx.strokeStyle = `rgba(${LINE_COLOR}, ${alpha})`
          ctx.beginPath()
          ctx.moveTo(a.x, a.y)
          ctx.lineTo(b.x, b.y)
          ctx.stroke()
        }
      }
    }

    const tick = (time: number) => {
      // Cap the step so dots don't jump after the tab has been in the background.
      const seconds = Math.min((time - lastTime) / 1000, 0.05)
      lastTime = time
      for (const dot of dots) {
        dot.x += dot.vx * seconds
        dot.y += dot.vy * seconds
        if (dot.x < 0) dot.vx = Math.abs(dot.vx)
        else if (dot.x > width) dot.vx = -Math.abs(dot.vx)
        if (dot.y < 0) dot.vy = Math.abs(dot.vy)
        else if (dot.y > height) dot.vy = -Math.abs(dot.vy)
      }
      draw()
      frame = requestAnimationFrame(tick)
    }

    const stop = () => {
      cancelAnimationFrame(frame)
      frame = 0
    }

    const resizeObserver = new ResizeObserver(() => {
      width = canvas.clientWidth
      height = canvas.clientHeight
      const scale = window.devicePixelRatio || 1
      canvas.width = Math.round(width * scale)
      canvas.height = Math.round(height * scale)
      ctx.setTransform(scale, 0, 0, scale, 0, 0)
      settings = getSettings(width)
      dots = Array.from({ length: settings.count }, () => createDot(width, height))
      mouse = { x: width / 2, y: height / 2 }
      draw()
    })

    // Pause while the hero is scrolled out of view.
    const visibilityObserver = new IntersectionObserver((entries) => {
      const visible = entries[entries.length - 1].isIntersecting
      if (!visible) stop()
      else if (!frame && !reducedMotion) {
        lastTime = performance.now()
        frame = requestAnimationFrame(tick)
      }
    })

    const onMouseMove = (event: MouseEvent) => {
      const rect = canvas.getBoundingClientRect()
      mouse = { x: event.clientX - rect.left, y: event.clientY - rect.top }
      if (reducedMotion) draw()
    }

    resizeObserver.observe(canvas)
    visibilityObserver.observe(canvas)
    if (!ambient) window.addEventListener('mousemove', onMouseMove)

    return () => {
      stop()
      resizeObserver.disconnect()
      visibilityObserver.disconnect()
      window.removeEventListener('mousemove', onMouseMove)
    }
  }, [ambient])

  return <canvas ref={canvasRef} className="connecting-dots" aria-hidden="true" />
}
