const features = [
  {
    icon: "⚡",
    title: "Blazing Fast Performance",
    desc: "Built on edge infrastructure with sub-100ms response times globally. Your users never wait.",
    gradient: "from-yellow-500/20 to-orange-500/20",
    border: "border-yellow-500/20",
    tag: "Performance",
  },
  {
    icon: "🔒",
    title: "Enterprise-Grade Security",
    desc: "SOC 2 Type II certified. End-to-end encryption, SSO, RBAC, and audit logs built in by default.",
    gradient: "from-emerald-500/20 to-teal-500/20",
    border: "border-emerald-500/20",
    tag: "Security",
  },
  {
    icon: "🤖",
    title: "AI-Powered Automation",
    desc: "Smart workflows that learn from your team. Automate repetitive tasks and focus on creative work.",
    gradient: "from-violet-500/20 to-purple-500/20",
    border: "border-violet-500/20",
    tag: "AI & ML",
  },
  {
    icon: "📊",
    title: "Real-Time Analytics",
    desc: "Deep insights into every metric that matters. Custom dashboards, funnels, and cohort analysis.",
    gradient: "from-blue-500/20 to-indigo-500/20",
    border: "border-blue-500/20",
    tag: "Analytics",
  },
  {
    icon: "🔗",
    title: "500+ Integrations",
    desc: "Connect your entire stack in minutes. Native integrations with Stripe, Slack, GitHub, Salesforce, and more.",
    gradient: "from-pink-500/20 to-rose-500/20",
    border: "border-pink-500/20",
    tag: "Integrations",
  },
  {
    icon: "🌍",
    title: "Global Scale, Zero Ops",
    desc: "Auto-scales from 1 to 1 million users without any infrastructure management on your end.",
    gradient: "from-cyan-500/20 to-sky-500/20",
    border: "border-cyan-500/20",
    tag: "Infrastructure",
  },
];

export default function Features() {
  return (
    <section id="features" className="py-28 relative">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-indigo-600/10 rounded-full blur-[120px]" />
      </div>

      <div className="relative max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-violet-500/10 border border-violet-500/20 rounded-full px-4 py-1.5 mb-5">
            <span className="text-violet-400 text-sm font-semibold">✦ Features</span>
          </div>
          <h2 className="font-syne text-4xl md:text-5xl font-bold mb-5 leading-tight">
            Everything you need to{" "}
            <span className="bg-gradient-to-r from-violet-400 to-indigo-400 bg-clip-text text-transparent">
              ship faster
            </span>
          </h2>
          <p className="text-white/50 text-lg max-w-2xl mx-auto">
            Stop stitching together tools. NexaFlow gives you a complete platform
            that replaces 6+ different products.
          </p>
        </div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map(({ icon, title, desc, gradient, border, tag }) => (
            <div
              key={title}
              className={`group relative p-6 rounded-2xl bg-gradient-to-br ${gradient} border ${border} hover:border-opacity-60 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl cursor-default`}
            >
              {/* Tag */}
              <div className="inline-flex items-center text-[10px] font-semibold uppercase tracking-widest text-white/30 bg-white/5 rounded-full px-2.5 py-1 mb-4">
                {tag}
              </div>
              {/* Icon */}
              <div className="text-3xl mb-4">{icon}</div>
              <h3 className="text-lg font-semibold text-white mb-2 leading-snug">{title}</h3>
              <p className="text-sm text-white/50 leading-relaxed">{desc}</p>
              {/* Hover arrow */}
              <div className="absolute bottom-5 right-5 opacity-0 group-hover:opacity-100 transition-opacity text-white/30 text-xl">
                →
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
