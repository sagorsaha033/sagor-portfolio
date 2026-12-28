import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { roles, highlights } from '../data/profile'

const up = i => ({ initial: { opacity: 0, y: 24 }, animate: { opacity: 1, y: 0 }, transition: { delay: i * .12 } })
const words = ['Build', 'Innovate', 'Analyze', 'Grow']
const orbit = 'absolute inset-x-0 bottom-[20%] h-28 -rotate-8 rounded-[50%] border-4 border-[#5cc8ff] shadow-[0_0_30px_#00A8FF,inset_0_0_20px_#2563EB]'

export default function Hero() {
  const [i, setI] = useState(0)
  useEffect(() => { const t = setInterval(() => setI(v => (v + 1) % roles.length), 2500); return () => clearInterval(t) }, [])
  return (
    <section id="home" className="mx-auto grid min-h-screen max-w-6xl items-center gap-12 px-6 pb-12 pt-28 lg:grid-cols-2">
      <div>
        <motion.p {...up(0)} className="text-slate-400">Hello, I'm</motion.p>
        <motion.h1 {...up(1)} className="text-6xl font-extrabold tracking-tight sm:text-8xl">Sagor <span className="grad">Saha</span></motion.h1>
        <div className="mt-4 h-8 text-xl font-semibold text-[#00A8FF]">
          <AnimatePresence mode="wait"><motion.p key={i} {...up(0)} exit={{ opacity: 0, y: -16 }}>{roles[i]}</motion.p></AnimatePresence>
        </div>
        <motion.p {...up(3)} className="mt-4 max-w-md leading-relaxed text-slate-400">Turning data into intelligent solutions, with a passion for AI, machine learning and real-world problem solving.</motion.p>
        <motion.div {...up(4)} className="mt-8 flex flex-wrap gap-4">
          <a href="#projects" className="rounded-full bg-linear-to-r from-[#2563EB] to-[#8B5CF6] px-6 py-3 font-semibold transition hover:-translate-y-1">Explore My Work</a>
          <a href="#contact" className="rounded-full border border-white/20 px-6 py-3 transition hover:-translate-y-1 hover:border-[#00A8FF]">Let's Connect</a>
        </motion.div>
        <motion.ul {...up(5)} className="mt-10 space-y-2 border-l border-[#00A8FF]/50 pl-4 text-sm text-slate-300">
          {highlights.map(h => <li key={h}>{h}</li>)}
        </motion.ul>
      </div>

      <motion.div {...up(2)} className="relative mx-auto h-120 w-full max-w-lg sm:h-150">
        <div className="motion-safe:animate-pulse [animation-duration:4s] absolute left-1/2 top-4 aspect-square w-[92%] -translate-x-1/2 rounded-full border border-[#00A8FF]/50 bg-[radial-gradient(circle,#2563eb66,transparent_70%)] shadow-[0_0_80px_#2563eb55]" />
        <div className={`${orbit} [clip-path:inset(-40px_-40px_50%_-40px)]`} />
        <motion.img src="/images/sagor.png" alt="Sagor Saha" animate={{ y: [0, -12, 0] }} transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }} className="relative z-10 size-full object-contain object-bottom mask-b-from-80%" />
        <div className={`${orbit} z-20 [clip-path:inset(50%_-40px_-40px_-40px)]`} />
        <ul className="absolute -right-4 top-20 z-30 hidden space-y-1 rounded-lg border-l border-[#00A8FF]/60 bg-[#0B1120]/60 px-5 py-4 text-sm backdrop-blur sm:block xl:-right-16">
          {words.map(w => <li key={w}>{w}</li>)}
          <li aria-hidden="true" className="h-0.5 w-8 bg-[#8B5CF6]" />
        </ul>
      </motion.div>
    </section>
  )
}