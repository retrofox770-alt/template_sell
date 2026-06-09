export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background gradient blobs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[900px] h-[600px] bg-violet-600/20 rounded-full blur-[120px]" />
        <div className="absolute top-1/3 left-1/4 w-[400px] h-[400px] bg-indigo-500/15 rounded-full blur-[100px]" />
        <div className="absolute bottom-1/4 right-1/4 w-[350px] h-[350px] bg-fuchsia-500/10 rounded-full blur-[100px]" />
        {/* Grid lines */}
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-6 text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 bg-white/5 border border-white/10 rounded-full px-4 py-1.5 mb-8 backdrop-blur-sm">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-sm text-white/70 font-medium">Now live — Version 2.0 🎉</span>
        </div>

        {/* Headline */}
        <h1 className="font-syne text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold leading-[1.05] tracking-tight mb-6">
          Build products
          <br />
          <span className="bg-gradient-to-r from-violet-400 via-fuchsia-400 to-indigo-400 bg-clip-text text-transparent">
            10× faster
          </span>
          <br />
          than before
        </h1>

        {/* Subheadline */}
        <p className="text-lg md:text-xl text-white/55 max-w-2xl mx-auto mb-10 leading-relaxed">
          NexaFlow is the all-in-one platform that eliminates busywork so your team can
          focus on building remarkable things. Ship features, not infrastructure.
        </p>

        {/* CTA Group */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
          <button className="group relative px-8 py-4 rounded-2xl bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 font-semibold text-base transition-all duration-200 shadow-xl shadow-violet-500/30 hover:shadow-violet-500/50 hover:-translate-y-1 w-full sm:w-auto">
            Start for free — no credit card
            <span className="ml-2 group-hover:translate-x-1 inline-block transition-transform">→</span>
          </button>
          <button className="flex items-center gap-2.5 px-7 py-4 rounded-2xl border border-white/15 hover:border-white/30 bg-white/5 hover:bg-white/10 font-medium text-base transition-all duration-200 w-full sm:w-auto justify-center">
            <span className="w-8 h-8 rounded-full bg-white/15 flex items-center justify-center">
              <svg width="12" height="14" viewBox="0 0 12 14" fill="none">
                <path d="M1 1L11 7L1 13V1Z" fill="white" />
              </svg>
            </span>
            Watch demo (2 min)
          </button>
        </div>

        {/* Social proof numbers */}
        <div className="flex flex-wrap items-center justify-center gap-8 md:gap-16 mb-20">
          {[
            { num: "50K+", label: "Active Teams" },
            { num: "4.9★", label: "Average Rating" },
            { num: "$2.4B", label: "Revenue Generated" },
            { num: "99.9%", label: "Uptime SLA" },
          ].map(({ num, label }) => (
            <div key={label} className="text-center">
              <div className="text-2xl md:text-3xl font-bold font-syne text-white">{num}</div>
              <div className="text-xs text-white/40 mt-0.5 font-medium tracking-wide uppercase">{label}</div>
            </div>
          ))}
        </div>

        {/* Dashboard preview mockup */}
        <div className="relative mx-auto max-w-4xl">
          {/* Glow */}
          <div className="absolute -inset-4 bg-gradient-to-r from-violet-600/20 via-indigo-600/20 to-fuchsia-600/20 rounded-3xl blur-2xl" />
          <div className="relative rounded-2xl border border-white/10 bg-gradient-to-b from-white/5 to-white/[0.02] backdrop-blur-xl overflow-hidden shadow-2xl">
            {/* Toolbar */}
            <div className="flex items-center gap-2 px-4 py-3 bg-white/5 border-b border-white/10">
              <div className="w-3 h-3 rounded-full bg-red-400/80" />
              <div className="w-3 h-3 rounded-full bg-yellow-400/80" />
              <div className="w-3 h-3 rounded-full bg-green-400/80" />
              <div className="flex-1 mx-4 bg-white/10 rounded-md px-3 py-1 text-xs text-white/40 text-left">
                app.nexaflow.io/dashboard
              </div>
            </div>
            {/* Dashboard Content */}
            <div className="p-6 grid grid-cols-12 gap-4">
              {/* Sidebar */}
              <div className="col-span-2 space-y-2">
                {["Dashboard", "Projects", "Analytics", "Team", "Settings"].map((item, i) => (
                  <div
                    key={item}
                    className={`rounded-lg px-2 py-2 text-xs font-medium ${
                      i === 0
                        ? "bg-violet-600/30 text-violet-300"
                        : "text-white/30 hover:text-white/60"
                    }`}
                  >
                    {item}
                  </div>
                ))}
              </div>
              {/* Main area */}
              <div className="col-span-10 space-y-4">
                {/* Stat cards */}
                <div className="grid grid-cols-4 gap-3">
                  {[
                    { label: "Total Revenue", value: "$48,295", change: "+12.5%", color: "violet" },
                    { label: "Active Users", value: "2,847", change: "+8.2%", color: "indigo" },
                    { label: "Conversions", value: "3.24%", change: "+1.1%", color: "fuchsia" },
                    { label: "Churn Rate", value: "0.8%", change: "-0.3%", color: "emerald" },
                  ].map(({ label, value, change, color }) => (
                    <div key={label} className="bg-white/5 rounded-xl p-3 border border-white/5">
                      <div className="text-[9px] text-white/40 uppercase tracking-wider mb-1">{label}</div>
                      <div className="text-sm font-bold text-white">{value}</div>
                      <div className={`text-[9px] mt-1 font-medium text-${color === "emerald" ? "emerald" : "violet"}-400`}>{change}</div>
                    </div>
                  ))}
                </div>
                {/* Chart placeholder */}
                <div className="bg-white/5 rounded-xl p-4 border border-white/5 h-28">
                  <div className="text-xs text-white/40 mb-3">Revenue Overview</div>
                  <div className="flex items-end gap-1.5 h-16">
                    {[40, 65, 45, 80, 55, 90, 70, 95, 75, 88, 60, 100].map((h, i) => (
                      <div
                        key={i}
                        className="flex-1 rounded-t-sm bg-gradient-to-t from-violet-600 to-indigo-400 opacity-80"
                        style={{ height: `${h}%` }}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
