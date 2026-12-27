import { motion } from 'framer-motion'
import { Award, GraduationCap } from 'lucide-react'
import { education, certifications } from '../data/experience'

function Column({ title, items, Icon }) {
  return (
    <div>
      <h3 className="flex items-center gap-3 text-xl font-semibold"><Icon className="text-[#00A8FF]" /> {title}</h3>
      <ul className="mt-5 space-y-4">
        {items.map((item, i) => (
          <motion.li key={item.title} initial={{ opacity: 0, y: 25 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * .1 }}
            className="rounded-2xl border border-white/10 bg-[#111B30]/60 p-5 transition-colors hover:border-[#8B5CF6]/70">
            <p className="font-semibold">{item.title}</p>
            <p className="text-sm text-slate-400">{item.place}</p>
            <p className="mt-1 text-sm text-[#00A8FF]">{item.meta}</p>
          </motion.li>
        ))}
      </ul>
    </div>
  )
}

export default function Education() {
  return (
    <section id="education" className="mx-auto max-w-6xl px-6 py-24">
      <h2 className="text-4xl font-extrabold">Education & Certifications</h2>
      <div className="mt-10 grid gap-10 md:grid-cols-2">
        <Column title="Education" items={education} Icon={GraduationCap} />
        <Column title="Certifications" items={certifications} Icon={Award} />
      </div>
    </section>
  )
}