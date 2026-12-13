import { useEffect, useState } from 'react'

// Each id matches a section's id in App.tsx.
const LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'photography', label: 'Photography' },
]

export default function Header() {
  const [activeId, setActiveId] = useState('home')

  useEffect(() => {
    // The active section is whichever one crosses the middle of the window.
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActiveId(entry.target.id)
        }
      },
      { rootMargin: '-50% 0px -50% 0px' },
    )
    for (const { id } of LINKS) {
      const section = document.getElementById(id)
      if (section) observer.observe(section)
    }
    return () => observer.disconnect()
  }, [])

  return (
    <header className="site-header">
      <nav aria-label="Main">
        {LINKS.map(({ id, label }) => (
          <a key={id} href={`#${id}`} aria-current={id === activeId ? 'location' : undefined}>
            {label}
          </a>
        ))}
      </nav>
    </header>
  )
}
