import './hero.css'
import { FaMoon, FaSun, FaBars, FaTimes } from 'react-icons/fa';
import { useState, useEffect } from 'react'

const Hero = ({ theme, toggleTheme }) => {

  const me = "https://images-wixmp-ed30a86b8c4ca887773594c2.wixmp.com/f/033a2d48-6ee9-48d6-8244-b750df1b581b/dlwcmzw-a2c9658e-2426-4ebb-be90-12f99e171edc.png?token=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJ1cm46YXBwOjdlMGQxODg5ODIyNjQzNzNhNWYwZDQxNWVhMGQyNmUwIiwiaXNzIjoidXJuOmFwcDo3ZTBkMTg4OTgyMjY0MzczYTVmMGQ0MTVlYTBkMjZlMCIsIm9iaiI6W1t7InBhdGgiOiIvZi8wMzNhMmQ0OC02ZWU5LTQ4ZDYtODI0NC1iNzUwZGYxYjU4MWIvZGx3Y216dy1hMmM5NjU4ZS0yNDI2LTRlYmItYmU5MC0xMmY5OWUxNzFlZGMucG5nIn1dXSwiYXVkIjpbInVybjpzZXJ2aWNlOmZpbGUuZG93bmxvYWQiXX0.gq_oI5Syu6XKB6biisBlvflzKWPEFXoCNbtndwfR1fc"

  const [activeSection, setActiveSection] = useState('home')
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const sections = document.querySelectorAll('section[id]')

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id)
          }
        })
      },
      {
        rootMargin: '-30% 0px -60% 0px'
      }
    )

    sections.forEach((section) => observer.observe(section))

    return () => observer.disconnect()
  }, [])

  return (
    <section className="hero" id="home">
      <nav className="navbar">
        <a href="#home" className="brand" onClick={() => setMenuOpen(false)}>
          Dr Doom<span>.</span>
        </a>

        <ul className={`nav-items ${menuOpen ? 'show' : ''}`}>
          {['home', 'about', 'projects', 'services', 'contact'].map((item) => (
            <li key={item}>
              <a
                href={`#${item}`}
                className={activeSection === item ? 'active' : ''}
                onClick={() => setMenuOpen(false)}
              >
                {item.charAt(0).toUpperCase() + item.slice(1)}
              </a>
            </li>
          ))}
        </ul>

        <div className="nav-actions">
          <button
            className="theme-toggle"
            type="button"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
          >
            {theme === 'light' ? <FaMoon /> : <FaSun />}
          </button>

          <button
            className="menu-toggle"
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          >
            {menuOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </nav>

      <div className="hero-container">
        <div className="hero-left">
          <div className="hero-left-wrapper">
            <p className="hero-greeting">Hello, I'm</p>
            <h1>Victor Von <span className="surname">Doom</span></h1>
            <h2>Graphic Designer &amp; Creator</h2>
            <p className="hero-description">
              Creative and professional designs that turn ideas into memorable visuals.
            </p>

            <div className="buttons">
              <a className="primary-button" href="#about">About Me <span>→</span></a>
              <a className="secondary-button" href="#projects">View Projects</a>
            </div>
          </div>
        </div>

        <div className="hero-right">
          <div className="hero-bg"></div>
          <img src={me} alt="Graphic designer portrait" />
        </div>
      </div>
    </section>
  )
}

export default Hero
