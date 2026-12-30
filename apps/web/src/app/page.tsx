const navigation = [
  { label: "Overview", icon: "◫", active: true },
  { label: "Digital Twin", icon: "⬡" },
  { label: "Traffic", icon: "⇄" },
  { label: "Environment", icon: "◉" },
  { label: "Predictions", icon: "⌁" },
  { label: "AI Assistant", icon: "✳" },
  { label: "Alerts", icon: "◇" },
  { label: "Administration", icon: "⚙" }
];

const metrics = [
  { label: "Population", value: "1.68M", change: "Demo baseline", color: "#00D9FF", icon: "◉" },
  { label: "Traffic congestion", value: "72%", change: "Simulated", color: "#FFB84D", icon: "⇄" },
  { label: "Air quality index", value: "84", change: "Simulated", color: "#25D69A", icon: "◌" },
  { label: "Temperature", value: "29°C", change: "Simulated", color: "#9865FF", icon: "☼" }
];

const districts = [
  { name: "Dashashwamedh", level: 84, status: "HIGH", color: "#FF5573" },
  { name: "Assi", level: 58, status: "MODERATE", color: "#FFB84D" },
  { name: "Sigra", level: 43, status: "MODERATE", color: "#FFB84D" },
  { name: "Lanka", level: 27, status: "LOW", color: "#25D69A" }
];

function SectionTitle({ title, description }: { title: string; description: string }) {
  return (
    <div>
      <h2 className="text-lg font-semibold text-white">{title}</h2>
      <p className="mt-1 text-xs text-slate-400">{description}</p>
    </div>
  );
}

export default function HomePage() {
  return (
    <main className="min-h-screen bg-[#080F1D]">
      <div className="flex min-h-screen">
        <aside className="hidden w-[245px] shrink-0 border-r border-white/[0.07] bg-[#0C1626] p-5 lg:flex lg:flex-col">
          <div className="mb-10">
            <div className="text-2xl font-bold tracking-[0.18em] text-[#00D9FF]">NEXUS</div>
            <div className="mt-1 text-[9px] tracking-[0.22em] text-slate-500">URBAN INTELLIGENCE</div>
          </div>
          <div className="mb-3 text-[10px] font-semibold tracking-[0.18em] text-slate-500">WORKSPACE</div>
          <nav className="space-y-1">
            {navigation.map((item) => (
              <a key={item.label} href="#" aria-current={item.active ? "page" : undefined}
                className={`flex items-center gap-3 rounded-lg px-3 py-3 text-sm transition ${item.active ? "border border-cyan-400/20 bg-cyan-400/10 text-cyan-300" : "text-slate-400 hover:bg-white/[0.04] hover:text-white"}`}>
                <span className="text-lg">{item.icon}</span>{item.label}
              </a>
            ))}
          </nav>
          <div className="mt-auto rounded-xl border border-cyan-400/10 bg-cyan-400/[0.04] p-4">
            <div className="flex items-center gap-2 text-xs text-cyan-300"><span className="status-dot" />Platform initialized</div>
            <p className="mt-2 text-[11px] leading-relaxed text-slate-500">NEXUS urban intelligence platform. Development environment.</p>
          </div>
        </aside>
        <section className="min-w-0 flex-1">
          <header className="flex min-h-[76px] flex-wrap items-center justify-between gap-4 border-b border-white/[0.07] px-5 py-4 md:px-8">
            <div><div className="text-xs text-slate-500">NEXUS / COMMAND CENTER</div><h1 className="mt-1 text-lg font-semibold text-white">City Overview</h1></div>
            <div className="flex items-center gap-3">
              <div className="rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2 text-xs text-slate-300">◉ Varanasi, India</div>
              <div className="flex items-center gap-2 rounded-lg border border-emerald-400/20 bg-emerald-400/[0.05] px-3 py-2 text-xs text-emerald-300"><span className="status-dot" />Demo mode</div>
            </div>
          </header>
          <div className="grid-background space-y-7 p-5 md:p-8">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div><p className="text-xs tracking-[0.2em] text-cyan-400">URBAN INTELLIGENCE PLATFORM</p><h2 className="mt-2 text-2xl font-semibold tracking-tight text-white md:text-3xl">City intelligence at a glance.</h2><p className="mt-2 text-sm text-slate-400">Monitor, understand and predict urban activity.</p></div>
              <div className="text-xs text-slate-500">Initial dashboard · Demo dataset</div>
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {metrics.map((metric) => (
                <article key={metric.label} className="panel p-5 transition duration-200 hover:-translate-y-1 hover:border-cyan-400/30">
                  <div className="flex items-center justify-between"><span className="text-xs text-slate-400">{metric.label}</span><span className="text-xl" style={{ color: metric.color }}>{metric.icon}</span></div>
                  <div className="mt-5 text-3xl font-semibold tracking-tight text-white">{metric.value}</div>
                  <div className="mt-3 flex items-center gap-2"><span className="rounded px-2 py-1 text-[10px]" style={{ color: metric.color, backgroundColor: `${metric.color}15` }}>{metric.change}</span></div>
                </article>
              ))}
            </div>
            <div className="grid grid-cols-1 gap-5 xl:grid-cols-[1.65fr_1fr]">
              <section className="panel overflow-hidden">
                <div className="flex items-center justify-between border-b border-white/[0.07] p-5">
                  <div><h3 className="text-sm font-semibold text-white">Urban Digital Twin</h3><p className="mt-1 text-xs text-slate-500">Interactive city visualization</p></div>
                  <span className="rounded-md bg-cyan-400/10 px-2 py-1 text-[10px] text-cyan-300">3D MODULE NEXT</span>
                </div>
                <div className="relative flex min-h-[300px] items-center justify-center overflow-hidden bg-[#091629] p-6">
                  <div className="absolute inset-0 grid-background opacity-70" />
                  <div className="relative z-10 w-full max-w-lg">
                    <div className="grid grid-cols-5 items-end gap-2">
                      {[55,95,72,125,85,145,92,110,65,130,80,155,100,70,115,88,135,76,120,98].map((height,index) => (
                        <div key={index} className="relative rounded-t-sm border border-cyan-400/20 bg-gradient-to-t from-[#163C62] to-[#00D9FF]/20"
                          style={{ height: `${height}px`, opacity: 0.45 + (index % 4) * 0.12 }}>
                          <div className="absolute inset-2 bg-[repeating-linear-gradient(0deg,transparent_0_9px,#00D9FF30_10px_11px)]" />
                        </div>
                      ))}
                    </div>
                    <div className="mt-1 h-2 w-full bg-cyan-400/30 shadow-[0_0_18px_#00D9FF50]" />
                    <div className="mt-4 text-center text-xs tracking-[0.18em] text-cyan-300">VARANASI · DIGITAL CITY PREVIEW</div>
                  </div>
                  <div className="absolute bottom-3 left-4 text-[10px] text-slate-500">ILLUSTRATIVE PLACEHOLDER · NOT GEOGRAPHICALLY ACCURATE</div>
                </div>
              </section>
              <section className="panel p-5">
                <SectionTitle title="District traffic" description="Illustrative congestion distribution" />
                <div className="mt-7 space-y-6">
                  {districts.map((district) => (
                    <div key={district.name}>
                      <div className="mb-2 flex justify-between text-xs"><span className="text-slate-300">{district.name}</span><span style={{ color: district.color }}>{district.status}</span></div>
                      <div className="h-2 overflow-hidden rounded-full bg-white/[0.06]"><div className="h-full rounded-full" style={{ width: `${district.level}%`, backgroundColor: district.color }} /></div>
                    </div>
                  ))}
                </div>
                <div className="mt-8 border-t border-white/[0.07] pt-4 text-[10px] text-slate-500">All values in this initial preview are simulated.</div>
              </section>
            </div>
            <footer className="flex flex-wrap justify-between gap-3 border-t border-white/[0.07] pt-5 text-[11px] text-slate-500">
              <span>NEXUS Urban Intelligence · Development build</span><span>Data classification: SIMULATED</span>
            </footer>
          </div>
        </section>
      </div>
    </main>
  );
}
