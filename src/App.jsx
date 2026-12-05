import { useState, useEffect } from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Education from './components/Education'
import Certificates from './components/Certificates'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Contact from './components/Contact'
import Background3D from './components/Background3D'
import Footer from './components/Footer'


function App() {
  const { scrollYProgress } = useScroll()
  // Smoother spring settings for scroll progress bar
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 60,
    damping: 40,
    restDelta: 0.001
  })

  return (
    <div className="relative min-h-screen overflow-x-clip">
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-neon-blue origin-left z-60 pointer-events-none"
        style={{ scaleX }}
      />
      <Background3D />
      <Navbar />
      <main className="relative z-10 flex flex-col gap-0 w-full">
        <Hero />
        <About />
        <Education />
        <Certificates />
        <Skills />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}

export default App
