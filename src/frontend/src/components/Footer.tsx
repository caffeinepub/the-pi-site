export default function Footer() {
  const year = new Date().getFullYear();
  const utm = `https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`;

  return (
    <footer className="sidebar-bg mt-auto">
      <div className="px-6 md:px-10 py-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-3">
              <span className="text-3xl font-black text-primary">π</span>
              <span className="text-white font-bold text-xl">The Pi Site</span>
            </div>
            <p className="text-white/40 text-sm leading-relaxed max-w-xs">
              Celebrating mathematical π, Raspberry Pi computers, and the
              wonderful world of pie.
            </p>
            <div className="mt-4 flex items-center gap-2">
              <div className="h-1 w-8 bg-primary rounded-full" />
              <span className="text-white/30 text-xs font-mono">
                3.14159...
              </span>
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-white/60 text-xs font-semibold uppercase tracking-widest mb-3">
              Sections
            </h4>
            <ul className="space-y-2">
              {[
                ["#about", "About Pi"],
                ["#piday", "Pi Day"],
                ["#raspberry", "Raspberry Pi"],
                ["#art", "Pi Art"],
              ].map(([href, label]) => (
                <li key={href}>
                  <a
                    href={href}
                    className="text-white/40 hover:text-white text-sm transition-colors"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-white/60 text-xs font-semibold uppercase tracking-widest mb-3">
              More
            </h4>
            <ul className="space-y-2">
              {[
                ["#explorer", "Pi Explorer"],
                ["#montecarlo", "Simulation"],
                ["#games", "Games"],
              ].map(([href, label]) => (
                <li key={href}>
                  <a
                    href={href}
                    className="text-white/40 hover:text-white text-sm transition-colors"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Newsletter */}
        <div className="border-t border-sidebar-border pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-white/40 text-sm text-center md:text-left">
            © {year}. Built with ❤️ using{" "}
            <a
              href={utm}
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:text-primary/80 transition-colors"
            >
              caffeine.ai
            </a>
          </div>
          <div className="flex gap-2">
            <input
              data-ocid="footer.newsletter_input"
              type="email"
              placeholder="Subscribe to π updates"
              className="bg-white/8 border border-sidebar-border rounded-full px-4 py-2 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-primary/40 w-52"
            />
            <button
              type="button"
              data-ocid="footer.subscribe_button"
              className="bg-primary hover:bg-primary/90 text-white text-sm font-semibold px-4 py-2 rounded-full transition-all hover:shadow-orange"
            >
              Subscribe
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
