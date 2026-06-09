export default function CTA() {
  return (
    <section className="py-28 relative overflow-hidden">
      {/* Background glows */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-violet-600/10 to-transparent" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-violet-600/20 rounded-full blur-[100px]" />
        <div className="absolute top-1/2 left-1/3 -translate-y-1/2 w-[300px] h-[300px] bg-indigo-600/15 rounded-full blur-[80px]" />
        <div className="absolute top-1/2 right-1/3 -translate-y-1/2 w-[300px] h-[300px] bg-fuchsia-600/15 rounded-full blur-[80px]" />
      </div>

      <div className="relative max-w-4xl mx-auto px-6 text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 bg-white/5 border border-white/10 rounded-full px-4 py-1.5 mb-8">
          <span className="text-sm font-medium text-white/60">🚀 Join 50,000+ teams already using NexaFlow</span>
        </div>

        <h2 className="font-syne text-4xl sm:text-5xl md:text-6xl font-bold leading-tight mb-6">
          Ready to ship{" "}
          <span className="bg-gradient-to-r from-violet-400 via-fuchsia-400 to-indigo-400 bg-clip-text text-transparent">
            10× faster?
          </span>
        </h2>

        <p className="text-white/50 text-lg mb-10 max-w-xl mx-auto">
          Start your free 14-day trial today. No credit card required.
          Full access to every feature. Cancel anytime.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-10">
          <button className="group px-8 py-4 rounded-2xl bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 font-semibold text-base transition-all duration-200 shadow-2xl shadow-violet-500/40 hover:shadow-violet-500/60 hover:-translate-y-1">
            Start Free Trial — No CC Needed
            <span className="ml-2 group-hover:translate-x-1 inline-block transition-transform">→</span>
          </button>
          <button className="px-8 py-4 rounded-2xl border border-white/15 hover:border-white/30 bg-white/5 hover:bg-white/10 font-medium text-base transition-all duration-200">
            Schedule a Demo
          </button>
        </div>

        {/* Trust signals */}
        <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-white/30">
          <span className="flex items-center gap-1.5">
            <span className="text-emerald-400">✓</span> 14-day free trial
          </span>
          <span className="flex items-center gap-1.5">
            <span className="text-emerald-400">✓</span> No credit card required
          </span>
          <span className="flex items-center gap-1.5">
            <span className="text-emerald-400">✓</span> Cancel anytime
          </span>
          <span className="flex items-center gap-1.5">
            <span className="text-emerald-400">✓</span> 30-day money back
          </span>
        </div>
      </div>
    </section>
  );
}
