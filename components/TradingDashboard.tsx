"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, ShieldCheck, Target } from "lucide-react";

export default function TradingDashboard() {
  return (
    <motion.div animate={{ y: [0, -10, 0] }} transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }} className="relative mx-auto max-w-xl rounded-[2rem] border border-emerald-900/10 bg-white/70 p-4 shadow-premium backdrop-blur-xl">
      <div className="rounded-[1.5rem] bg-forest p-5 text-white candle-pattern">
        <div className="mb-6 flex items-center justify-between">
          <div><p className="text-xs text-mint">Strategy Health</p><h3 className="text-2xl font-bold">Nifty Futures</h3></div>
          <span className="rounded-full bg-mint px-3 py-1 text-xs font-bold text-forest">Swing Only</span>
        </div>
        <div className="grid grid-cols-3 gap-3">
          {["Risk", "Entry", "Exit"].map((x, i) => <div key={x} className="rounded-2xl bg-white/12 p-3 backdrop-blur"><p className="text-xs text-mint/80">{x}</p><p className="mt-1 font-bold">{i === 0 ? "Defined" : i === 1 ? "Rule-based" : "Planned"}</p></div>)}
        </div>
        <svg viewBox="0 0 520 180" className="mt-8 h-44 w-full rounded-3xl bg-white/8 p-3">
          <path d="M10 135 C70 120 92 82 132 96 C182 116 192 45 244 62 C310 82 320 20 374 42 C420 60 450 30 510 22" fill="none" stroke="#BDF7D5" strokeWidth="7" strokeLinecap="round"/>
          <path d="M10 135 C70 120 92 82 132 96 C182 116 192 45 244 62 C310 82 320 20 374 42 C420 60 450 30 510 22" fill="none" stroke="white" strokeOpacity=".65" strokeWidth="2" strokeLinecap="round"/>
        </svg>
      </div>
      <div className="-mt-8 grid gap-3 px-3 sm:grid-cols-3">
        <div className="rounded-3xl bg-white p-4 shadow-premium"><ShieldCheck className="text-emeraldDeep"/><p className="mt-2 text-xs text-charcoal/60">Risk Control</p><p className="font-bold">Priority</p></div>
        <div className="rounded-3xl bg-white p-4 shadow-premium"><Target className="text-emeraldDeep"/><p className="mt-2 text-xs text-charcoal/60">Execution</p><p className="font-bold">Disciplined</p></div>
        <div className="rounded-3xl bg-white p-4 shadow-premium"><ArrowUpRight className="text-emeraldDeep"/><p className="mt-2 text-xs text-charcoal/60">Adaptation</p><p className="font-bold">Market-led</p></div>
      </div>
    </motion.div>
  );
}
