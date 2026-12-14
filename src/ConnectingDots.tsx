import { useEffect, useRef } from 'react'

// Tweak these to change the look.
const LINE_COLOR = '46, 111, 64'
const DOT_COLORS = [LINE_COLOR, LINE_COLOR, LINE_COLOR, LINE_COLOR, '0, 0, 0']
const MAX_SPEED = 15 // px per second, per axis
const MAX_DOT_RADIUS = 1.5
const ORBIT_SECONDS = 24 // time for the lines to circle once when there's no mouse

type Dot = {
  x: number
  y: number
  vx: number
  vy: number
  radius: number
  color: string
}

// linkDistance: how close two dots must be to connect.
// clusterRadius: how far from the mouse (or the circling point) connections appear (0 = no lines).
function settingsFor(width: number) {
  if (width > 1600) return { count: 600, linkDistance: 70, clusterRadius: 300 }
  if (width > 1300) return { count: 575, linkDistance: 60, clusterRadius: 280 }
  if (width > 1100) return { count: 500, linkDistance: 55, clusterRadius: 250 }
  if (width > 800) return { count: 400, linkDistance: 55, clusterRadius: 220 }
  if (width > 600) return { count: 300, linkDistance: 55, clusterRadius: 200 }
  return { count: 150, linkDistance: 55, clusterRadius: 150 }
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
 * Without a mouse, such as on a phone, the linked area slowly circles the center instead.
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
    let mouse: { x: number; y: number } | null = null // null when there's no mouse on the page
    let focus = { x: 0, y: 0 } // the point the lines gather around
    let orbitAngle = 0
    let frame = 0
    let lastTime = 0

    const draw = () => {
      ctx.clearRect(0, 0, width, height)

      // Dots fade out the further they are from the focus.
      const fadeDistance = Math.max(width, height) / 1.7
      for (const dot of dots) {
        const alpha = 1 - Math.hypot(dot.x - focus.x, dot.y - focus.y) / fadeDistance
        if (alpha <= 0) continue
        ctx.fillStyle = `rgba(${dot.color}, ${alpha})`
        ctx.beginPath()
        ctx.arc(dot.x, dot.y, dot.radius, 0, Math.PI * 2)
        ctx.fill()
      }

      const { linkDistance, clusterRadius } = settings
      if (clusterRadius === 0) return

      // Only dots near the focus can connect, plus the focus itself.
      const cluster = [
        { ...focus, fromFocus: 0 },
        ...dots
          .map(({ x, y }) => ({ x, y, fromFocus: Math.hypot(x - focus.x, y - focus.y) }))
          .filter((dot) => dot.fromFocus < clusterRadius),
      ]
      ctx.lineWidth = 0.6
      for (let i = 0; i < cluster.length; i++) {
        for (let j = i + 1; j < cluster.length; j++) {
          const a = cluster[i]
          const b = cluster[j]
          if (Math.hypot(a.x - b.x, a.y - b.y) > linkDistance) continue
          const alpha = Math.min(1, 1.3 - Math.max(a.fromFocus, b.fromFocus) / clusterRadius)
          ctx.strokeStyle = `rgba(${LINE_COLOR}, ${alpha})`
          ctx.beginPath()
          ctx.moveTo(a.x, a.y)
          ctx.lineTo(b.x, b.y)
          ctx.stroke()
        }
      }
    }

    const moveFocus = (seconds: number) => {
      orbitAngle += (seconds / ORBIT_SECONDS) * Math.PI * 2
      const target = mouse ?? {
        x: width / 2 + Math.cos(orbitAngle) * width * 0.28,
        y: height / 2 + Math.sin(orbitAngle) * height * 0.22,
      }
      // Keep up closely with the mouse, but ease gently back into circling.
      const ease = 1 - Math.exp(-seconds * (mouse ? 20 : 2))
      focus.x += (target.x - focus.x) * ease
      focus.y += (target.y - focus.y) * ease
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
      if (!ambient) moveFocus(seconds)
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
      focus = { x: width / 2, y: height / 2 }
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

    const onPointerMove = (event: PointerEvent) => {
      // Touches don't count, so the lines keep circling on phones.
      if (event.pointerType !== 'mouse') return
      const rect = canvas.getBoundingClientRect()
      mouse = { x: event.clientX - rect.left, y: event.clientY - rect.top }
      if (reducedMotion) {
        focus = { ...mouse }
        draw()
      }
    }

    const onPointerLeave = () => {
      mouse = null
    }

    resizeObserver.observe(canvas)
    visibilityObserver.observe(canvas)
    const page = document.documentElement
    if (!ambient) {
      window.addEventListener('pointermove', onPointerMove)
      page.addEventListener('pointerleave', onPointerLeave)
    }

    return () => {
      stop()
      resizeObserver.disconnect()
      visibilityObserver.disconnect()
      window.removeEventListener('pointermove', onPointerMove)
      page.removeEventListener('pointerleave', onPointerLeave)
    }
  }, [ambient])

  return <canvas ref={canvasRef} className="connecting-dots" aria-hidden="true" />
}
