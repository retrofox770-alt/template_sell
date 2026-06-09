import { useState } from "react";

const plans = [
  {
    name: "Starter",
    monthlyPrice: 29,
    yearlyPrice: 19,
    desc: "Perfect for indie hackers and solo founders.",
    features: [
      "Up to 3 projects",
      "10,000 monthly events",
      "5 team members",
      "Basic analytics",
      "Email support",
      "2 integrations",
    ],
    missing: ["AI automation", "Priority support", "Custom domain", "SLA guarantee"],
    cta: "Start Free Trial",
    highlight: false,
    badge: null,
  },
  {
    name: "Pro",
    monthlyPrice: 79,
    yearlyPrice: 59,
    desc: "For growing teams that need more power.",
    features: [
      "Unlimited projects",
      "500,000 monthly events",
      "25 team members",
      "Advanced analytics",
      "Priority support",
      "50+ integrations",
      "AI automation",
      "Custom domain",
    ],
    missing: ["SLA guarantee", "Dedicated CSM"],
    cta: "Get Started",
    highlight: true,
    badge: "Most Popular",
  },
  {
    name: "Enterprise",
    monthlyPrice: 199,
    yearlyPrice: 149,
    desc: "For large teams with advanced requirements.",
    features: [
      "Unlimited everything",
      "Unlimited events",
      "Unlimited team members",
      "Custom analytics",
      "Dedicated CSM",
      "All integrations",
      "Advanced AI features",
      "Custom domain",
      "99.99% SLA guarantee",
      "SSO & SAML",
    ],
    missing: [],
    cta: "Contact Sales",
    highlight: false,
    badge: null,
  },
];

export default function Pricing() {
  const [yearly, setYearly] = useState(true);

  return (
    <section id="pricing" className="py-28 relative">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[700px] h-[400px] bg-violet-600/10 rounded-full blur-[120px]" />
      </div>

      <div className="relative max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-fuchsia-500/10 border border-fuchsia-500/20 rounded-full px-4 py-1.5 mb-5">
            <span className="text-fuchsia-400 text-sm font-semibold">✦ Pricing</span>
          </div>
          <h2 className="font-syne text-4xl md:text-5xl font-bold mb-5">
            Simple,{" "}
            <span className="bg-gradient-to-r from-fuchsia-400 to-violet-400 bg-clip-text text-transparent">
              transparent
            </span>{" "}
            pricing
          </h2>
          <p className="text-white/50 text-lg mb-8">
            No hidden fees. No surprises. Cancel anytime.
          </p>

          {/* Toggle */}
          <div className="inline-flex items-center gap-3 bg-white/5 border border-white/10 rounded-full px-2 py-1.5">
            <button
              onClick={() => setYearly(false)}
              className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all ${
                !yearly ? "bg-white text-black" : "text-white/50 hover:text-white"
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setYearly(true)}
              className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all flex items-center gap-2 ${
                yearly ? "bg-white text-black" : "text-white/50 hover:text-white"
              }`}
            >
              Yearly
              <span className="text-[10px] font-bold text-emerald-500 bg-emerald-500/15 rounded-full px-1.5 py-0.5">
                -25%
              </span>
            </button>
          </div>
        </div>

        {/* Plans */}
        <div className="grid md:grid-cols-3 gap-5 items-stretch">
          {plans.map(({ name, monthlyPrice, yearlyPrice, desc, features, missing, cta, highlight, badge }) => (
            <div
              key={name}
              className={`relative rounded-2xl p-7 flex flex-col transition-all duration-300 ${
                highlight
                  ? "bg-gradient-to-b from-violet-600/30 to-indigo-600/20 border-2 border-violet-500/50 shadow-2xl shadow-violet-500/20 scale-105"
                  : "bg-white/[0.03] border border-white/10 hover:border-white/20"
              }`}
            >
              {badge && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                  <span className="px-4 py-1 rounded-full text-xs font-bold bg-gradient-to-r from-violet-500 to-indigo-500 text-white shadow-lg">
                    {badge}
                  </span>
                </div>
              )}

              <div className="mb-6">
                <h3 className="text-lg font-bold text-white mb-1">{name}</h3>
                <p className="text-sm text-white/40">{desc}</p>
              </div>

              <div className="mb-8">
                <div className="flex items-end gap-1">
                  <span className="text-4xl font-bold font-syne text-white">
                    ${yearly ? yearlyPrice : monthlyPrice}
                  </span>
                  <span className="text-white/40 text-sm mb-1.5">/month</span>
                </div>
                {yearly && (
                  <div className="text-xs text-white/30 mt-1">Billed annually (${yearlyPrice * 12}/yr)</div>
                )}
              </div>

              <button
                className={`w-full py-3 rounded-xl font-semibold text-sm transition-all duration-200 mb-7 ${
                  highlight
                    ? "bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white shadow-lg shadow-violet-500/30"
                    : "bg-white/10 hover:bg-white/20 text-white border border-white/10"
                }`}
              >
                {cta}
              </button>

              <div className="space-y-3 flex-1">
                {features.map((f) => (
                  <div key={f} className="flex items-start gap-2.5 text-sm text-white/70">
                    <span className="text-emerald-400 mt-0.5 flex-shrink-0">✓</span>
                    {f}
                  </div>
                ))}
                {missing.map((f) => (
                  <div key={f} className="flex items-start gap-2.5 text-sm text-white/20">
                    <span className="mt-0.5 flex-shrink-0">✕</span>
                    {f}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Money back */}
        <p className="text-center text-sm text-white/30 mt-10">
          🔒 30-day money-back guarantee · No setup fees · Cancel anytime
        </p>
      </div>
    </section>
  );
}
