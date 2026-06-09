const footerLinks = {
  Product: ["Features", "Pricing", "Changelog", "Roadmap", "Status"],
  Company: ["About", "Blog", "Careers", "Press", "Partners"],
  Resources: ["Documentation", "API Reference", "Tutorials", "Community", "Support"],
  Legal: ["Privacy Policy", "Terms of Service", "Cookie Policy", "GDPR", "Security"],
};

const socials = [
  { name: "X / Twitter", icon: "𝕏" },
  { name: "GitHub", icon: "⌘" },
  { name: "LinkedIn", icon: "in" },
  { name: "Discord", icon: "💬" },
];

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-white/[0.01]">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-2 md:grid-cols-6 gap-8 mb-16">
          {/* Brand */}
          <div className="col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-500 to-indigo-600 flex items-center justify-center shadow-lg shadow-violet-500/30">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M8 2L14 5.5V10.5L8 14L2 10.5V5.5L8 2Z" fill="white" fillOpacity="0.9" />
                  <path d="M8 2L14 5.5L8 9L2 5.5L8 2Z" fill="white" />
                </svg>
              </div>
              <span className="font-syne text-xl font-bold">NexaFlow</span>
            </div>
            <p className="text-sm text-white/40 leading-relaxed max-w-xs mb-6">
              The all-in-one platform for teams who want to build and ship faster than the competition.
            </p>
            {/* Socials */}
            <div className="flex gap-3">
              {socials.map(({ name, icon }) => (
                <button
                  key={name}
                  aria-label={name}
                  className="w-9 h-9 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-sm font-bold text-white/50 hover:text-white hover:bg-white/10 hover:border-white/20 transition-all"
                >
                  {icon}
                </button>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="text-xs font-bold text-white/50 uppercase tracking-widest mb-4">{category}</h4>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link}>
                    <button className="text-sm text-white/40 hover:text-white transition-colors">
                      {link}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-white/30">
            © {new Date().getFullYear()} NexaFlow, Inc. All rights reserved.
          </p>
          <div className="flex items-center gap-2 text-sm text-white/30">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            All systems operational
          </div>
          <div className="flex gap-4 text-sm text-white/30">
            <button className="hover:text-white transition-colors">Privacy</button>
            <button className="hover:text-white transition-colors">Terms</button>
            <button className="hover:text-white transition-colors">Cookies</button>
          </div>
        </div>
      </div>
    </footer>
  );
}
