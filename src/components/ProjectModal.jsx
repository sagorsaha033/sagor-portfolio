import { useEffect, useRef } from 'react'
import { X } from 'lucide-react'

export default function ProjectModal({ project, onClose }) {
  const ref = useRef(null)
  useEffect(() => { if (!ref.current.open) ref.current.showModal() }, [])
  const links = [['GitHub', project.github], ['Live Demo', project.demo]]
  return (
    <dialog ref={ref} onClose={onClose} onClick={e => e.target === ref.current && onClose()}
      className="m-auto w-[min(92vw,36rem)] rounded-3xl border border-[#00A8FF]/40 bg-[#0B1120] text-[#F8FAFC] backdrop:bg-black/70 backdrop:backdrop-blur-sm">
      <div className="p-7">
        <div className="flex items-start justify-between gap-4">
          <h3 className="text-2xl font-semibold">{project.title}</h3>
          <button onClick={onClose} aria-label="Close"><X /></button>
        </div>
        <p className="mt-2 text-sm text-[#00A8FF]">{project.tech.join(' · ')}</p>
        <ul className="mt-5 list-disc space-y-2 pl-5 text-slate-300">
          {project.details.map(d => <li key={d}>{d}</li>)}
        </ul>
        <div className="mt-7 flex flex-wrap gap-3">
          {links.map(([label, url]) => url
            ? <a key={label} href={url} target="_blank" rel="noreferrer" className="rounded-full border border-[#00A8FF] px-4 py-2 text-sm">{label}</a>
            : <span key={label} className="rounded-full border border-white/10 px-4 py-2 text-sm text-slate-500">{label}: coming soon</span>)}
        </div>
      </div>
    </dialog>
  )
}