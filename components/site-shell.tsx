'use client'

import { BookOpen, Menu, X } from 'lucide-react'
import { useState } from 'react'

export const MAIN_LOGO = 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Champions%20of%20the%20Covenant%20logo%20-%20AI%20Image%20board%282%29-ll1Y058daS9xZsrFbv1xs0sRvj4uoJ.png'
export const FOOTER_LOGO = 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Testament%20Studio%20Logo%20-%20AI%20Image%20board-QEd7l4kY2PkPJA9KHU5jJUr7BeXtPZ.png'

const links = [
  { href: '/', label: 'Home' },
  { href: '/champions', label: 'All Champions' },
  { href: '/guide', label: 'Parent & Leader Guide' },
  { href: '/about', label: 'About' },
  { href: '/shop', label: 'Shop', soon: true },
  { href: '/quiz', label: 'Quiz', soon: true },
]

export function SiteShell({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false)
  return <main className="min-h-screen bg-[#080f1d] text-white">
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#080f1d]/90 backdrop-blur-xl">
      <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-5 lg:px-8">
        <a href="/" className="flex items-center gap-3" aria-label="Champions of the Covenant home"><img src={MAIN_LOGO} alt="Champions of the Covenant crest" className="size-12 object-contain" /><span className="hidden text-[11px] font-black uppercase leading-tight tracking-[0.2em] text-[#f5c45c] sm:block">Champions<br /><span className="text-white/80">of the Covenant</span></span></a>
        <nav className="hidden items-center gap-6 text-sm font-bold text-slate-300 lg:flex" aria-label="Main navigation">{links.map((link) => <a key={link.href} href={link.href} className="flex items-center gap-2 transition hover:text-[#f5c45c]">{link.label}{link.soon && <span className="rounded-full border border-[#f5c45c]/40 bg-[#f5c45c]/10 px-2 py-0.5 text-[9px] uppercase tracking-wider text-[#ffd879]">Coming Soon</span>}</a>)}</nav>
        <button className="rounded-lg border border-white/15 p-2 text-slate-200 lg:hidden" onClick={() => setOpen(!open)} aria-label={open ? 'Close menu' : 'Open menu'}>{open ? <X /> : <Menu />}</button>
      </div>
      {open && <nav className="flex flex-col gap-4 border-t border-white/10 px-5 py-5 text-sm font-bold text-slate-200 lg:hidden">{links.map((link) => <a key={link.href} href={link.href} onClick={() => setOpen(false)} className="flex items-center gap-2">{link.label}{link.soon && <span className="rounded-full border border-[#f5c45c]/40 bg-[#f5c45c]/10 px-2 py-0.5 text-[9px] uppercase tracking-wider text-[#ffd879]">Coming Soon</span>}</a>)}</nav>}
    </header>
    {children}
    <footer className="border-t border-white/10 bg-[#050a13]"><div className="mx-auto flex max-w-7xl flex-col gap-8 px-5 py-12 lg:px-8 sm:flex-row sm:items-center sm:justify-between"><div><div className="flex items-center gap-3"><img src={MAIN_LOGO} alt="Champions of the Covenant crest" className="size-10 object-contain" /><span className="font-display text-lg font-black uppercase tracking-wider">Champions of the Covenant</span></div><p className="mt-4 text-sm text-slate-500">Helping the next generation know their story.</p><nav className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-xs font-bold text-slate-400" aria-label="Footer navigation"><a href="/privacy" className="hover:text-[#f5c45c]">Privacy Policy</a><a href="/terms" className="hover:text-[#f5c45c]">Terms &amp; Conditions</a><a href="/contact" className="hover:text-[#f5c45c]">Contact</a></nav><p className="mt-4 text-xs text-slate-600">© 2025 Testament Studio. All rights reserved.</p></div><div className="flex items-center gap-4"><span className="text-right text-[10px] font-black uppercase tracking-[.18em] text-slate-500">A Testament<br />Studio creation</span><img src={FOOTER_LOGO} alt="Testament Studio logo" className="size-20 object-contain brightness-0 invert opacity-80" /></div></div></footer>
  </main>
}

export function PlaceholderPage({ eyebrow, title, description }: { eyebrow: string; title: string; description: string }) { return <SiteShell><section className="relative isolate flex min-h-[calc(100vh-260px)] items-center overflow-hidden bg-[radial-gradient(circle_at_80%_10%,rgba(27,86,170,.35),transparent_40%),linear-gradient(180deg,#101f38,#080f1d)]"><div className="mx-auto w-full max-w-7xl px-5 py-24 lg:px-8"><div className="max-w-2xl"><div className="flex items-center gap-3 text-xs font-black uppercase tracking-[.25em] text-[#f5c45c]"><span className="h-px w-10 bg-[#f5c45c]" />{eyebrow}</div><h1 className="mt-6 font-display text-6xl font-black uppercase leading-[.9] tracking-tight sm:text-8xl">{title}</h1><p className="mt-7 max-w-xl text-lg leading-8 text-slate-300">{description}</p><div className="mt-9 inline-flex items-center gap-3 rounded-full border border-[#f5c45c]/40 bg-[#f5c45c]/10 px-5 py-3 text-sm font-black text-[#ffd879]"><BookOpen className="size-4" /> More to come</div></div></div></section></SiteShell> }
