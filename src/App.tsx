import portrait from './assets/TaylorLaird-web.jpg'
import ConnectingDots from './ConnectingDots'
import Header from './Header'
import PhotoGallery from './PhotoGallery'
import ProjectTimeline from './ProjectTimeline'
import './App.css'

// Replace each href with the address of your own profile.
const SOCIAL_LINKS = [
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/taylor-laird-5abab11b9/',
    path: 'M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z',
  },
  {
    label: 'Google Scholar',
    href: 'https://scholar.google.com/citations?user=kv0mIZsAAAAJ&hl=en',
    path: 'M5.242 13.769L0 9.5 12 0l12 9.5-5.242 4.269C17.548 11.249 14.978 9.5 12 9.5c-2.977 0-5.548 1.748-6.758 4.269zM12 10a7 7 0 1 0 0 14 7 7 0 0 0 0-14z',
  },
  {
    label: 'GitHub',
    href: 'https://github.com/TaylorOLaird',
    path: 'M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12',
  },
]

function App() {
  return (
    <>
      {/* Stays still behind the sections while they scroll over it. */}
      <div className="page-background">
        <ConnectingDots ambient />
      </div>

      <section className="intro" id="home">
        <ConnectingDots />
        <div className="intro-content">
          <h1>
            Hello, I'm <span>Taylor Laird</span>.
          </h1>
          <p>An XR Researcher.</p>
          <a href="#about">View my work ↓</a>
        </div>
      </section>

      <Header />

      <section className="page-section" id="about">
        <h2>About Me</h2>
        <div className="about-content">
          <div className="portrait-column">
            <img
              className="portrait"
              src={portrait}
              width="800"
              height="1200"
              alt="Taylor Laird smiling in front of a bookshelf"
            />
            <ul className="social-links">
              {SOCIAL_LINKS.map(({ label, href, path }) => (
                <li key={label}>
                  <a href={href} target="_blank" rel="noreferrer" aria-label={label} title={label}>
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d={path} />
                    </svg>
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="bio">
            {/* Replace this placeholder with your bio. Use one <p> per paragraph. */}
            {/* <p>I'm an XR Graduate Researcher.</p> */}
            <p>I'm a graduate researcher specializing in XR interaction, embodied AI, and mixed-reality systems. Experienced in designing and deploying locomotion techniques, digital twins, and intelligent interfaces used in user studies, industry collaborations, and large-scale demonstrations.</p>
          </div>
        </div>
      </section>

      <section className="page-section" id="work">
        <h2>Work</h2>
        <ProjectTimeline />
      </section>

      {/* Keep this section last so its header link goes to the bottom of the page. */}
      <section className="page-section" id="photography">
        <h2>Photography</h2>
        <p className="section-subtext">
          In what little free time I do have, I enjoy getting out and exploring with a camera.
        </p>
        <PhotoGallery />
      </section>
    </>
  )
}

export default App
