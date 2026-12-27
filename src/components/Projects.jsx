import { useState } from 'react'
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion'
import { ArrowUpRight, BarChart3, BrainCircuit, Building2, Car, Droplet, Eye, FileSearch, Landmark, ScanFace, Users } from 'lucide-react'
import { projects } from '../data/projects'
import ProjectModal from './ProjectModal'

// One icon per project, in the same order as projects.js
const icons = [BrainCircuit, BarChart3, FileSearch, Building2, Landmark, Users, Car, Eye, ScanFace, Droplet]

function Card({ project, Icon, onOpen }) {
  const still = useReducedMotion()
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const rotateX = useSpring(x)
  const rotateY = useSpring(y)

  const tilt = e => {
    if (still || e.pointerType !== 'mouse') return
    const r = e.currentTarget.getBoundingClientRect()
    x.set(((e.clientY - r.top) / r.height - .5) * -10)
    y.set(((e.clientX - r.left) / r.width - .5) * 10)
  }
  const reset = () => { x.set(0); y.set(0) }

  return (
    <motion.article onPointerMove={tilt} onPointerLeave={reset} style={{ rotateX, rotateY, transformPerspective: 900 }}
      className="flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#111B30]/70 transition-colors hover:border-[#00A8FF]/70 hover:shadow-[0_0_35px_#2563eb55]">
      <div className="grid h-36 place-items-center bg-linear-to-br from-[#2563EB]/40 to-[#8B5CF6]/30">
        <Icon size={56} className="text-[#00A8FF]" />
      </div>
      <div className="flex flex-1 flex-col p-5">
        <p className="text-xs text-[#8B5CF6]">{project.tag}</p>
        <h3 className="mt-1 text-lg font-semibold">{project.title}</h3>
        <p className="mt-2 text-sm text-slate-400">{project.short}</p>
        <ul className="mt-4 flex flex-wrap gap-2">
          {project.tech.map(t => <li key={t} className="rounded-full border border-white/10 px-2.5 py-1 text-xs text-slate-300">{t}</li>)}
        </ul>
        <button onClick={onOpen} className="mt-auto flex items-center gap-1 self-start pt-5 text-sm font-semibold text-[#00A8FF]">
          View Details <ArrowUpRight size={16} />
        </button>
      </div>
    </motion.article>
  )
}

export default function Projects() {
  const [selected, setSelected] = useState(null)
  return (
    <section id="projects" className="mx-auto max-w-6xl px-6 py-24">
      <h2 className="text-4xl font-extrabold">Featured Projects</h2>
      <p className="mt-3 text-slate-400">Real-world problems, practical solutions.</p>
      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((p, i) => <Card key={p.title} project={p} Icon={icons[i] ?? Eye} onOpen={() => setSelected(p)} />)}
      </div>
      {selected && <ProjectModal project={selected} onClose={() => setSelected(null)} />}
    </section>
  )
}