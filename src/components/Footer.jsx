import { ArrowUp } from 'lucide-react'
import { socials } from './Contact'

export default function Footer() {
  return (
    <footer className="border-t border-white/10 px-6 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 sm:flex-row">
        <div>
          <p className="font-semibold">Sagor Saha</p>
          <p className="text-sm text-slate-400">Data Scientist · ML Engineer · Developer</p>
        </div>
        <div className="flex gap-5">
          {socials.map(([label, url, Icon]) => <a key={label} href={url} target="_blank" rel="noreferrer" aria-label={label} className="hover:text-[#00A8FF]"><Icon /></a>)}
        </div>
        <a href="#home" className="flex items-center gap-2 rounded-full border border-[#00A8FF]/60 px-4 py-2 text-sm">Back to top <ArrowUp size={15} /></a>
      </div>
      <p className="mt-8 text-center text-xs text-slate-500">© {new Date().getFullYear()} Sagor Saha. All rights reserved.</p>
    </footer>
  )
}