
import { useRef, useState } from 'react'
import { motion } from 'motion/react'
import {
  ArrowDown,
  ArrowUpRight,
  Sparkles,
  Code2,
  Layers3,
  Mail,
  MessageCircle,
} from 'lucide-react'

import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'

import portfolio from './data/portfolio'
import LenisProvider from './components/LenisProvider'
import RadialSidebar from './components/RadialSidebar'
import Certificates from './components/Certificates'

gsap.registerPlugin(ScrollTrigger, useGSAP)

const projects = [
  {
    number: '01',
    title: 'Web Development',
    category: 'WEB APPLICATION',
    description: 'Building functional digital experiences with modern technologies.',
    tech: ['React', 'Laravel', 'PHP'],
    color: 'project-lime',
  },
  {
    number: '02',
    title: 'Creative Experiments',
    category: 'CREATIVE DEVELOPMENT',
    description: 'Exploring creative ideas through code, interaction, and design.',
    tech: ['JavaScript', 'GSAP', 'CSS'],
    color: 'project-purple',
  },
  {
    number: '03',
    title: 'AI & Technology',
    category: 'ARTIFICIAL INTELLIGENCE',
    description: 'Combining technology and creativity to build useful solutions.',
    tech: ['Python', 'AI', 'Computer Vision'],
    color: 'project-orange',
  },
]

function App() {
  const main = useRef(null)
  const [photoLoaded, setPhotoLoaded] = useState(false)

  useGSAP(() => {
    gsap.from('.hero-animate', {
      y: 45,
      opacity: 0,
      duration: 1,
      stagger: 0.13,
      ease: 'power3.out',
    })

    gsap.utils.toArray('.reveal').forEach((element) => {
      gsap.from(element, {
        y: 55,
        opacity: 0,
        duration: 0.9,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: element,
          start: 'top 88%',
        },
      })
    })
  }, { scope: main })

  const nav = ['About', 'Skills', 'Projects', 'Certificates', 'Contact']

  return (
    <>
      <LenisProvider />
      <RadialSidebar />

      <main ref={main} className="portfolio-main">

        {/* NAVBAR */}
        <nav className="top-nav">
          <a href="#home" className="nav-logo">F<span>.</span></a>

          <div className="nav-links">
            {nav.map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`}>
                {item}
              </a>
            ))}
          </div>

          <a href="#contact" className="nav-availability">
            <span className="status-dot" />
            Available for work
          </a>
        </nav>

        {/* HERO */}
        <section id="home" className="hero-section">
          <div className="hero-grid-bg" />
          <div className="hero-glow" />

          <div className="hero-inner">
            <div className="hero-content">

              <div className="hero-badge hero-animate">
                <Sparkles size={15} />
                <span>WELCOME TO MY DIGITAL WORLD</span>
              </div>

              <p className="hero-intro hero-animate">
                HELLO, I'M
              </p>

              <h1 className="hero-title hero-animate">
                FACHRI<span className="hero-dot">.</span>
              </h1>

              <h2 className="hero-role hero-animate">
                CREATIVE <span>DEVELOPER</span>
              </h2>

              <p className="hero-description hero-animate">
                {portfolio.description}
              </p>

              <div className="hero-actions hero-animate">
                <a href="#projects" className="button-primary">
                  Explore my work <ArrowUpRight size={18} />
                </a>

                <a href="#contact" className="button-outline">
                  Let's talk
                </a>
              </div>

              <div className="hero-socials hero-animate">
                <span>FIND ME ON</span>

                <a href={portfolio.social.github} target="_blank" rel="noreferrer">
                  GITHUB ↗
                </a>

                <a href={portfolio.social.instagram} target="_blank" rel="noreferrer">
                  INSTAGRAM ↗
                </a>

                <a href={portfolio.social.linkedin} target="_blank" rel="noreferrer">
                  LINKEDIN ↗
                </a>

                <a href={portfolio.social.whatsapp} target="_blank" rel="noreferrer">
                  WHATSAPP ↗
                </a>
              </div>
            </div>

            {/* PROFILE PHOTO */}
            <div className="hero-visual hero-animate">
              <div className="photo-orbit orbit-one" />
              <div className="photo-orbit orbit-two" />

              <div className="profile-card">
                <div className="profile-card-top">
                  <span>PROFILE_001</span>
                  <span>● ONLINE</span>
                </div>

                {!photoLoaded && (
                  <div className="profile-placeholder">
                    <span>F.</span>
                    <p>YOUR PHOTO GOES HERE</p>
                    <small>public/images/profile.jpg</small>
                  </div>
                )}

                <img
                  src="/images/profile.jpeg"
                  alt="Foto profil Fachri"
                  className={`profile-image ${photoLoaded ? 'loaded' : ''}`}
                  onLoad={() => setPhotoLoaded(true)}
                  onError={() => setPhotoLoaded(false)}
                />

                <div className="profile-card-bottom">
                  <div>
                    <strong>{portfolio.name}</strong>
                    <span>{portfolio.role}</span>
                  </div>
                  <span className="profile-index">01 / 01</span>
                </div>
              </div>

              <div className="floating-label label-code">
                <Code2 size={17} />
                <span>CODE WITH PURPOSE</span>
              </div>

              <div className="floating-label label-creative">
                <Sparkles size={17} />
                <span>STAY CREATIVE</span>
              </div>
            </div>
          </div>

          <div className="hero-bottom">
            <span>BASED IN {portfolio.location.toUpperCase()}</span>
            <a href="#about">
              SCROLL TO EXPLORE <ArrowDown size={15} />
            </a>
            <span>© 2026 FACHRI</span>
          </div>
        </section>

        {/* ABOUT */}
        <section id="about" className="section-wrap reveal">
          <div className="section-heading">
            <span className="section-number">01 / ABOUT ME</span>
            <span className="section-side-text">GET TO KNOW ME</span>
          </div>

          <div className="about-layout">
            <h2 className="about-title">
              NOT JUST CODE.
              <br />
              <span>IT'S CREATION.</span>
            </h2>

            <div className="about-description">
              <p>
                I'm {portfolio.name}, a developer from {portfolio.location}.
                I enjoy transforming ideas into digital experiences through
                code, creativity, and continuous learning.
              </p>

              <p>
                I believe great digital products are not only functional.
                They should also feel intuitive, look memorable, and solve
                real problems.
              </p>

              <a href="#contact" className="text-link">
                MORE ABOUT ME <ArrowUpRight size={17} />
              </a>
            </div>
          </div>

          <div className="about-stats">
            <div><strong>01</strong><span>CURIOUS MIND</span></div>
            <div><strong>∞</strong><span>IDEAS TO EXPLORE</span></div>
            <div><strong>100%</strong><span>PASSION FOR CODE</span></div>
          </div>
        </section>

        {/* SKILLS */}
        <section id="skills" className="section-wrap reveal">
          <div className="section-heading">
            <span className="section-number">02 / MY EXPERTISE</span>
            <span className="section-side-text">TOOLS I WORK WITH</span>
          </div>

          <h2 className="section-title">
            MY CREATIVE <span>TOOLKIT.</span>
          </h2>

          <p className="section-description">
            Technologies and tools I use to bring ideas to life.
          </p>

          <div className="skills-grid">
            {portfolio.skills.map((skill, index) => (
              <motion.div
                key={skill}
                whileHover={{ y: -7, scale: 1.025 }}
                className="skill-card"
              >
                <span className="skill-number">
                  {String(index + 1).padStart(2, '0')}
                </span>

                <Code2 size={21} className="skill-icon" />
                <strong>{skill}</strong>
                <ArrowUpRight size={17} className="skill-arrow" />
              </motion.div>
            ))}
          </div>
        </section>

        {/* PROJECTS */}
        <section id="projects" className="section-wrap reveal">
          <div className="section-heading">
            <span className="section-number">03 / SELECTED WORKS</span>
            <span className="section-side-text">IDEAS INTO REALITY</span>
          </div>

          <h2 className="section-title">
            THINGS I'VE <span>BUILT.</span>
          </h2>

          <p className="section-description">
            A collection of projects, experiments, and creative explorations.
          </p>

          <div className="projects-list">
            {projects.map((project) => (
              <motion.article
                key={project.number}
                whileHover={{ x: 8 }}
                className={`project-card ${project.color}`}
              >
                <div className="project-number">{project.number}</div>

                <div className="project-info">
                  <span>{project.category}</span>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>

                  <div className="project-tags">
                    {project.tech.map((tech) => (
                      <span key={tech}>{tech}</span>
                    ))}
                  </div>
                </div>

                <div className="project-symbol">
                  <Layers3 size={48} strokeWidth={1.2} />
                </div>

                <ArrowUpRight className="project-arrow" size={25} />
              </motion.article>
            ))}
          </div>
        </section>

        {/* CERTIFICATES */}
        <Certificates />

        {/* CONTACT */}
        <section id="contact" className="contact-section reveal">
          <div className="contact-glow" />

          <span className="section-number">05 / LET'S CONNECT</span>

          <h2>
            HAVE AN IDEA?
            <br />
            <span>LET'S BUILD IT.</span>
          </h2>

          <p>
            Got a project, collaboration, or just want to say hello?
            My inbox is always open.
          </p>

          <div className="contact-actions">
            <a
              href="mailto:fayyychri01@gmail.com"
              className="button-primary contact-button"
            >
              <Mail size={18} />
              SEND ME AN EMAIL
              <ArrowUpRight size={18} />
            </a>

            <a
              href={portfolio.social.whatsapp}
              target="_blank"
              rel="noreferrer"
              className="button-primary contact-button whatsapp-button"
            >
              <MessageCircle size={18} />
              CHAT ON WHATSAPP
              <ArrowUpRight size={18} />
            </a>
          </div>

          <div className="contact-social-grid">
            <a href={portfolio.social.github} target="_blank" rel="noreferrer">
              <span>01 / GITHUB</span>
              <strong>Explore my code ↗</strong>
            </a>

            <a href={portfolio.social.instagram} target="_blank" rel="noreferrer">
              <span>02 / INSTAGRAM</span>
              <strong>Follow my journey ↗</strong>
            </a>

            <a href={portfolio.social.linkedin} target="_blank" rel="noreferrer">
              <span>03 / LINKEDIN</span>
              <strong>Let's connect ↗</strong>
            </a>
          </div>

          <div className="contact-footer">
            <span>MADE WITH CURIOSITY BY FACHRI</span>
            <span>KEEP CREATING. KEEP BUILDING.</span>
          </div>
        </section>

        {/* FOOTER */}
        <footer className="site-footer">
          <span>© 2026 {portfolio.name}</span>
          <span>DESIGNED & DEVELOPED WITH PASSION.</span>
          <a href="#home">BACK TO TOP ↑</a>
        </footer>

      </main>
    </>
  )
}

export default App
