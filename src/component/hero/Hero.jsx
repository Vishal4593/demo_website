import './hero.css'
import { FaMoon, FaSun } from 'react-icons/fa'

const Hero = ({ theme, toggleTheme }) => {

  const me = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRONbqHqxdTG-RBpanWlvfApll80iHUlaeqp6_MZMlfHg&s=10"

  return (
    <section className="hero" id="home">
      <nav className="navbar">
        <a href="#home" className="brand">Dr Doom<span>.</span></a>

        <ul className="nav-items">
          <li><a href="#home">Home</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#projects">Projects</a></li>
          <li><a href="#services">Services</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>

        <button
          className="theme-toggle"
          type="button"
          onClick={toggleTheme}
          aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
          title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
        >
          {theme === 'light' ? <FaMoon /> : <FaSun />}
        </button>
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
