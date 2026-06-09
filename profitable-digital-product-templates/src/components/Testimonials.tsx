const testimonials = [
  {
    name: "Sarah Chen",
    role: "CTO at Loopify",
    avatar: "SC",
    color: "bg-violet-500",
    stars: 5,
    quote:
      "NexaFlow completely transformed how we ship. We went from 2-week release cycles to multiple deploys per day. The automation alone saved us 15 hours per week.",
  },
  {
    name: "Marcus Johnson",
    role: "Founder at Buildspace",
    avatar: "MJ",
    color: "bg-indigo-500",
    stars: 5,
    quote:
      "I evaluated 8 platforms before choosing NexaFlow. The analytics are insanely deep, integrations work flawlessly, and the support team actually cares. 10/10.",
  },
  {
    name: "Priya Kapoor",
    role: "Head of Product at Zenith",
    avatar: "PK",
    color: "bg-fuchsia-500",
    stars: 5,
    quote:
      "Within 3 months of switching to NexaFlow, our conversion rate went up 34%. The A/B testing and funnel tools are best-in-class.",
  },
  {
    name: "Tom Richards",
    role: "CEO at GridCore",
    avatar: "TR",
    color: "bg-emerald-500",
    stars: 5,
    quote:
      "The ROI is absurd. We replaced 4 separate SaaS tools with NexaFlow and cut our software spend by 60% while getting more features.",
  },
  {
    name: "Aisha Williams",
    role: "Engineering Lead at Fluxr",
    avatar: "AW",
    color: "bg-cyan-500",
    stars: 5,
    quote:
      "Setup was incredibly easy. Had our first workflow automated in 20 minutes. The documentation is clear, the UI is beautiful, and it just works.",
  },
  {
    name: "David Park",
    role: "Growth at NovaTech",
    avatar: "DP",
    color: "bg-rose-500",
    stars: 5,
    quote:
      "NexaFlow is the backbone of our entire growth stack. The real-time data and automated reporting have changed the way we make decisions.",
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-28 relative bg-white/[0.01]">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-fuchsia-600/8 rounded-full blur-[120px]" />
      </div>

      <div className="relative max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/20 rounded-full px-4 py-1.5 mb-5">
            <span className="text-emerald-400 text-sm font-semibold">✦ Testimonials</span>
          </div>
          <h2 className="font-syne text-4xl md:text-5xl font-bold mb-5">
            Loved by{" "}
            <span className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
              50,000+ teams
            </span>
          </h2>
          <p className="text-white/50 text-lg max-w-xl mx-auto">
            Don't take our word for it — hear from the teams shipping faster with NexaFlow.
          </p>
        </div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {testimonials.map(({ name, role, avatar, color, stars, quote }) => (
            <div
              key={name}
              className="bg-white/[0.03] border border-white/10 rounded-2xl p-6 hover:border-white/20 hover:-translate-y-1 transition-all duration-300"
            >
              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {Array.from({ length: stars }).map((_, i) => (
                  <span key={i} className="text-yellow-400 text-sm">★</span>
                ))}
              </div>
              {/* Quote */}
              <p className="text-white/70 text-sm leading-relaxed mb-6">"{quote}"</p>
              {/* Author */}
              <div className="flex items-center gap-3">
                <div className={`w-9 h-9 rounded-full ${color} flex items-center justify-center text-xs font-bold text-white flex-shrink-0`}>
                  {avatar}
                </div>
                <div>
                  <div className="text-sm font-semibold text-white">{name}</div>
                  <div className="text-xs text-white/40">{role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom trust bar */}
        <div className="mt-14 flex flex-wrap items-center justify-center gap-8 text-center">
          {[
            { val: "4.9/5", label: "on G2" },
            { val: "4.8/5", label: "on Capterra" },
            { val: "4.9/5", label: "on Product Hunt" },
          ].map(({ val, label }) => (
            <div key={label} className="flex flex-col items-center gap-1">
              <div className="flex gap-0.5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <span key={i} className="text-yellow-400">★</span>
                ))}
              </div>
              <div className="text-sm font-bold text-white">{val}</div>
              <div className="text-xs text-white/30">{label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
