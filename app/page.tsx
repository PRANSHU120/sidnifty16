import { ArrowRight, CheckCircle2, ExternalLink, Mail, MessageCircle, Play, ShieldCheck, Sparkles, TrendingUp } from "lucide-react";
import Navbar from "@/components/Navbar";
import SectionHeader from "@/components/SectionHeader";
import TradingDashboard from "@/components/TradingDashboard";
import { MotionDiv, MotionH1, MotionSection, fadeUp, stagger } from "@/components/Motion";

const podcastVideos = [
  { title: "Market Discipline Podcast", url: "https://youtu.be/8h3IRXYgXu4?si=ubEQ4uZkJPWje4dt", id: "8h3IRXYgXu4" },
  { title: "Trading Psychology Podcast", url: "https://youtu.be/R5_iKdkcdPU?si=9PyvZJ3KTyhRHyjd", id: "R5_iKdkcdPU" }
];

const pillars = [
  { title: "Clear Entry", text: "Pre-defined system logic helps reduce emotional decisions and keeps execution clean." },
  { title: "Planned Exits", text: "Trade exits are managed through disciplined rules instead of hope-based holding." },
  { title: "Risk Management", text: "Risk remains central so subscribers understand that protection matters more than excitement." },
  { title: "Market Adaptation", text: "The system continuously adapts to changing market conditions with a professional process." }
];

export default function Home() {
  return (
    <main className="overflow-hidden bg-white">
      <Navbar />

      <section id="hero" className="relative min-h-screen bg-radialMint px-4 pb-20 pt-32 sm:px-6 lg:px-8">
        <div className="absolute inset-0 chart-grid opacity-70" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1.03fr_.97fr]">
          <MotionDiv initial="hidden" animate="show" variants={stagger} className="max-w-3xl">
            <MotionDiv variants={fadeUp} className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-900/10 bg-white/80 px-4 py-2 text-sm font-bold text-forest shadow-sm backdrop-blur">
              <Sparkles size={16} /> Nifty Futures Swing Trading via Tradetron
            </MotionDiv>
            <MotionH1 variants={fadeUp} className="text-4xl font-black tracking-[-0.04em] text-charcoal sm:text-6xl lg:text-7xl">
              Disciplined Nifty Futures Swing Trading, Built for Passive Income Seekers
            </MotionH1>
            <MotionDiv variants={fadeUp} className="mt-7 max-w-2xl text-lg leading-8 text-charcoal/70 sm:text-xl">
              A structured trading system with clear entries, planned exits, risk management, and market-adaptive execution — designed for people looking for an extra income source without giving time to daily trading.
            </MotionDiv>
            <MotionDiv variants={fadeUp} className="mt-9 flex flex-col gap-4 sm:flex-row">
              <a href="YOUR_TRADETRON_PRIVATE_LINK" className="inline-flex items-center justify-center gap-2 rounded-full bg-forest px-7 py-4 font-extrabold text-white shadow-glow transition hover:scale-105">Subscribe via Tradetron <ArrowRight size={18}/></a>
              <a href="#pnl" className="inline-flex items-center justify-center gap-2 rounded-full border border-emerald-900/15 bg-white px-7 py-4 font-extrabold text-forest shadow-sm transition hover:scale-105">View Verified PNL</a>
            </MotionDiv>
          </MotionDiv>
          <TradingDashboard />
        </div>
      </section>

      <MotionSection id="why" initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }} variants={fadeUp} className="px-4 py-24 sm:px-6 lg:px-8">
        <SectionHeader eyebrow="Why we are doing" title="An extra income path without active screen time">
          We help people generate an extra source of income without giving time to daily market tracking, while keeping the experience disciplined and transparent.
        </SectionHeader>
        <div className="mx-auto grid max-w-6xl gap-6 md:grid-cols-3">
          {["Passive-income seekers", "Busy professionals", "Disciplined subscribers"].map((item) => <div key={item} className="rounded-[2rem] border border-emerald-900/10 bg-mintSoft p-8 shadow-premium"><CheckCircle2 className="mb-5 text-emeraldDeep"/><h3 className="text-xl font-black">{item}</h3><p className="mt-3 text-charcoal/65">Built for users who value process, risk awareness, and clean execution over noisy market tips.</p></div>)}
        </div>
      </MotionSection>

      <section id="how" className="bg-mintSoft px-4 py-24 sm:px-6 lg:px-8">
        <SectionHeader eyebrow="How we are doing" title="A disciplined trading system, not random calls" />
        <MotionDiv initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }} variants={stagger} className="mx-auto grid max-w-7xl gap-6 md:grid-cols-2 lg:grid-cols-4">
          {pillars.map((p) => <MotionDiv variants={fadeUp} key={p.title} className="rounded-[2rem] border border-emerald-900/10 bg-white p-7 shadow-premium"><div className="mb-5 grid h-12 w-12 place-items-center rounded-2xl bg-mint text-forest"><ShieldCheck/></div><h3 className="text-xl font-black">{p.title}</h3><p className="mt-3 leading-7 text-charcoal/65">{p.text}</p></MotionDiv>)}
        </MotionDiv>
      </section>

      <section id="what" className="px-4 py-24 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl items-center gap-10 rounded-[2.5rem] bg-forest p-8 text-white shadow-premium md:grid-cols-2 lg:p-14">
          <div><p className="mb-3 text-sm font-extrabold uppercase tracking-[0.28em] text-mint">What we are doing</p><h2 className="text-3xl font-black sm:text-5xl">Swing trading focused only on Nifty Futures</h2><p className="mt-5 text-lg leading-8 text-mint/85">The service is focused on Nifty Futures and can be subscribed through Tradetron using a private strategy link.</p></div>
          <div className="rounded-[2rem] bg-white/10 p-6 backdrop-blur"><TrendingUp className="mb-5 text-mint" size={38}/><p className="text-2xl font-black">One focus. One system. Professional execution.</p><p className="mt-4 leading-7 text-mint/80">No stock tips, no gambling-like messaging, and no flashy promise-based UI — only a trust-focused trading brand experience.</p></div>
        </div>
      </section>

      <MotionSection id="pnl" initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.25 }} variants={fadeUp} className="bg-mintSoft px-4 py-24 sm:px-6 lg:px-8">
        <SectionHeader eyebrow="Verified PNL" title="Last 360 days Zerodha PNL screenshot placeholder">
          Replace this placeholder with your Zerodha verified PNL screenshot for the maximum 360-day period.
        </SectionHeader>
        <div className="mx-auto max-w-6xl rounded-[2.5rem] border border-emerald-900/10 bg-white p-4 shadow-premium">
          <div className="grid min-h-[420px] place-items-center rounded-[2rem] border-2 border-dashed border-emerald-900/20 bg-gradient-to-br from-white to-mintSoft p-8 text-center">
            <div><p className="text-2xl font-black text-forest">Add Zerodha PNL Screenshot Here</p><p className="mt-3 max-w-xl text-charcoal/65">Recommended: use a clean 16:9 or wide screenshot. Keep account-sensitive details hidden before uploading.</p></div>
          </div>
        </div>
      </MotionSection>

      <section id="podcasts" className="px-4 py-24 sm:px-6 lg:px-8">
        <SectionHeader eyebrow="Podcasts" title="Learn the mindset behind disciplined trading" />
        <div className="mx-auto grid max-w-6xl gap-7 md:grid-cols-2">
          {podcastVideos.map((video) => <a key={video.id} href={video.url} target="_blank" rel="noreferrer" className="group overflow-hidden rounded-[2rem] border border-emerald-900/10 bg-white shadow-premium transition hover:-translate-y-1"><div className="relative aspect-video bg-mintSoft"><img src={`https://img.youtube.com/vi/${video.id}/hqdefault.jpg`} alt={video.title} className="h-full w-full object-cover"/><div className="absolute inset-0 grid place-items-center bg-forest/20"><span className="grid h-16 w-16 place-items-center rounded-full bg-white text-forest shadow-glow transition group-hover:scale-110"><Play fill="currentColor"/></span></div></div><div className="p-7"><h3 className="text-2xl font-black">{video.title}</h3><p className="mt-3 flex items-center gap-2 font-bold text-emeraldDeep">Watch on YouTube <ExternalLink size={17}/></p></div></a>)}
        </div>
      </section>

      <section id="subscribe" className="bg-forest px-4 py-24 text-white sm:px-6 lg:px-8">
        <div className="mx-auto mb-12 max-w-3xl text-center"><p className="mb-3 text-sm font-extrabold uppercase tracking-[0.28em] text-mint">How to subscribe</p><h2 className="text-3xl font-black tracking-tight text-white sm:text-4xl lg:text-5xl">Simple Tradetron subscription flow</h2></div>
        <div className="mx-auto grid max-w-6xl gap-6 md:grid-cols-3">
          {["Create a Tradetron account", "Configure broker information", "Subscribe to SidNifty Strategy via private link"].map((step, i) => <div key={step} className="rounded-[2rem] bg-white/10 p-8 backdrop-blur"><div className="mb-6 grid h-14 w-14 place-items-center rounded-2xl bg-mint text-xl font-black text-forest">{i + 1}</div><h3 className="text-2xl font-black">{step}</h3></div>)}
        </div>
      </section>

      <section id="about" className="px-4 py-24 sm:px-6 lg:px-8">
        <SectionHeader eyebrow="About us" title="A trading service built around discipline and trust">
          Add your founder/company description here. Keep it professional, transparent, and focused on risk-aware execution.
        </SectionHeader>
      </section>

      <section id="contact" className="bg-mintSoft px-4 py-24 sm:px-6 lg:px-8">
        <SectionHeader eyebrow="Contact us" title="Start with a clear conversation" />
        <div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-2">
          <a href="mailto:YOUR_DOMAIN_EMAIL" className="rounded-[2rem] bg-white p-8 shadow-premium"><Mail className="mb-5 text-emeraldDeep"/><h3 className="text-2xl font-black">Domain Email</h3><p className="mt-2 text-charcoal/65">YOUR_DOMAIN_EMAIL</p></a>
          <a href="https://wa.me/YOUR_WHATSAPP_NUMBER" className="rounded-[2rem] bg-white p-8 shadow-premium"><MessageCircle className="mb-5 text-emeraldDeep"/><h3 className="text-2xl font-black">WhatsApp Contact</h3><p className="mt-2 text-charcoal/65">YOUR_WHATSAPP_NUMBER</p></a>
        </div>
      </section>

      <footer className="bg-charcoal px-4 py-10 text-white sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl"><p className="text-sm leading-7 text-white/65"><strong className="text-white">Risk Disclaimer:</strong> Trading in futures involves market risk. Past performance does not guarantee future returns. Please consult your financial advisor before subscribing.</p><p className="mt-6 text-sm text-white/45">© {new Date().getFullYear()} SidNifty Strategy. All rights reserved.</p></div>
      </footer>
    </main>
  );
}
