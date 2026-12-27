import { useEffect, useState } from 'react'
import { Download, Menu, X } from 'lucide-react'
import { nav } from '../data/profile'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('home')
  useEffect(() => {
    const onScroll = () => {
      const seen = nav.map(n => n.toLowerCase()).filter(id => document.getElementById(id)?.getBoundingClientRect().top < innerHeight / 2)
      setActive(seen.at(-1) || 'home')
    }
    addEventListener('scroll', onScroll, { passive: true })
    return () => removeEventListener('scroll', onScroll)
  }, [])
  return (
    <header className="fixed inset-x-3 top-3 z-30 mx-auto max-w-6xl rounded-2xl border border-white/10 bg-[#0B1120]/70 px-5 py-3 backdrop-blur-xl">
      <div className="flex items-center justify-between">
        <a href="#home" className="grad text-2xl font-extrabold" aria-label="Sagor Saha, home">SS</a>
        <nav className={`${open ? 'flex' : 'hidden'} absolute inset-x-0 top-full mt-2 flex-col gap-1 rounded-2xl bg-[#0B1120] p-3 lg:static lg:mt-0 lg:flex lg:flex-row lg:bg-transparent lg:p-0`}>
          {nav.map(n => (
            <a key={n} href={`#${n.toLowerCase()}`} onClick={() => setOpen(false)} aria-current={active === n.toLowerCase() ? 'page' : undefined}
              className="rounded-full px-3 py-1.5 text-sm text-slate-400 hover:text-white aria-[current=page]:bg-[#2563EB]/30 aria-[current=page]:text-white">{n}</a>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <a href="/documents/Sagor_Saha_CV.pdf" download className="flex items-center gap-2 rounded-full border border-[#00A8FF]/60 px-4 py-1.5 text-sm hover:bg-[#00A8FF]/15">Download CV <Download size={15} /></a>
          <button className="lg:hidden" onClick={() => setOpen(!open)} aria-label="Toggle menu" aria-expanded={open}>{open ? <X /> : <Menu />}</button>
        </div>
      </div>
    </header>
  )
}
