import { Fragment, useEffect, useRef, useState } from 'react'
import project01 from './assets/project01.png'
// import project02 from './assets/project02.png'
import treadmills from './assets/treadmills.png'
import seePicture from './assets/SEEPicture.png'
import spaceFlorida from './assets/SpaceFlorida.png'
import bim from './assets/BIM.png'
import dtExample from './assets/DTExample.png'

// Use the image file's real width and height so the page doesn't jump while it loads.
type CardImage = { src: string; width: number; height: number; alt: string }

type Project = {
  title: string
  description: string
  image?: CardImage
  link?: string // adds a "link" to the end of the description
}

// A job, position or project described with bullet points. The image is optional.
type Experience = {
  title: string
  role: string
  location: string
  dates: string
  points: string[]
  image?: CardImage
}

type Section = {
  title: string
  side: 'left' | 'right' // which way the heading's line extends
  startRight?: boolean // put the first project on the right instead of the left
  projects: (Project | Experience)[]
}

// Within each section, projects alternate left and right in order.
const SECTIONS: Section[] = [
  {
    title: 'Publications',
    side: 'left',
    projects: [
      // { title: '"Turn That On": Evaluation of Wearable Intelligent Agents for Smart Home Environments', description: 'Submitted. Taylor Laird, Delroy Jordan, Gerd Bruder, Carolina Cruz-Neira, and Dirk Reiners. Novel Spatial User Interfaces for Smart Home Environments Based on Large Language Models and Wearable Smart Glasses. 2027.', image: { src: project02, width: 1236, height: 507, alt: 'Smart home test room with a fan, lamps and a TV labeled as IoT devices, beside a participant in Ray-Ban smart glasses asking, "Can you turn that on?"' } },
      { title: 'You Have Arrived... Kind of: Investigating the Limits of Undetectable Destination Displacement During Teleportation', description: 'Published: ACM VRST 2025. Taylor Laird, Jasmine Joyce DeGuzman, Gerd Bruder, Carolina Cruz-Neira, and Dirk Reiners. 2025. You Have Arrived... Kind of: Investigating the Limits of Undetectable Destination Displacement During Teleportation. In 31st ACM Symposium on Virtual Reality Software and Technology (VRST ’25), November 12–14, 2025, Montreal, QC, Canada. ACM, New York, NY, USA, 11 pages.', link: 'https://doi.org/10.1145/3756884.3766040', image: { src: project01, width: 1075, height: 772, alt: 'Six VR screenshots of a city street showing the teleport origin and target, the displacement directions, and examples of forward, left and rotated displacement' } },
    ],
  },
  {
    title: 'Academic Experience',
    side: 'right',
    startRight: true,
    projects: [
      {
        title: 'Virtual and Augmented Reality Lab, University of Central Florida',
        role: 'XR Graduate Researcher',
        location: 'Orlando, USA',
        dates: 'Jan 2023 – Present',
        points: [
          'Designed and developed XR systems for locomotion, digital twins, embodied agents, and immersive visualization used in academic research, industry collaborations, and multiyear sponsored contracts.',
          'Led technical implementation of prototypes used in user studies, simulation workflows, and mixed-reality demonstrations for sponsors including NASA, SkyWater, and Space Florida.',
          'Authored and co-authored research papers and presented work at ACM VRST and I/ITSEC.',
          'Mentored undergraduate researchers and supported experimental design, system architecture, and technical implementation.',
        ],
      },
      {
        title: 'Department of Computer Science, University of Central Florida',
        role: 'Computer Science Teaching Assistant',
        location: 'Orlando, USA',
        dates: 'Aug 2021 – Dec 2021',
        points: [
          'Provided instructional support for undergraduate coursework in foundational artificial intelligence, object-oriented programming, and algorithmic reasoning, offering clarification of core concepts during office hours and structured tutoring sessions.',
          'Assisted in the development and evaluation of course assignments, supporting student learning through guided problem-solving, feedback, and reinforcement of computational thinking principles.',
          'Graded programming and AI-related coursework, ensuring consistency with pedagogical goals and course requirements.',
          'Collaborated with the course instructor, a PhD Principal Systems Engineer at Raytheon and UCF faculty member, to maintain a supportive and academically rigorous learning environment.',
        ],
      },
    ],
  },
  {
    title: 'Projects',
    side: 'right',
    startRight: true,
    projects: [
      {
        title: 'Treadmill Locomotion Research: VAR Lab',
        role: 'XR Researcher & Developer',
        location: 'Orlando, USA',
        dates: 'Jan 2023 – Jun 2023',
        image: { src: treadmills, width: 742, height: 781, alt: 'Omnidirectional VR treadmill with a waist harness, set up in a lab between tracking sensors on tripods' },
        points: [
          'Developed and maintained VR locomotion systems by configuring Virtuix Omni and The Cyberith Virtualizer treadmills and integrating them with a digital-twin environment of the University of Central Florida for research, experimentation, and external demonstrations.',
          'Contributed to collaborative research on advanced locomotion techniques using omnidirectional treadmills.',
          'Managed external communications and coordinated with hardware vendors to obtain components and support system integration.',
          'Presented and demonstrated research systems to potential sponsors and collaborators.',
        ],
      },
      {
        title: 'Simulator Sickness Mitigation Research: VAR Lab',
        role: 'XR Researcher & Developer',
        location: 'Orlando, USA',
        dates: 'Jun 2023 – Dec 2023',
        points: [
          'Assisted in the development of a VR user study evaluating whether small peripheral displays can reduce simulator and motion sickness during immersive locomotion experiences.',
          'Contributed to the pilot study design, including the refinement of experimental procedures, instrumentation, and participant experience.',
          'Performed data processing and analysis, with a focus on eye-tracking signals; implemented signal-processing methods to examine blink frequency as a potential early indicator of simulator or motion sickness.',
          'Collaborated with the external hardware developer under a funded research contract, supporting the integration of the prototype peripheral displays into the VR research study.',
        ],
      },
      {
        title: 'Microelectronic Manufacturing Digital Twin Research: VAR Lab, SkyWater Technology',
        role: 'Lead Graduate Researcher & Developer',
        location: 'Orlando, USA',
        dates: 'Dec 2023 – Jan 2026',
        image: { src: dtExample, width: 1736, height: 747, alt: 'Digital twin simulation of a manufacturing line, with conveyor belts carrying parts between processing stations' },
        points: [
          'Led R&D for a multiscale digital twin integrating discrete-event simulation and machine-level modeling to support production optimization.',
          'Built simulation and visualization pipelines analyzing workflows, machine utilization, and capacity planning.',
          'Implemented predictive algorithms (e.g., genetic algorithms) for scheduling and throughput improvement.',
          'Delivered interactive analysis tools used by SkyWater stakeholders for operational decision-making.',
        ],
      },
      {
        title: 'Architectural BIM Visualization System for the vDen: VAR Lab, UCF',
        role: 'XR Developer',
        location: 'Orlando, USA',
        dates: 'Aug 2025 – Dec 2025',
        image: { src: bim, width: 1291, height: 877, alt: "White architectural scale model of UCF's PIXEL building on Mini Blvd, displayed on a table beside a PIXEL brochure" },
        points: [
          'Developed an immersive architectural visualization system for reviewing Building Information Modeling (BIM) data and Revit architectural designs within our in house vDen, a multi-wall virtual reality environment.',
          'Implemented real-time fly-through and inspection capabilities to support design review, stakeholder walkthroughs, and evaluation of future UCF construction projects at full scale.',
          'Optimized BIM model ingestion and rendering pipelines to ensure accurate spatial representation, performance, and usability within the large immersive display system.',
          'Served as a primary developer and technical demonstrator, presenting the system to industry, military, and research audiences at I/ITSEC 2025.',
        ],
      },
      {
        title: 'Space Florida 360° 3D Immersive Visualization: VAR Lab, Space Florida',
        role: 'XR Developer',
        location: 'Orlando, USA',
        dates: 'Jun 2025 – Apr 2026',
        image: { src: spaceFlorida, width: 1700, height: 907, alt: 'Title screen of the Space Florida Launch and Landing Facilities Tour, presented by the VAR Lab' },
        points: [
          'Developing an immersive 360° virtual reality experience that enables stakeholders to explore key locations across Kennedy Space Center through integrated panoramic imagery, video content, and interactive spatial interfaces.',
          'Designed and implemented interaction techniques to support intuitive navigation, information retrieval, and situated learning within a large-scale real-world environment.',
          'Built VR-based experiential tools to assist Space Florida in communicating site capabilities, infrastructure, and development opportunities to prospective commercial space partners.',
        ],
      },
      {
        title: 'Simulation Exploration Experience (SEE): NASA, Florida Space Institute, UCF',
        role: 'Project Lead & Developer',
        location: 'Orlando, USA',
        dates: 'Aug 2021 – Apr 2022',
        image: { src: seePicture, width: 661, height: 566, alt: "Maps of the Moon's south and north poles, with the caption noting SEE's 2021 mission moving its simulation to the south pole under NASA's Artemis plan" },
        points: [
          "Led an eight-month UCF research and development effort supporting NASA's Simulation Exploration Experience, coordinating a multi-institution collaboration investigating astronaut survivability and autonomous operations near the South Pole-Aitken basin.",
          "Developed and ran autonomous rover simulations to evaluate lunar regolith 3D-printed structures—including communication towers and protective barriers—within a digital twin environment modeled after NASA's Artemis architecture.",
          'Designed and maintained server infrastructure for remote participation in SEE 2022, including configuration of OpenVPN services and deployment of multiple AWS instances for real-time distributed simulation.',
          "Contributed to in-house HLA federate research to expand UCF's lunar base simulation, working with NASA's Pitch RTI and Distributed Observer Network (DON 4.0) teams to enable interoperability across simulation components.",
          'Coordinated an international cohort of participants from Brazil, Bulgaria, and the United States, ensuring technical integration, reliability, and effective communication across all collaborating institutions.',
        ],
      },
    ],
  },
]

/** A dot on the line that pulses when it reaches the middle of the window. */
function TimelineDot({ end = false }: { end?: boolean }) {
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
      className={['timeline-dot', end && 'end', centered && 'is-centered'].filter(Boolean).join(' ')}
      aria-hidden="true"
    />
  )
}

function ProjectCard({ title, description, link, image }: Project) {
  return (
    <article className="project-card">
      {image ? (
        <img className="project-image" {...image} loading="lazy" />
      ) : (
        <div className="project-image placeholder">Image</div>
      )}
      <h4>{title}</h4>
      <p>
        {description}
        {link && (
          <>
            {' '}
            <a href={link} target="_blank" rel="noreferrer" aria-label={`Link to ${title}`}>
              link
            </a>
          </>
        )}
      </p>
    </article>
  )
}

function ExperienceCard({ title, role, location, dates, points, image }: Experience) {
  return (
    <article className="project-card">
      {image && <img className="project-image" {...image} loading="lazy" />}
      <h4>{title}</h4>
      <p className="experience-details">
        <em>{role}</em>
        <span>{dates}</span>
        <span>{location}</span>
      </p>
      <ul>
        {points.map((point) => (
          <li key={point}>{point}</li>
        ))}
      </ul>
    </article>
  )
}

export default function ProjectTimeline() {
  return (
    <div className="timeline">
      {SECTIONS.map(({ title, side, startRight, projects }) => (
        <Fragment key={title}>
          <div className={`timeline-heading ${side}`}>
            <h3>{title}</h3>
            <TimelineDot />
          </div>
          <ol className={startRight ? 'start-right' : undefined}>
            {projects.map((project) => (
              <li key={project.title} className="timeline-item">
                <TimelineDot />
                {'points' in project ? <ExperienceCard {...project} /> : <ProjectCard {...project} />}
              </li>
            ))}
          </ol>
        </Fragment>
      ))}
      <TimelineDot end />
    </div>
  )
}
