import { useState } from "react";

const faqs = [
  {
    q: "Is there a free trial?",
    a: "Yes! Every plan comes with a 14-day free trial — no credit card required. You get full access to all features so you can properly evaluate if NexaFlow is the right fit for your team.",
  },
  {
    q: "Can I change my plan later?",
    a: "Absolutely. You can upgrade or downgrade your plan at any time. When you upgrade, you'll get immediate access to the new features. When you downgrade, changes take effect at the start of your next billing cycle.",
  },
  {
    q: "How does the per-seat pricing work?",
    a: "Our pricing is per-team, not per-seat. You pay a flat rate for your entire team up to the member limit of your plan. No surprise charges for adding a new team member.",
  },
  {
    q: "What integrations are supported?",
    a: "We natively support 500+ integrations including Stripe, Slack, GitHub, GitLab, Jira, Notion, Figma, Salesforce, HubSpot, Intercom, and more. We also have a fully-documented REST API and webhooks for custom integrations.",
  },
  {
    q: "How secure is my data?",
    a: "We take security extremely seriously. NexaFlow is SOC 2 Type II certified, GDPR compliant, and HIPAA ready. All data is encrypted at rest (AES-256) and in transit (TLS 1.3). We also offer optional data residency in the EU.",
  },
  {
    q: "Do you offer refunds?",
    a: "Yes, we offer a 30-day money-back guarantee. If you're not satisfied for any reason within the first 30 days, we'll issue a full refund — no questions asked.",
  },
  {
    q: "Can I export my data?",
    a: "Of course. You own your data. You can export all your data at any time in multiple formats (JSON, CSV, Parquet). If you decide to leave, we'll help you migrate to whatever system you're moving to.",
  },
  {
    q: "What's the uptime SLA?",
    a: "We guarantee 99.9% uptime on all plans and 99.99% uptime on Enterprise. Our infrastructure runs on multi-region cloud with automatic failover, and we publish real-time status at status.nexaflow.io.",
  },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="py-28 relative">
      <div className="max-w-3xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 bg-cyan-500/10 border border-cyan-500/20 rounded-full px-4 py-1.5 mb-5">
            <span className="text-cyan-400 text-sm font-semibold">✦ FAQ</span>
          </div>
          <h2 className="font-syne text-4xl md:text-5xl font-bold mb-4">
            Got{" "}
            <span className="bg-gradient-to-r from-cyan-400 to-indigo-400 bg-clip-text text-transparent">
              questions?
            </span>
          </h2>
          <p className="text-white/50 text-lg">
            Everything you need to know about NexaFlow.
          </p>
        </div>

        {/* Accordion */}
        <div className="space-y-3">
          {faqs.map(({ q, a }, i) => (
            <div
              key={i}
              className={`rounded-xl border transition-all duration-300 overflow-hidden ${
                open === i
                  ? "border-violet-500/30 bg-violet-500/5"
                  : "border-white/10 bg-white/[0.02] hover:border-white/20"
              }`}
            >
              <button
                className="w-full flex items-center justify-between px-6 py-5 text-left"
                onClick={() => setOpen(open === i ? null : i)}
              >
                <span className="font-semibold text-white text-sm md:text-base pr-4">{q}</span>
                <span
                  className={`flex-shrink-0 w-6 h-6 rounded-full border flex items-center justify-center transition-all duration-300 ${
                    open === i
                      ? "border-violet-500 bg-violet-500 rotate-45"
                      : "border-white/20 bg-white/5"
                  }`}
                >
                  <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                    <path d="M5 1V9M1 5H9" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
                  </svg>
                </span>
              </button>
              {open === i && (
                <div className="px-6 pb-5">
                  <p className="text-sm text-white/55 leading-relaxed">{a}</p>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Support note */}
        <div className="mt-10 text-center">
          <p className="text-sm text-white/40">
            Still have questions?{" "}
            <button className="text-violet-400 hover:text-violet-300 font-medium transition-colors">
              Chat with our team →
            </button>
          </p>
        </div>
      </div>
    </section>
  );
}
