import { useState, useEffect } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Projects from './components/Projects'
import Footer from './components/Footer'

function App() {
  const [intro, setIntro] = useState(true)
  const [exiting, setExiting] = useState(false)

  useEffect(() => {
    if (!intro) return
    document.body.style.overflow = 'hidden'
    document.documentElement.style.overflow = 'hidden'
    const handleInput = () => {
      setExiting(true)
      setTimeout(() => setIntro(false), 500)
    }
    window.addEventListener('keydown', handleInput)
    window.addEventListener('click', handleInput)
    return () => {
      document.body.style.overflow = ''
      document.documentElement.style.overflow = ''
      window.removeEventListener('keydown', handleInput)
      window.removeEventListener('click', handleInput)
    }
  }, [intro])

  return (
    <div className="app">
      <div className="page-loader" />
      {intro ? (
        <div className={`intro-screen${exiting ? ' intro-screen--exit' : ''}`}>
          <Hero />
        </div>
      ) : (
        <>
          <Navbar />
          <About />
          <Projects />
          <Footer />
        </>
      )}
    </div>
  )
}

export default App
