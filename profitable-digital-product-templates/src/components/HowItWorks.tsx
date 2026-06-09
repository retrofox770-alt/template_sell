const steps = [
  {
    num: "01",
    title: "Connect Your Stack",
    desc: "Integrate with your existing tools in under 5 minutes. One-click connectors for 500+ apps — no engineering needed.",
    visual: (
      <div className="flex flex-wrap gap-2">
        {["GitHub", "Stripe", "Slack", "Figma", "Notion", "Linear"].map((tool) => (
          <span key={tool} className="px-3 py-1.5 rounded-lg bg-white/10 text-xs text-white/60 font-medium border border-white/10">
            {tool}
          </span>
        ))}
      </div>
    ),
  },
  {
    num: "02",
    title: "Build Your Workflows",
    desc: "Use our no-code workflow builder to automate tasks, set triggers, and define conditions. Or dive into the API.",
    visual: (
      <div className="space-y-2">
        {[
          { label: "Trigger: New signup", color: "bg-violet-500" },
          { label: "Action: Send welcome email", color: "bg-indigo-500" },
          { label: "Condition: If paid plan", color: "bg-fuchsia-500" },
          { label: "Action: Notify Slack", color: "bg-blue-500" },
        ].map(({ label, color }) => (
          <div key={label} className="flex items-center gap-3">
            <div className={`w-2 h-2 rounded-full ${color}`} />
            <div className="flex-1 bg-white/5 rounded-lg px-3 py-2 text-xs text-white/60 border border-white/5">
              {label}
            </div>
          </div>
        ))}
      </div>
    ),
  },
  {
    num: "03",
    title: "Launch & Grow",
    desc: "Ship to production with one click. Monitor performance, track KPIs, and iterate fast with real-time feedback.",
    visual: (
      <div className="space-y-3">
        <div className="flex justify-between text-xs text-white/40 mb-1">
          <span>Deployment progress</span>
          <span className="text-emerald-400">✓ Live</span>
        </div>
        {[
          { label: "Build", pct: 100, color: "bg-violet-500" },
          { label: "Tests", pct: 100, color: "bg-indigo-500" },
          { label: "Deploy", pct: 100, color: "bg-emerald-500" },
        ].map(({ label, pct, color }) => (
          <div key={label}>
            <div className="flex justify-between text-xs text-white/40 mb-1">
              <span>{label}</span><span>{pct}%</span>
            </div>
            <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
              <div className={`h-full ${color} rounded-full`} style={{ width: `${pct}%` }} />
            </div>
          </div>
        ))}
      </div>
    ),
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-28 relative bg-white/[0.01]">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-indigo-500/10 border border-indigo-500/20 rounded-full px-4 py-1.5 mb-5">
            <span className="text-indigo-400 text-sm font-semibold">✦ How It Works</span>
          </div>
          <h2 className="font-syne text-4xl md:text-5xl font-bold mb-5">
            Up and running in{" "}
            <span className="bg-gradient-to-r from-indigo-400 to-cyan-400 bg-clip-text text-transparent">
              3 simple steps
            </span>
          </h2>
          <p className="text-white/50 text-lg max-w-xl mx-auto">
            From zero to production in minutes, not months.
          </p>
        </div>

        {/* Steps */}
        <div className="grid md:grid-cols-3 gap-8 relative">
          {/* Connector line */}
          <div className="hidden md:block absolute top-10 left-1/3 right-1/3 h-px bg-gradient-to-r from-violet-500/0 via-violet-500/30 to-violet-500/0" />

          {steps.map(({ num, title, desc, visual }) => (
            <div key={num} className="relative group">
              <div className="bg-white/[0.03] border border-white/10 rounded-2xl p-7 h-full hover:border-violet-500/30 hover:bg-white/[0.05] transition-all duration-300">
                {/* Step number */}
                <div className="font-syne text-5xl font-bold text-white/5 mb-4 select-none">{num}</div>
                <h3 className="text-xl font-bold text-white mb-3">{title}</h3>
                <p className="text-sm text-white/50 leading-relaxed mb-6">{desc}</p>
                {/* Visual */}
                <div className="rounded-xl bg-white/[0.03] border border-white/5 p-4">
                  {visual}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
