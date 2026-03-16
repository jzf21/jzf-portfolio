const navLinks = [
  { label: "Home", href: "#hero" },
  { label: "Projects", href: "#projects" },
  { label: "About Me", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

export default function TopNav() {
  return (
    <nav className="bg-surface border-b border-border px-6 h-[52px] flex items-center justify-between shadow-[0_1px_3px_rgba(0,0,0,0.06)] sticky top-0 z-50">
      <div className="flex gap-7 text-sm font-medium text-text-secondary max-md:hidden">
        {navLinks.map((link) => (
          <a
            key={link.href}
            href={link.href}
            className="hover:text-text-primary transition-colors"
          >
            {link.label}
          </a>
        ))}
      </div>

      <div className="flex items-center gap-4 text-sm">
        {/* Search icon - decorative */}
        <div className="w-8 h-8 rounded-full bg-surface-hover flex items-center justify-center cursor-default max-md:hidden">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-text-muted">
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.3-4.3" />
          </svg>
        </div>

        {/* Bell icon - decorative */}
        <div className="w-8 h-8 rounded-full bg-surface-hover flex items-center justify-center cursor-default max-md:hidden">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-text-muted">
            <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" />
            <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0" />
          </svg>
        </div>

        {/* Notification badge - decorative */}
        <span className="bg-[#e94560] text-white text-[10px] px-1.5 py-0.5 rounded-full font-bold max-md:hidden">
          1
        </span>

        {/* Hire Me button */}
        <a
          href="#contact"
          className="bg-accent text-white px-5 py-2 rounded-lg font-semibold text-sm shadow-[0_2px_8px_var(--accent-shadow)] hover:brightness-110 transition"
        >
          Hire Me
        </a>

        {/* Avatar - decorative */}
        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#667eea] to-[#764ba2] flex items-center justify-center text-white text-xs font-bold max-md:hidden">
          JN
        </div>
      </div>
    </nav>
  );
}
