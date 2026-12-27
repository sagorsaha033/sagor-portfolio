import { useEffect, useState } from 'react'
import { AnimatePresence, MotionConfig, motion, useScroll } from 'framer-motion'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Projects from './components/Projects'
import Experience from './components/Experience'
import Skills from './components/Skills'
import Education from './components/Education'
import Contact from './components/Contact'
import Footer from './components/Footer'
import ParticleBackground from './components/ParticleBackground'

export default function App() {
  const [loading, setLoading] = useState(true)
  const { scrollYProgress } = useScroll()

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 1200)
    return () => clearTimeout(t)
  }, [])

  return (
    <MotionConfig reducedMotion="user">
      <AnimatePresence>
        {loading && (
          <motion.div exit={{ opacity: 0 }} className="fixed inset-0 z-50 grid place-items-center bg-[#050816]">
            <motion.span initial={{ scale: .6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="grad text-7xl font-extrabold">SS</motion.span>
          </motion.div>
        )}
      </AnimatePresence>
      <motion.div style={{ scaleX: scrollYProgress }} className="fixed inset-x-0 top-0 z-40 h-0.5 origin-left bg-[#00A8FF]" />
      <ParticleBackground />
      <Navbar />
      <main>
        {!loading && <Hero />}
        <About />
        <Projects />
        <Experience />
        <Skills />
        <Education />
        <Contact />
      </main>
      <Footer />
    </MotionConfig>
  )
}