import { ArrowRight } from 'lucide-react'
import { SiteShell } from '@/components/site-shell'

const champions = [
  { name: 'David', role: 'The Shepherd King', href: '/champions/david', status: 'Available' },
  { name: 'Esther', role: 'The Courageous Queen', href: '/champions/esther', status: 'Coming soon' },
  { name: 'Samson', role: 'The Strong Deliverer', href: '/champions/samson', status: 'Coming soon' },
  { name: 'Deborah', role: 'The Wise Judge', href: '/champions/deborah', status: 'Coming soon' },
]

export default function ChampionsPage() {
  return <SiteShell><section className="mx-auto max-w-7xl px-5 py-20 lg:px-8 lg:py-28"><div className="max-w-2xl"><p className="text-xs font-black uppercase tracking-[.25em] text-[#f5c45c]">The archive</p><h1 className="mt-4 font-display text-6xl font-black uppercase leading-[.9] sm:text-8xl">Meet the<br /><span className="text-[#f5c45c]">champions.</span></h1><p className="mt-7 text-lg leading-8 text-slate-300">Explore the people of Scripture whose faith, courage, and choices still speak to us today.</p></div><div className="mt-14 grid gap-5 sm:grid-cols-2">{champions.map((champion, index) => <a href={champion.href} key={champion.name} className="group rounded-3xl border border-white/10 bg-white/[.045] p-7 transition hover:-translate-y-1 hover:border-[#f5c45c]/50 hover:bg-white/[.08]"><div className="flex items-start justify-between"><span className="font-display text-5xl font-black text-[#f5c45c]/35">0{index + 1}</span><span className="rounded-full border border-white/10 px-3 py-1 text-[10px] font-black uppercase tracking-wider text-slate-400">{champion.status}</span></div><h2 className="mt-10 text-3xl font-black">{champion.name}</h2><p className="mt-2 text-[#f5c45c]">{champion.role}</p><span className="mt-8 inline-flex items-center gap-2 text-sm font-black text-slate-300 group-hover:text-white">View study <ArrowRight className="size-4 transition group-hover:translate-x-1" /></span></a>)}</div></section></SiteShell>
}
