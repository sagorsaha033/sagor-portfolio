import { useRef } from 'react'
import { motion, useScroll } from 'framer-motion'
import { experience } from '../data/experience'

export default function Experience() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'end 60%'] })
  return (
    <section id="experience" className="mx-auto max-w-4xl px-6 py-24">
      <h2 className="text-4xl font-extrabold">Work Experience</h2>
      <div ref={ref} className="relative mt-10 space-y-8 pl-8">
        <div className="absolute inset-y-0 left-1.5 w-0.5 bg-white/10" />
        <motion.div style={{ scaleY: scrollYProgress }} className="absolute inset-y-0 left-1.5 w-0.5 origin-top bg-linear-to-b from-[#00A8FF] to-[#8B5CF6]" />
        {experience.map(job => (
          <motion.article key={job.company} initial={{ opacity: 0, x: 40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: .3 }}
            className="relative rounded-2xl border border-white/10 bg-[#111B30]/60 p-6 backdrop-blur transition-colors hover:border-[#00A8FF]/60">
            <span className="absolute -left-8 top-7 size-3.5 rounded-full bg-[#00A8FF] shadow-[0_0_15px_#00A8FF]" />
            <p className="text-sm text-[#00A8FF]">{job.period}</p>
            <h3 className="mt-1 text-xl font-semibold">{job.role}</h3>
            <p className="text-slate-300">{job.company}</p>
            <ul className="mt-4 list-disc space-y-1.5 pl-5 text-sm text-slate-400">
              {job.points.map(p => <li key={p}>{p}</li>)}
            </ul>
          </motion.article>
        ))}
      </div>
    </section>
  )
}