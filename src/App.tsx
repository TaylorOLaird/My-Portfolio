import portrait from './assets/TaylorLaird-web.jpg'
import ConnectingDots from './ConnectingDots'
import Header from './Header'
import PhotoGallery from './PhotoGallery'
import ProjectTimeline from './ProjectTimeline'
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
        <div className="about-content">
          <img
            className="portrait"
            src={portrait}
            width="800"
            height="1200"
            alt="Taylor Laird smiling in front of a bookshelf"
          />
          <div className="bio">
            {/* Replace this placeholder with your bio. Use one <p> per paragraph. */}
            {/* <p>I'm an XR Graduate Researcher.</p> */}
            <p>PhD researcher specializing in XR interaction, embodied AI, and mixed-reality systems. Experienced in designing and deploying locomotion techniques, digital twins, and intelligent interfaces used in user studies, industry collaborations, and large-scale demonstrations.</p>
          </div>
        </div>
      </section>

      <section className="page-section" id="projects">
        <h2>Projects</h2>
        <ProjectTimeline />
      </section>

      {/* Keep this section last so its header link goes to the bottom of the page. */}
      <section className="page-section" id="photography">
        <h2>Photography</h2>
        <PhotoGallery />
      </section>
    </>
  )
}

export default App
