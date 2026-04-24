"use client";

import { Menu, X, TrendingUp } from "lucide-react";
import { useState } from "react";

const links = [
  ["Why", "#why"], ["How", "#how"], ["PNL", "#pnl"], ["Podcasts", "#podcasts"], ["Subscribe", "#subscribe"], ["Contact", "#contact"]
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-emerald-900/10 bg-white/85 backdrop-blur-xl">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <a href="#hero" className="flex items-center gap-3 font-bold text-forest">
          <span className="grid h-11 w-11 place-items-center rounded-2xl bg-forest text-white shadow-glow"><TrendingUp size={22} /></span>
          <span className="leading-tight">SidNifty<br/><span className="text-xs font-semibold text-emeraldDeep">Swing Strategy</span></span>
        </a>
        <div className="hidden items-center gap-8 md:flex">
          {links.map(([label, href]) => <a key={href} href={href} className="text-sm font-semibold text-charcoal/75 transition hover:text-emeraldDeep">{label}</a>)}
          <a href="YOUR_TRADETRON_PRIVATE_LINK" className="rounded-full bg-forest px-5 py-2.5 text-sm font-bold text-white shadow-premium transition hover:scale-105">Subscribe</a>
        </div>
        <button aria-label="Toggle menu" className="md:hidden" onClick={() => setOpen(!open)}>{open ? <X/> : <Menu/>}</button>
      </nav>
      {open && (
        <div className="border-t border-emerald-900/10 bg-white px-5 py-5 shadow-premium md:hidden">
          <div className="grid gap-4">
            {links.map(([label, href]) => <a key={href} onClick={() => setOpen(false)} href={href} className="font-semibold text-charcoal">{label}</a>)}
            <a href="YOUR_TRADETRON_PRIVATE_LINK" className="rounded-full bg-forest px-5 py-3 text-center font-bold text-white">Subscribe via Tradetron</a>
          </div>
        </div>
      )}
    </header>
  );
}
