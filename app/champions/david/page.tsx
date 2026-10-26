'use client'

import { useState } from 'react'
import {
  ArrowRight,
  BookOpen,
  Check,
  Menu,
  Shield,
  Sparkles,
  Star,
  Swords,
  X,
} from 'lucide-react'

const DAVID_IMAGE = 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/David%20-%20standard%20-%20illustrationImage%283%29-syYhV0JE4sr8LKwAZ4Nh7doZmn51BY.png'
const MAIN_LOGO = 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Champions%20of%20the%20Covenant%20logo%20-%20AI%20Image%20board%282%29-ll1Y058daS9xZsrFbv1xs0sRvj4uoJ.png'
const FOOTER_LOGO = 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Testament%20Studio%20Logo%20-%20AI%20Image%20board-QEd7l4kY2PkPJA9KHU5jJUr7BeXtPZ.png'

const chapters = [
  { number: '01', title: 'The Courage in the Fields', reference: '1 Samuel 16:11–13', body: 'While his brothers stood tall, David was keeping sheep. God saw his faithful heart and chose him to be king.' },
  { number: '02', title: 'Facing the Giant Goliath', reference: '1 Samuel 17:45–47', body: 'Goliath trusted his size and armor. David trusted the living God—and stepped forward with five smooth stones.' },
  { number: '03', title: "Trusting God's Power", reference: 'Psalm 27:1', body: 'David did not need to be the strongest in the room. He remembered that the Lord was his light and salvation.' },
]

export default function Page() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [checked, setChecked] = useState<number[]>([])
  const toggle = (index: number) => setChecked((current) => current.includes(index) ? current.filter((item) => item !== index) : [...current, index])

  return (
    <main className="min-h-screen overflow-hidden bg-[#080f1d] text-white">
      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#080f1d]/90 backdrop-blur-xl">
        <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-5 lg:px-8">
          <a href="/" className="flex items-center gap-3" aria-label="Champions of the Covenant home">
            <img src={MAIN_LOGO} alt="Champions of the Covenant crest" className="size-12 object-contain" />
            <span className="hidden text-[11px] font-black uppercase leading-tight tracking-[0.2em] text-[#f5c45c] sm:block">Champions<br /><span className="text-white/80">of the Covenant</span></span>
          </a>
          <nav className="hidden items-center gap-7 text-sm font-bold text-slate-300 lg:flex" aria-label="Main navigation">
            <a className="text-[#f5c45c]" href="/">Home</a><a className="transition hover:text-[#f5c45c]" href="/champions">All Champions</a><a className="transition hover:text-[#f5c45c]" href="/guide">Parent &amp; Leader Guide</a><a className="transition hover:text-[#f5c45c]" href="/about">About</a><a className="transition hover:text-[#f5c45c]" href="/shop">Shop <span className="rounded-full border border-[#f5c45c]/40 px-2 py-0.5 text-[9px]">Coming Soon</span></a><a className="transition hover:text-[#f5c45c]" href="/quiz">Quiz <span className="rounded-full border border-[#f5c45c]/40 px-2 py-0.5 text-[9px]">Coming Soon</span></a>
          </nav>
          <button className="rounded-lg border border-white/15 p-2 text-slate-200 lg:hidden" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? 'Close menu' : 'Open menu'}>{menuOpen ? <X /> : <Menu />}</button>
        </div>
        {menuOpen && <nav className="flex flex-col gap-4 border-t border-white/10 px-5 py-5 text-sm font-bold text-slate-200 lg:hidden"><a href="#top" onClick={() => setMenuOpen(false)}>Home</a><a href="#story" onClick={() => setMenuOpen(false)}>All Champions</a><a href="#challenge" onClick={() => setMenuOpen(false)}>Parent &amp; Leader Guide</a><a href="#footer" onClick={() => setMenuOpen(false)}>About</a></nav>}
      </header>

      <section id="top" className="relative isolate border-b border-white/10 bg-[radial-gradient(circle_at_85%_8%,rgba(27,86,170,.35),transparent_35%),linear-gradient(180deg,#101f38_0%,#080f1d_78%)]">
        <div className="pointer-events-none absolute inset-0 opacity-20" style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,.06) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.06) 1px, transparent 1px)', backgroundSize: '48px 48px' }} />
        <div className="relative mx-auto grid max-w-7xl gap-12 px-5 pb-20 pt-14 lg:grid-cols-[1.05fr_.95fr] lg:items-center lg:px-8 lg:pb-28 lg:pt-20">
          <div className="max-w-2xl">
            <div className="mb-7 flex items-center gap-3 text-[11px] font-black uppercase tracking-[.25em] text-[#f5c45c]"><span className="h-px w-10 bg-[#f5c45c]" /> Character Study · 01</div>
            <h1 className="font-display text-7xl font-black uppercase leading-[.82] tracking-[-.06em] text-white sm:text-9xl">David</h1>
            <p className="mt-6 max-w-xl text-xl font-bold leading-snug text-[#f5c45c] sm:text-2xl">The shepherd who defeated a giant.</p>
            <div className="mt-8 flex flex-wrap gap-2"><span className="rounded-full border border-[#f5c45c]/30 bg-[#f5c45c]/10 px-4 py-2 text-xs font-bold text-[#ffd879]">Kings &amp; Warriors</span><span className="rounded-full border border-blue-300/20 bg-blue-400/10 px-4 py-2 text-xs font-bold text-blue-200">Key Scripture · 1 Samuel 17</span></div>
            <p className="mt-9 max-w-xl text-base leading-8 text-slate-300 sm:text-lg">David looked small compared to Goliath, but he knew something bigger: courage does not come from being fearless. It comes from knowing who stands with you.</p>
            <a href="#story" className="mt-9 inline-flex items-center gap-3 rounded-full bg-[#f5c45c] px-6 py-3 text-sm font-black text-[#17233a] shadow-[0_0_35px_rgba(245,196,92,.22)] transition hover:bg-white">Explore David&apos;s story <ArrowRight className="size-4" /></a>
          </div>
          <div className="relative mx-auto w-full max-w-[430px] lg:justify-self-end">
            <div className="absolute -inset-8 rounded-full bg-blue-500/20 blur-3xl" /><div className="absolute -right-6 top-20 size-20 rounded-full border border-[#f5c45c]/40 bg-[#152c50]/80 p-5 text-[#f5c45c] shadow-xl"><Shield className="size-full" /></div>
            <div className="relative overflow-hidden rounded-[2rem] border border-[#d89a32] bg-[#172f52] p-2 shadow-[0_25px_80px_rgba(0,0,0,.5)]"><div className="overflow-hidden rounded-[1.6rem] border border-[#f5c45c]/50 bg-[#5b8ec1]"><img src={DAVID_IMAGE} alt="David holding a sling above the defeated giant" className="h-[520px] w-full object-cover object-center sm:h-[650px]" /></div><div className="absolute inset-x-4 bottom-4 grid grid-cols-3 rounded-2xl border border-white/15 bg-[#081424]/90 p-3 backdrop-blur-md"><Stat label="Attribute" value="Faith" /><Stat label="Weapon" value="Sling & staff" /><Stat label="Key verse" value="1 Sam 17:47" /></div></div>
          </div>
        </div>
      </section>

      <section id="story" className="mx-auto max-w-7xl px-5 py-20 lg:px-8 lg:py-28"><div className="mb-12 max-w-2xl"><p className="text-xs font-black uppercase tracking-[.25em] text-[#f5c45c]">The story · step by step</p><h2 className="mt-4 font-display text-4xl font-black uppercase tracking-tight sm:text-6xl">A brave heart<br /><span className="text-[#f5c45c]">in three chapters.</span></h2></div><div className="grid gap-5 lg:grid-cols-3">{chapters.map((chapter) => <article key={chapter.number} className="group rounded-3xl border border-white/10 bg-white/[.045] p-6 transition hover:-translate-y-1 hover:border-[#f5c45c]/50 hover:bg-white/[.07]"><div className="flex items-center justify-between"><span className="font-display text-5xl font-black text-[#f5c45c]/35">{chapter.number}</span><BookOpen className="size-5 text-[#f5c45c]" /></div><h3 className="mt-8 text-xl font-black text-white">{chapter.title}</h3><p className="mt-2 text-xs font-bold uppercase tracking-wider text-blue-300">{chapter.reference}</p><p className="mt-5 leading-7 text-slate-300">{chapter.body}</p><div className="mt-7 rounded-2xl border border-blue-300/15 bg-[#12315c]/60 p-4 text-sm italic leading-6 text-blue-100">“The battle is the Lord&apos;s.”<span className="mt-2 block text-xs font-bold not-italic text-blue-300">— 1 Samuel 17:47</span></div></article>)}</div></section>

      <section className="mx-auto grid max-w-7xl gap-8 px-5 pb-20 lg:grid-cols-[.9fr_1.1fr] lg:px-8"><div className="rounded-3xl border border-[#f5c45c]/30 bg-[linear-gradient(135deg,#153b71,#0d203e)] p-7 sm:p-10"><div className="flex items-center gap-3 text-[#f5c45c]"><Sparkles className="size-5" /><p className="text-xs font-black uppercase tracking-[.22em]">The shadow of Christ</p></div><h2 className="mt-5 text-3xl font-black">How David points us to Jesus</h2><p className="mt-5 leading-8 text-blue-50">David was anointed shepherd king who fought a giant his people could not defeat. In an even greater way, Jesus is our Good Shepherd and King—he defeated sin and death for us.</p><div className="mt-7 flex flex-wrap gap-2 text-xs font-black text-[#17233a]"><span className="rounded-full bg-[#f5c45c] px-3 py-2">John 10:11</span><span className="rounded-full bg-[#f5c45c] px-3 py-2">Revelation 19:16</span><span className="rounded-full bg-[#f5c45c] px-3 py-2">Romans 8:37</span></div></div><div id="challenge" className="rounded-3xl border border-white/10 bg-[#101a2b] p-7 sm:p-10"><div className="flex items-center justify-between"><div><p className="text-xs font-black uppercase tracking-[.22em] text-[#f5c45c]">Daily champion challenge</p><h2 className="mt-3 text-3xl font-black">Standing courageous!</h2></div><Swords className="hidden size-10 text-[#f5c45c]/60 sm:block" /></div><div className="mt-7 flex flex-col gap-3">{['Pray for courage when you feel scared.', 'Memorize Psalm 56:3: “When I am afraid, I put my trust in you.”', 'Stand up for a friend who needs your help.'].map((item, index) => <button key={item} onClick={() => toggle(index)} className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[.04] p-4 text-left transition hover:border-[#f5c45c]/50"><span className={`flex size-6 shrink-0 items-center justify-center rounded-full border ${checked.includes(index) ? 'border-[#f5c45c] bg-[#f5c45c] text-[#17233a]' : 'border-slate-500 text-transparent'}`}><Check className="size-4" /></span><span className={`text-sm leading-6 ${checked.includes(index) ? 'text-slate-500 line-through' : 'text-slate-200'}`}>{item}</span></button>)}</div><div className="mt-6 flex gap-2"><span className="rounded-lg bg-[#f5c45c]/10 px-3 py-2 text-xs font-black text-[#ffd879]">Psalm 56:3</span><span className="rounded-lg bg-[#f5c45c]/10 px-3 py-2 text-xs font-black text-[#ffd879]">Joshua 1:9</span></div></div></section>

      <footer id="footer" className="border-t border-white/10 bg-[#050a13]"><div className="mx-auto flex max-w-7xl flex-col gap-8 px-5 py-12 sm:flex-row sm:items-center sm:justify-between lg:px-8"><div><div className="flex items-center gap-3"><img src={MAIN_LOGO} alt="Champions of the Covenant crest" className="size-10 object-contain" /><span className="font-display text-lg font-black uppercase tracking-wider">Champions of the Covenant</span></div><p className="mt-4 text-sm text-slate-500">Helping the next generation know their story.</p><nav className="mt-5 flex flex-wrap gap-5 text-xs font-bold text-slate-400" aria-label="Footer navigation"><a href="/privacy" className="hover:text-[#f5c45c]">Privacy Policy</a><a href="/terms" className="hover:text-[#f5c45c]">Terms &amp; Conditions</a><a href="/contact" className="hover:text-[#f5c45c]">Contact</a></nav><p className="mt-4 text-xs text-slate-600">© 2025 Testament Studio. All rights reserved.</p></div><div className="flex items-center gap-4"><span className="text-right text-[10px] font-black uppercase tracking-[.18em] text-slate-500">A Testament<br />Studio creation</span><img src={FOOTER_LOGO} alt="Testament Studio logo" className="size-20 object-contain brightness-0 invert opacity-80" /></div></div></footer>
    </main>
  )
}

function Stat({ label, value }: { label: string; value: string }) { return <div className="border-r border-white/15 px-2 text-center last:border-0"><p className="text-[8px] font-black uppercase tracking-wider text-[#f5c45c]">{label}</p><p className="mt-1 text-[10px] font-bold text-white sm:text-xs">{value}</p></div> }

