import { useState } from 'react'
import './App.css'
import About from './component/about/About'
import Contact from './component/contact/Contact'
import Hero from './component/hero/Hero'
import Projects from './component/projects/Projects'
import Services from './component/services/Services'

function App() {
  const [theme, setTheme] = useState('light')

  const toggleTheme = () => {
    setTheme(currentTheme => currentTheme === 'light' ? 'dark' : 'light')
  }

  return (
    <div className={`App ${theme}`}>
      <Hero theme={theme} toggleTheme={toggleTheme} />
      <main>
        <About />
        <Projects />
        <Services />
        <Contact />
      </main>
    </div>
  )
}

export default App
