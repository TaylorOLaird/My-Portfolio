import ConnectingDots from './ConnectingDots'
import Header from './Header'
import './App.css'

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
          <p>I'm an XR Graduate Researcher.</p>
          <a href="#about">View my work ↓</a>
        </div>
      </section>

      <Header />

      <section className="page-section" id="about">
        <h2>About</h2>
        <p>About me coming soon.</p>
      </section>

      <section className="page-section" id="projects">
        <h2>Projects</h2>
        <p>Projects coming soon.</p>
      </section>

      {/* Keep this section last. Floating photos will go in here. */}
      <section className="page-section" id="photography">
        <h2>Photography</h2>
        <p>Photos coming soon.</p>
      </section>
    </>
  )
}

export default App
