import { useEffect, useRef, useState } from 'react'

type Project = {
  title: string
  description: string
}

// Replace these placeholders with real projects. They alternate left and right in order.
const PROJECTS: Project[] = [
  { title: 'Project One', description: 'A short description of this project goes here.' },
  { title: 'Project Two', description: 'A short description of this project goes here.' },
  { title: 'Project Three', description: 'A short description of this project goes here.' },
  { title: 'Project Four', description: 'A short description of this project goes here.' },
]

/** A dot on the line that pulses when it reaches the middle of the window. */
function TimelineDot({ position }: { position?: 'start' | 'end' }) {
  const dotRef = useRef<HTMLSpanElement>(null)
  const [centered, setCentered] = useState(false)

  useEffect(() => {
    const dot = dotRef.current
    if (!dot) return
    // Only the middle 20% of the window counts as centered.
    const observer = new IntersectionObserver(
      (entries) => setCentered(entries[entries.length - 1].isIntersecting),
      { rootMargin: '-40% 0px -40% 0px' },
    )
    observer.observe(dot)
    return () => observer.disconnect()
  }, [])

  return (
    <span
      ref={dotRef}
      className={['timeline-dot', position, centered && 'is-centered'].filter(Boolean).join(' ')}
      aria-hidden="true"
    />
  )
}

function TimelineItem({ title, description }: Project) {
  return (
    <li className="timeline-item">
      <TimelineDot />
      <article className="project-card">
        <div className="project-image">Image</div>
        <h3>{title}</h3>
        <p>{description}</p>
      </article>
    </li>
  )
}

export default function ProjectTimeline() {
  return (
    <div className="timeline">
      <TimelineDot position="start" />
      <ol>
        {PROJECTS.map((project) => (
          <TimelineItem key={project.title} {...project} />
        ))}
      </ol>
      <TimelineDot position="end" />
    </div>
  )
}
