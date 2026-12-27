import { motion } from 'framer-motion'
import { BarChart3, BrainCircuit, BriefcaseBusiness, Code2, Eye } from 'lucide-react'

const interests = [[BrainCircuit, 'Machine Learning & AI'], [BarChart3, 'Data Analytics & BI'], [Eye, 'Computer Vision'], [Code2, 'Software Development'], [BriefcaseBusiness, 'Business Analysis']]
const facts = [
  ['Education', 'BSc in CSE, American International University-Bangladesh, 2026 (CGPA 3.10/4.00)'],
  ['Now', 'Apprentice Lift Sales Tender at Walton Hi-Tech Industries PLC, analyzing real tender data and building tools around it'],
  ['Before', 'Software Intern at Ray Advertising, building responsive interfaces with Tailwind CSS, MVC and .NET'],
]
const reveal = { initial: { opacity: 0, y: 30 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, amount: .2 } }

export default function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl px-6 py-24">
      <motion.div {...reveal} className="grid gap-10 rounded-3xl border border-white/10 bg-[#111B30]/50 p-6 backdrop-blur sm:p-10 lg:grid-cols-[3fr_2fr]">
        <div>
          <p className="text-sm font-semibold text-[#00A8FF]">About me</p>
          <h2 className="mt-2 text-4xl font-extrabold">Beyond the Code.</h2>
          <p className="mt-5 leading-relaxed text-slate-400">I'm a Computer Science graduate interested in AI, data science, software development and business analytics. I enjoy turning real-world data into insights that help people make better decisions.</p>
          <dl className="mt-8 space-y-4">
            {facts.map(([term, text]) => (
              <div key={term} className="border-l-2 border-[#8B5CF6] pl-4">
                <dt className="font-semibold">{term}</dt>
                <dd className="text-sm text-slate-400">{text}</dd>
              </div>
            ))}
          </dl>
        </div>
        <ul className="space-y-3 self-center">
          {interests.map(([Icon, label], i) => (
            <motion.li key={label} {...reveal} transition={{ delay: i * .1 }} whileHover={{ x: 8 }} className="flex items-center gap-4 rounded-xl border border-white/10 bg-[#0B1120] p-4">
              <Icon className="text-[#00A8FF]" /> {label}
            </motion.li>
          ))}
        </ul>
      </motion.div>
    </section>
  )
}