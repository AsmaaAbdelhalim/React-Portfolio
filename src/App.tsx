import { useEffect, useState, useRef } from 'react'

type Theme = 'light' | 'dark'

const SOCIALS = {
  github: 'https://github.com/your-username',
  linkedin: 'https://www.linkedin.com/in/your-username',
  x: 'https://x.com/-username',
  // This opens a new Gmail compose window addressed to you – replace with your real Gmail address.
  email: 'https://mail.google.com/mail/?view=cm&fs=1&to=yourgmail@gmail.com',
  resume: '/cv.pdf', // PDF CV file in public folder - add your CV.pdf file there
}

const PROJECTS = [
  {
    title: 'Modern Portfolio',
    description:
      'A blazing-fast single-page portfolio built with React, TypeScript and Vite, featuring smooth animations and dark / light themes.',
    tech: ['React', 'TypeScript', 'Vite', 'CSS'],
    liveUrl: '#',
    codeUrl: 'https://github.com/your-username/modern-portfolio',
  },
  {
    title: 'Laravel Courses Platform',
    description:
      'Real‑time dashboard for monitoring API performance, with charts, filters and responsive layout.',
    tech: ['laravel', 'MySql'],
    liveUrl: '#',
    codeUrl: 'https://github.com/your-username/api-dashboard',
  },
  {
    title: 'Laravel E‑commerce',
    description:
      'Pixel‑perfect storefront UI with product filtering, cart interactions and smooth micro‑animations.',
    tech: ['React', 'Tailwind', 'Stripe UI'],
    liveUrl: '#',
    codeUrl: 'https://github.com/your-username/ecommerce-ui',
  },
  {
    title: 'E‑commerce UI',
    description:
      'Pixel‑perfect storefront UI with product filtering, cart interactions and smooth micro‑animations.',
    tech: ['React', 'Tailwind', 'Stripe UI'],
    liveUrl: '#',
    codeUrl: 'https://github.com/your-username/ecommerce-ui',
  },
  {
    title: 'E‑commerce UI',
    description:
      'Pixel‑perfect storefront UI with product filtering, cart interactions and smooth micro‑animations.',
    tech: ['React', 'Tailwind', 'Stripe UI'],
    liveUrl: '#',
    codeUrl: 'https://github.com/your-username/ecommerce-ui',
  },
]

const SKILLS = [
  { category: 'Frontend', items: ['Angular', 'Vue.js', 'React', 'TypeScript', 'JavaScript (ES6)', 'Bootstrap', 'HTML5', 'CSS3 / SCSS'] },
  {
    category: 'Backend',
    items: ['Laravel', 'PHP', 'WordPress', 'Node.js', 'REST APIs', 'MySQL', 'MongoDB'],
  },
  { category: 'UI / UX', items: ['Responsive Design', 'Design Systems', 'Animations'] },
  { category: 'Tools', items: ['Vite', 'Git & GitHub', 'REST APIs', 'Figma', 'seo'] },
]

function useTheme() {
  const [theme, setTheme] = useState<Theme>('dark')

  useEffect(() => {
    const stored = window.localStorage.getItem('theme') as Theme | null
    if (stored === 'light' || stored === 'dark') {
      setTheme(stored)
      document.documentElement.dataset.theme = stored
      return
    }
    const prefersDark = window.matchMedia?.('(prefers-color-scheme: dark)').matches
    const initial: Theme = prefersDark ? 'dark' : 'light'
    setTheme(initial)
    document.documentElement.dataset.theme = initial
  }, [])

  const toggleTheme = () => {
    setTheme(prev => {
      const next: Theme = prev === 'dark' ? 'light' : 'dark'
      document.documentElement.dataset.theme = next
      window.localStorage.setItem('theme', next)
      return next
    })
  }

  return { theme, toggleTheme }
}

// Hook for scroll-triggered animations
function useScrollAnimation() {
  const ref = useRef<HTMLElement>(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    )

    const currentRef = ref.current
    if (currentRef) {
      observer.observe(currentRef)
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef)
      }
    }
  }, [])

  return { ref, isVisible }
}

function Navbar({ theme, onToggleTheme }: { theme: Theme; onToggleTheme: () => void }) {
  return (
    <header className="nav-wrapper">
      <div className="nav-inner">
        <a href="#hero" className="nav-logo">
          <span className="logo-dot" />
          <span className="logo-text">Asmaa Mohamed Abdelhalim</span>
        </a>
        <nav className="nav-links">
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </nav>
        <div className="nav-actions">
          <button className="theme-toggle" type="button" onClick={onToggleTheme} aria-label="Toggle theme">
            {theme === 'dark' ? (
              <>
                <span className="theme-icon">🌙</span>
                <span className="theme-label">Dark</span>
              </>
            ) : (
              <>
                <span className="theme-icon">☀️</span>
                <span className="theme-label">Light</span>
              </>
            )}
          </button>
          <a href={SOCIALS.github} target="_blank" rel="noreferrer" className="nav-pill">
            GitHub
          </a>
        </div>
      </div>
    </header>
  )
}

function Hero() {
  return (
    <section id="hero" className="section hero-section">
      <div className="hero-grid">
        <div className="hero-copy">
          <p className="eyebrow">Web Developer · React & TypeScript</p>
          <h1 className="hero-title">
            I build <span className="gradient-text">modern</span> &{' '}
            <span className="gradient-text">animated</span> web experiences.
          </h1>
          <p className="hero-subtitle">
            I craft high‑performance, responsive interfaces with clean architecture, smooth micro‑interactions and
            accessible UX.
          </p>
          <div className="hero-actions">
            <a href="#projects" className="btn primary">
              View Projects
            </a>
            <a href="#contact" className="btn ghost">
              Let&apos;s work together
            </a>
          </div>
          <div className="hero-meta">
            <span>Available for freelance & remote roles</span>
          </div>
        </div>
        <div className="hero-visual">
          <div className="hero-card">
            <div className="hero-orbit" />
            <div className="hero-avatar">
              <span className="avatar-initials">YN</span>
            </div>
            <div className="hero-tag hero-tag-top">Performance‑first</div>
            <div className="hero-tag hero-tag-bottom">Pixel‑perfect</div>
          </div>
        </div>
      </div>
    </section>
  )
}

function About() {
  const { ref, isVisible } = useScrollAnimation()
  return (
    <section id="about" ref={ref} className={`section ${isVisible ? 'animate-in' : ''}`}>
      <div className="section-header">
        <p className="section-eyebrow">About</p>
        <h2 className="section-title">A bit about me</h2>
        <p className="section-description">
          I&apos;m a front‑end web developer focused on building fast, accessible and beautiful web applications using
          modern React and TypeScript.
        </p>
      </div>
      <div className="about-grid">
        <div className="about-card">
          <h3>What I do</h3>
          <p>
            I turn designs and ideas into interactive products. I care about the details: delightful animations, clear
            content hierarchy and responsive layouts that feel great on any device.
          </p>
        </div>
        <div className="about-card">
          <h3>How I work</h3>
          <p>
            I love clean code, reusable components and strong communication. I document decisions, write maintainable
            TypeScript and stay close to design and product.
          </p>
        </div>
        <div className="about-card">
          <h3>Beyond code</h3>
          <p>
            Outside of work I explore new UI patterns, prototype ideas in Figma, and share what I learn with the
            developer community.
          </p>
        </div>
      </div>
      <div className="about-cta">
        <a href={SOCIALS.resume} target="_blank" rel="noreferrer" className="btn primary">
          📄 Download CV
        </a>
        <a href={SOCIALS.linkedin} target="_blank" rel="noreferrer" className="btn ghost">
          View LinkedIn
        </a>
      </div>
    </section>
  )
}

function Skills() {
  const { ref, isVisible } = useScrollAnimation()
  return (
    <section id="skills" ref={ref} className={`section ${isVisible ? 'animate-in' : ''}`}>
      <div className="section-header">
        <p className="section-eyebrow">Skills</p>
        <h2 className="section-title">Tech I work with</h2>
        <p className="section-description">
          A focused stack for building high‑quality frontends. Always learning, always refining.
        </p>
      </div>
      <div className="skills-grid">
        {SKILLS.map((group, index) => (
          <article key={group.category} className="skill-card" style={{ animationDelay: `${index * 0.1}s` }}>
            <h3>{group.category}</h3>
            <ul>
              {group.items.map(skill => (
                <li key={skill}>{skill}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  )
}

function Projects() {
  const { ref, isVisible } = useScrollAnimation()
  return (
    <section id="projects" ref={ref} className={`section ${isVisible ? 'animate-in' : ''}`}>
      <div className="section-header">
        <p className="section-eyebrow">Projects</p>
        <h2 className="section-title">Selected work</h2>
        <p className="section-description">
          A few projects that showcase my approach to UI, performance and developer experience.
        </p>
      </div>
      <div className="projects-grid">
        {PROJECTS.map((project, index) => (
          <article key={`${project.title}-${index}`} className="project-card" style={{ animationDelay: `${index * 0.15}s` }}>
            <div className="project-body">
              <h3>{project.title}</h3>
              <p>{project.description}</p>
            </div>
            <div className="project-footer">
              <div className="project-tags">
                {project.tech.map(tag => (
                  <span key={tag} className="tag">
                    {tag}
                  </span>
                ))}
              </div>
              <div className="project-links">
                {project.liveUrl !== '#' && (
                  <a href={project.liveUrl} target="_blank" rel="noreferrer">
                    Live
                  </a>
                )}
                <a href={project.codeUrl} target="_blank" rel="noreferrer">
                  Code
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

function Contact() {
  const { ref, isVisible } = useScrollAnimation()
  return (
    <section id="contact" ref={ref} className={`section ${isVisible ? 'animate-in' : ''}`}>
      <div className="section-header">
        <p className="section-eyebrow">Contact</p>
        <h2 className="section-title">Let&apos;s build something</h2>
        <p className="section-description">Best way to reach me is directly via Gmail or socials below.</p>
      </div>
      <div className="contact-grid">
        <div className="contact-card">
          <h3>Say hello</h3>
          <p>
            Click the Gmail button to open a new message to me in Gmail, or connect through any of my social profiles.
          </p>
          <a href={SOCIALS.email} className="btn primary">
            📧 Open Gmail
          </a>
          <div className="contact-socials">
            <a href={SOCIALS.github} target="_blank" rel="noreferrer">
              🐙 GitHub
            </a>
            <a href={SOCIALS.linkedin} target="_blank" rel="noreferrer">
              💼 LinkedIn
            </a>
            <a href={SOCIALS.x} target="_blank" rel="noreferrer">
              ✖ X (Twitter)
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="footer">
      <span>© {new Date().getFullYear()} . All rights reserved.</span>
      <span className="footer-right">Built with React & Vite.</span>
    </footer>
  )
}

export default function App() {
  const { theme, toggleTheme } = useTheme()

  return (
    <div className="app-shell">
      <Navbar theme={theme} onToggleTheme={toggleTheme} />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}


