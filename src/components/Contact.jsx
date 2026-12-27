import { useState } from 'react'
import { motion } from 'framer-motion'
import { Code2, Link2, Mail, Send } from 'lucide-react'

export const EMAIL = 'sagor.saha033@gmail.com'
const GMAIL = `https://mail.google.com/mail/?view=cm&fs=1&to=${EMAIL}`
export const socials = [
  ['GitHub', 'https://github.com/sagorsaha033', Code2],
  ['LinkedIn', 'https://www.linkedin.com/in/sagor-saha033', Link2],
  ['Email', GMAIL, Mail],
]
const fields = [['name', 'Your name', 'text'], ['email', 'Your email', 'email'], ['message', 'Your message', 'textarea']]
const empty = { name: '', email: '', message: '' }

export default function Contact() {
  const [form, setForm] = useState(empty)
  const [errors, setErrors] = useState({})

  const submit = e => {
    e.preventDefault()
    const found = {}
    if (!form.name.trim()) found.name = 'Please enter your name.'
    if (!/^\S+@\S+\.\S+$/.test(form.email)) found.email = 'Please enter a valid email.'
    if (form.message.trim().length < 10) found.message = 'Please write at least 10 characters.'
    setErrors(found)
    if (Object.keys(found).length) return
    const subject = encodeURIComponent(`Portfolio message from ${form.name}`)
    const body = encodeURIComponent(`${form.message}\n\nReply to: ${form.email}`)
    window.open(`${GMAIL}&su=${subject}&body=${body}`, '_blank')
  }

  return (
    <section id="contact" className="mx-auto max-w-6xl px-6 py-24">
      <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
        className="grid gap-10 rounded-3xl border border-white/10 bg-[#111B30]/50 p-6 backdrop-blur sm:p-10 lg:grid-cols-2">
        <div>
          <h2 className="text-4xl font-extrabold">Let's Build Something <span className="grad">Intelligent.</span></h2>
          <p className="mt-4 text-slate-400">Recruiters, developers and collaborators, I'd love to hear from you.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            {socials.map(([label, url, Icon]) => (
              <a key={label} href={url} target="_blank" rel="noreferrer" className="flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-sm transition hover:-translate-y-1 hover:border-[#00A8FF]"><Icon size={17} /> {label}</a>
            ))}
          </div>
        </div>
        <form onSubmit={submit} noValidate className="space-y-4">
          {fields.map(([key, label, type]) => {
            const Tag = type === 'textarea' ? 'textarea' : 'input'
            return (
              <label key={key} className="block text-sm">
                {label}
                <Tag type={type === 'textarea' ? undefined : type} rows={type === 'textarea' ? 5 : undefined} value={form[key]}
                  onChange={e => setForm({ ...form, [key]: e.target.value })} aria-invalid={!!errors[key]}
                  className="mt-1 w-full rounded-xl border border-white/10 bg-[#0B1120] p-3 outline-none focus:border-[#00A8FF] aria-invalid:border-red-400" />
                {errors[key] && <span className="text-red-400">{errors[key]}</span>}
              </label>
            )
          })}
          <button className="flex items-center gap-2 rounded-full bg-linear-to-r from-[#2563EB] to-[#8B5CF6] px-6 py-3 font-semibold transition hover:-translate-y-1">Send Message <Send size={17} /></button>
        </form>
      </motion.div>
    </section>
  )
}