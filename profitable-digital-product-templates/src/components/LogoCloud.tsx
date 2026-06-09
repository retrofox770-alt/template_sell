const logos = [
  { name: "Stripe", svg: "💳" },
  { name: "Notion", svg: "📝" },
  { name: "Figma", svg: "🎨" },
  { name: "Slack", svg: "💬" },
  { name: "GitHub", svg: "🐙" },
  { name: "Linear", svg: "📐" },
  { name: "Vercel", svg: "▲" },
  { name: "Supabase", svg: "⚡" },
];

export default function LogoCloud() {
  return (
    <section className="py-16 border-y border-white/5 bg-white/[0.01]">
      <div className="max-w-7xl mx-auto px-6">
        <p className="text-center text-sm text-white/30 uppercase tracking-[0.2em] font-medium mb-10">
          Trusted by teams at world-class companies
        </p>
        <div className="flex flex-wrap items-center justify-center gap-8 md:gap-14">
          {logos.map(({ name, svg }) => (
            <div
              key={name}
              className="flex items-center gap-2.5 text-white/25 hover:text-white/60 transition-colors duration-300 group"
            >
              <span className="text-2xl grayscale group-hover:grayscale-0 transition-all">{svg}</span>
              <span className="font-semibold text-lg tracking-tight">{name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
