import React from 'react'

const navLinks = [
  { name: 'Velocity Lab', href: '#velocity' },
  { name: 'Modules', href: '#modules' },
  { name: 'Continuum', href: '#continuum' },
  { name: 'Support Core', href: '#support' },
]

const metrics = [
  {
    label: 'Launch Acceleration',
    value: '124 ms',
    change: '+38% faster than Chrome',
    detail: 'Edge-prefetched warm start measured on mixed 5G/Wi‑Fi workloads.',
  },
  {
    label: 'Memory Focus',
    value: '41% less',
    change: 'vs. Chrome heavy tab session',
    detail: 'Adaptive hibernation keeps 32+ tabs fluid without thrashing.',
  },
  {
    label: 'Streaming Stability',
    value: '99.986%',
    change: 'frame retention @ 144Hz',
    detail: 'Chromatic compositor keeps motion sharp even with overlays active.',
  },
]

const modules = [
  {
    title: 'Flux Surfaces',
    description: 'Instant tab spaces with contextual color grading and shared GPU shader themes.',
    accent: 'from-fuchsia-500/60 to-rose-500/50',
  },
  {
    title: 'Pulse Prefetch',
    description: 'Predictive network threads orchestrated by Whoopz8 velocity heuristics.',
    accent: 'from-sky-500/60 to-cyan-400/50',
  },
  {
    title: 'Spectral Vault',
    description: 'Password core fused with biometric ripple unlocking and zero-knowledge sync.',
    accent: 'from-amber-400/60 to-lime-400/50',
  },
  {
    title: 'Continuum Canvas',
    description: 'Multi-device session streaming with gesture mirroring and low-latency ghost cursors.',
    accent: 'from-purple-500/60 to-indigo-500/50',
  },
]

const releaseTracks = [
  {
    title: 'Aurora Stable',
    summary: 'Weekly cadence, LTS security lattice, best for creators needing consistency.',
    artifacts: ['Chromatic engine 8.4', 'Spectral Vault v3', 'Offline capture'],
  },
  {
    title: 'Quasar Preview',
    summary: 'Nightly experimental features with automatic rollback failsafes.',
    artifacts: ['Continuum Canvas mirroring', 'GPU sandbox rewriting', 'AI layout co-pilot'],
  },
  {
    title: 'Nebula Insider',
    summary: 'Low-level access to Whoopz8 telemetry with direct engineering feedback loop.',
    artifacts: ['Velocity CLI', 'Shader authoring kit', 'Live packet visualizer'],
  },
]

const supportPillars = [
  {
    title: 'Proactive Diagnostics',
    detail: 'Real-time crash triage with timeline exports and single-click session restore.',
  },
  {
    title: 'Creator Priority Lane',
    detail: 'Enterprise-grade human escalation with 24/7 GPU-rendered co-browsing.',
  },
  {
    title: 'Community Labs',
    detail: 'Join weekly performance sprints and merge your tuning profiles instantly.',
  },
]

export default function App() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-slate-950 via-indigo-950 to-slate-900 text-slate-100">
      <div className="pointer-events-none absolute inset-0 opacity-60">
        <div className="absolute -left-32 top-16 h-96 w-96 rounded-full bg-gradient-to-br from-cyan-500/40 via-purple-500/30 to-fuchsia-400/40 blur-3xl" />
        <div className="absolute right-[-6rem] top-1/3 h-[28rem] w-[28rem] rounded-full bg-gradient-to-br from-emerald-400/40 via-sky-400/30 to-violet-500/40 blur-3xl" />
        <div className="absolute -bottom-24 left-1/4 h-[30rem] w-[30rem] rounded-full bg-gradient-to-br from-pink-500/30 via-orange-500/20 to-yellow-400/30 blur-3xl" />
      </div>

      <div className="relative mx-auto flex max-w-7xl flex-col gap-16 px-6 pb-24 pt-12 lg:px-12">
        <header className="flex flex-col gap-6 rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl lg:flex-row lg:items-center lg:justify-between">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/40 bg-cyan-500/10 px-4 py-1 text-sm font-semibold tracking-wide text-cyan-200">
              <span className="inline-block h-2 w-2 animate-pulse rounded-full bg-cyan-300" />Velocity Channel
            </div>
            <h1 className="mt-4 text-4xl font-semibold tracking-tight text-white sm:text-5xl">Whoopz8 Chromatic Browser</h1>
            <p className="mt-3 max-w-2xl text-lg text-slate-200/80">
              Built for creators who refuse to wait. Whoopz8 combines quantum-lean rendering, adaptive memory lanes, and a
              chromatic visual core that reshapes the web the instant you think of it.
            </p>
          </div>
          <nav className="grid gap-3 text-sm font-medium sm:grid-cols-2 lg:grid-cols-1">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="group flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-slate-100 transition hover:border-cyan-400/60 hover:bg-cyan-500/10"
              >
                <span>{link.name}</span>
                <span className="text-xs uppercase tracking-widest text-cyan-200 group-hover:text-cyan-100">Navigate</span>
              </a>
            ))}
          </nav>
        </header>

        <section className="grid gap-6 lg:grid-cols-3" id="velocity">
          {metrics.map((metric) => (
            <article
              key={metric.label}
              className="rounded-3xl border border-white/10 bg-gradient-to-br from-white/10 via-white/5 to-white/5 p-6 shadow-xl shadow-slate-900/40 backdrop-blur-2xl"
            >
              <p className="text-sm uppercase tracking-[0.2em] text-cyan-200/90">{metric.label}</p>
              <div className="mt-4 flex items-baseline gap-2">
                <span className="text-4xl font-semibold text-white">{metric.value}</span>
                <span className="text-xs font-semibold text-emerald-300/90">{metric.change}</span>
              </div>
              <p className="mt-3 text-sm text-slate-200/80">{metric.detail}</p>
            </article>
          ))}
        </section>

        <section className="grid gap-8 lg:grid-cols-[1.2fr_1fr]" id="modules">
          <div className="space-y-6 rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-2xl">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-semibold text-white">Fusion Workspace</h2>
              <span className="rounded-full border border-fuchsia-400/40 bg-fuchsia-500/10 px-3 py-1 text-xs uppercase tracking-widest text-fuchsia-200">Live</span>
            </div>
            <p className="text-slate-200/80">
              Compose browsing universes with chromatic tab groups, holographic split views, and gesture-driven focus modes.
              Whoopz8 renders complex layouts in isolated GPU fibers so your flow never stutters.
            </p>
            <div className="grid gap-4 sm:grid-cols-2">
              {modules.map((module) => (
                <div
                  key={module.title}
                  className={`group rounded-3xl border border-white/10 bg-gradient-to-br ${module.accent} p-5 text-slate-900 shadow-lg shadow-slate-900/30 transition hover:translate-y-[-2px] hover:shadow-slate-900/10`}
                >
                  <h3 className="text-lg font-semibold text-white drop-shadow">{module.title}</h3>
                  <p className="mt-2 text-sm text-slate-100/90 drop-shadow">{module.description}</p>
                  <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-[0.2em] text-white/70">
                    Engage
                    <svg className="h-3 w-3" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5">
                      <path d="M1 6h9" />
                      <path d="M6 1l5 5-5 5" />
                    </svg>
                  </span>
                </div>
              ))}
            </div>
          </div>
          <div className="space-y-6 rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-2xl">
            <h2 className="text-2xl font-semibold text-white">Velocity Timeline</h2>
            <p className="text-sm text-slate-200/80">
              Synchronize tab bursts, AI summarizers, and media capture lanes. Time-sliced sessions keep everything within
              a single chromatic continuum.
            </p>
            <div className="space-y-5">
              {['Sunrise Sync', 'Midday Flow', 'Dusk Archive'].map((phase, index) => (
                <div key={phase} className="flex items-start gap-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full border border-cyan-400/40 bg-cyan-500/20 text-sm font-semibold text-cyan-100">
                    {index + 1}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-white">{phase}</p>
                    <p className="text-xs text-slate-200/70">
                      {index === 0 && 'Boot with AI-curated start pages and project warm-up macros.'}
                      {index === 1 && 'Maintain quantum tab clusters, shareable with collaborators instantly.'}
                      {index === 2 && 'Archive sessions with cinematic playback, ready for the next expedition.'}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="continuum" className="grid gap-6 lg:grid-cols-3">
          {releaseTracks.map((track) => (
            <article key={track.title} className="flex flex-col rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-2xl">
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-semibold text-white">{track.title}</h3>
                <span className="text-xs uppercase tracking-[0.3em] text-cyan-200">Channel</span>
              </div>
              <p className="mt-3 flex-1 text-sm text-slate-200/80">{track.summary}</p>
              <ul className="mt-4 space-y-2 text-sm text-slate-100/80">
                {track.artifacts.map((artifact) => (
                  <li key={artifact} className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-cyan-300" />
                    {artifact}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </section>

        <section id="support" className="rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-2xl">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <h2 className="text-3xl font-semibold text-white">Support Core</h2>
              <p className="mt-2 text-slate-200/80">
                Whoopz8 ships with human-grade assistance, engineering escalation, and deep community rituals. We stay with
                you in the flow, from the first pixel to the final merge.
              </p>
            </div>
            <button className="inline-flex items-center gap-2 rounded-full border border-cyan-400/50 bg-cyan-500/10 px-6 py-3 text-sm font-semibold uppercase tracking-[0.3em] text-cyan-100 transition hover:bg-cyan-500/20">
              Launch Support Deck
              <svg className="h-4 w-4" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M3 8h10" />
                <path d="M8 3l5 5-5 5" />
              </svg>
            </button>
          </div>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {supportPillars.map((pillar) => (
              <div key={pillar.title} className="rounded-3xl border border-white/10 bg-gradient-to-br from-white/10 via-white/5 to-white/0 p-6">
                <h3 className="text-lg font-semibold text-white">{pillar.title}</h3>
                <p className="mt-2 text-sm text-slate-200/80">{pillar.detail}</p>
              </div>
            ))}
          </div>
        </section>

        <footer className="rounded-3xl border border-white/10 bg-white/5 px-6 py-5 text-sm text-slate-300/80 backdrop-blur-2xl">
          Whoopz8 © {new Date().getFullYear()} · Engineered for people who move faster than light.
        </footer>
      </div>
    </div>
  )
}
