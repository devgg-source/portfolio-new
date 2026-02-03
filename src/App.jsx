import { useEffect, useState } from 'react'
import './App.css'

function App() {
  const [activeSection, setActiveSection] = useState('about')

  useEffect(() => {
    const handleMouseMove = (e) => {
      document.documentElement.style.setProperty('--mouse-x', `${e.clientX}px`)
      document.documentElement.style.setProperty('--mouse-y', `${e.clientY}px`)
    }
    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  useEffect(() => {
    const sections = document.querySelectorAll('section[id]')
    
    const observerOptions = {
      rootMargin: '-20% 0px -60% 0px',
      threshold: 0
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id)
        }
      })
    }, observerOptions)

    sections.forEach((section) => observer.observe(section))

    return () => {
      sections.forEach((section) => observer.unobserve(section))
    }
  }, [])

  const experiences = [
    {
      period: '2024 — Present',
      title: 'Member Technical Staff',
      company: 'Zoho (Arattai)',
      url: 'https://www.arattai.in/',
      description: 'Building features and driving performance optimizations for Arattai, a messaging platform. Contributing to the frontend architecture using Vue.js and Vuex, focusing on creating seamless user experiences and maintaining scalable, clean code.',
      tech: ['Vue.js', 'Vuex', 'JavaScript', 'SCSS'],
    },
    {
      period: '2021 — 2024',
      title: 'Web Developer',
      company: 'Zoho (IT Security)',
      url: 'https://www.zoho.com',
      description: 'Developed and maintained marketing web pages for security products. Optimized page loading times using Core Web Vitals and built internal applications using React. Worked on delivering pixel-perfect, responsive designs across multiple products.',
      tech: ['JavaScript', 'CSS', 'SCSS', 'jQuery', 'React'],
    },
  ]

  const projects = [
    {
      title: 'Portfolio Website V1',
      description: 'A modern, minimalist portfolio website inspired by Brittany Chiang\'s design. Features a two-column layout with a fixed sidebar, smooth scroll-based navigation highlighting, spotlight cursor effect, and fully responsive design. Built with performance and clean aesthetics in mind.',
      tech: ['React', 'Vite', 'CSS3', 'Intersection Observer'],
      image: '🌐',
      url: 'https://portfolio-new-omega-two.vercel.app/',
    },
    {
      title: 'Finance Dashboard V1',
      description: 'A personal finance tracking dashboard with interactive visualizations. Features expense categorization, income/expense/savings tracking, monthly trend charts, and a clean dark-themed UI. Helps users manage and visualize their financial data effectively.',
      tech: ['React', 'Tailwind CSS', 'Recharts', 'React Router'],
      image: '💰',
      url: 'https://finance-dashboard-alpha-lyart.vercel.app/',
    },
  ]

  return (
    <div className="app">
      <div className="spotlight" />
      <div className="container">
        {/* Left Side - Fixed */}
        <header className="header">
          <div className="header-content">
            <h1 className="name">
              <a href="/">Karthik G G</a>
            </h1>
            <h2 className="title">Frontend Engineer</h2>
            <p className="tagline">I craft clean, performant interfaces that users love to interact with.</p>
            
            <nav className="nav">
              <ul>
                <li><a href="#about" className={`nav-link ${activeSection === 'about' ? 'active' : ''}`}><span className="nav-indicator"></span><span className="nav-text">About</span></a></li>
                <li><a href="#experience" className={`nav-link ${activeSection === 'experience' ? 'active' : ''}`}><span className="nav-indicator"></span><span className="nav-text">Experience</span></a></li>
                <li><a href="#projects" className={`nav-link ${activeSection === 'projects' ? 'active' : ''}`}><span className="nav-indicator"></span><span className="nav-text">Projects</span></a></li>
              </ul>
            </nav>
          </div>

          <ul className="social-links">
            <li>
              <a href="https://github.com/devgg-source" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z"></path></svg>
              </a>
            </li>
            <li>
              <a href="https://www.linkedin.com/in/karthik-g-g-b81514138/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.5 2h-17A1.5 1.5 0 002 3.5v17A1.5 1.5 0 003.5 22h17a1.5 1.5 0 001.5-1.5v-17A1.5 1.5 0 0020.5 2zM8 19H5v-9h3zM6.5 8.25A1.75 1.75 0 118.3 6.5a1.78 1.78 0 01-1.8 1.75zM19 19h-3v-4.74c0-1.42-.6-1.93-1.38-1.93A1.74 1.74 0 0013 14.19a.66.66 0 000 .14V19h-3v-9h2.9v1.3a3.11 3.11 0 012.7-1.4c1.55 0 3.36.86 3.36 3.66z"></path></svg>
              </a>
            </li>
          </ul>
        </header>

        {/* Right Side - Scrollable */}
        <main className="main">
          <section id="about" className="section">
            <div className="section-header">
              <h2>About</h2>
            </div>
            <div className="about-content">
              <p>
                I'm a frontend engineer with a passion for performance optimization, focused on building pixel-perfect, intuitive user interfaces. I enjoy working at the intersection of design and engineering, where great user experience meets robust, clean, and scalable code.
              </p>
              <p>
                Currently, I'm a frontend engineer at <a href="https://www.zoho.com" target="_blank" rel="noopener noreferrer">Zoho</a>, where I work on the <a href="https://www.arattai.in/" target="_blank" rel="noopener noreferrer">Arattai</a> team building features and driving performance improvements. I focus on creating seamless experiences through optimized code, leveraging Core Web Vitals and modern frontend practices to deliver fast, responsive applications.
              </p>
              <p>
                Outside of work, you can usually find me playing football, exploring new cities on my bike, or diving into <span className="highlight">economics</span> — there's something fascinating about understanding how the world works.
              </p>
            </div>
          </section>

          <section id="experience" className="section">
            <div className="section-header">
              <h2>Experience</h2>
            </div>
            <div className="experience-list">
              {experiences.map((exp, i) => (
                <a href={exp.url} target="_blank" rel="noopener noreferrer" className="experience-card" key={i}>
                  <div className="experience-period">{exp.period}</div>
                  <div className="experience-content">
                    <h3 className="experience-title">
                      {exp.title} - <span className="company">{exp.company}</span>
                      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="arrow-icon" aria-hidden="true"><path fillRule="evenodd" d="M5.22 14.78a.75.75 0 001.06 0l7.22-7.22v5.69a.75.75 0 001.5 0v-7.5a.75.75 0 00-.75-.75h-7.5a.75.75 0 000 1.5h5.69l-7.22 7.22a.75.75 0 000 1.06z" clipRule="evenodd"></path></svg>
                    </h3>
                    <p className="experience-description">{exp.description}</p>
                    <ul className="tech-list">
                      {exp.tech.map((tech, j) => (
                        <li key={j}>{tech}</li>
                      ))}
                    </ul>
                  </div>
                </a>
              ))}
            </div>
            <a href="/resume.pdf" className="resume-link">
              View Full Résumé
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="arrow-icon" aria-hidden="true"><path fillRule="evenodd" d="M5.22 14.78a.75.75 0 001.06 0l7.22-7.22v5.69a.75.75 0 001.5 0v-7.5a.75.75 0 00-.75-.75h-7.5a.75.75 0 000 1.5h5.69l-7.22 7.22a.75.75 0 000 1.06z" clipRule="evenodd"></path></svg>
            </a>
          </section>

          <section id="projects" className="section">
            <div className="section-header">
              <h2>Projects</h2>
            </div>
            <div className="projects-list">
              {projects.map((project, i) => (
                <a href={project.url} target="_blank" rel="noopener noreferrer" className="project-card" key={i}>
                  <div className="project-image">{project.image}</div>
                  <div className="project-content">
                    <h3 className="project-title">
                      {project.title}
                      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="arrow-icon" aria-hidden="true"><path fillRule="evenodd" d="M5.22 14.78a.75.75 0 001.06 0l7.22-7.22v5.69a.75.75 0 001.5 0v-7.5a.75.75 0 00-.75-.75h-7.5a.75.75 0 000 1.5h5.69l-7.22 7.22a.75.75 0 000 1.06z" clipRule="evenodd"></path></svg>
                    </h3>
                    <p className="project-description">{project.description}</p>
                    <ul className="tech-list">
                      {project.tech.map((tech, j) => (
                        <li key={j}>{tech}</li>
                      ))}
                    </ul>
                  </div>
                </a>
              ))}
            </div>
            <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="archive-link">
              View Full Project Archive
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="arrow-icon" aria-hidden="true"><path fillRule="evenodd" d="M5.22 14.78a.75.75 0 001.06 0l7.22-7.22v5.69a.75.75 0 001.5 0v-7.5a.75.75 0 00-.75-.75h-7.5a.75.75 0 000 1.5h5.69l-7.22 7.22a.75.75 0 000 1.06z" clipRule="evenodd"></path></svg>
            </a>
          </section>

          <footer className="footer">
            <p>
              Loosely designed in <a href="https://figma.com" target="_blank" rel="noopener noreferrer">Figma</a> and coded in <a href="https://code.visualstudio.com" target="_blank" rel="noopener noreferrer">Visual Studio Code</a> by yours truly. Built with <a href="https://react.dev" target="_blank" rel="noopener noreferrer">React</a> and <a href="https://vitejs.dev" target="_blank" rel="noopener noreferrer">Vite</a>, deployed with <a href="https://vercel.com" target="_blank" rel="noopener noreferrer">Vercel</a>. All text is set in the <a href="https://rsms.me/inter" target="_blank" rel="noopener noreferrer">Inter</a> typeface.
            </p>
          </footer>
        </main>
      </div>
    </div>
  )
}

export default App
