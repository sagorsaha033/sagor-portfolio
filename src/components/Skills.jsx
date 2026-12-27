import { motion } from 'framer-motion'
import { BrainCircuit, Code2, Database, Globe, Wrench } from 'lucide-react'
import { skills } from '../data/skills'

const icons = [Code2, BrainCircuit, Globe, Database, Wrench]

export default function Skills() {
  return (
    <section id="skills" className="mx-auto max-w-6xl px-6 py-24">
      <h2 className="text-4xl font-extrabold">Technical Skills</h2>
      <p className="mt-3 text-slate-400">A blend of technical expertise and analytical mindset.</p>
      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {skills.map((group, i) => {
          const Icon = icons[i]
          return (
            <motion.article key={group.title} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} whileHover={{ y: -6 }}
              className="rounded-2xl border border-white/10 bg-[#111B30]/60 p-6 backdrop-blur transition-colors hover:border-[#00A8FF]/70 hover:shadow-[0_0_30px_#2563eb44]">
              <Icon className="text-[#00A8FF]" size={30} />
              <h3 className="mt-4 text-lg font-semibold">{group.title}</h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {group.items.map(item => <li key={item} className="rounded-full border border-white/10 bg-[#0B1120] px-3 py-1 text-sm text-slate-300">{item}</li>)}
              </ul>
            </motion.article>
          )
        })}
      </div>
    </section>
  )
}