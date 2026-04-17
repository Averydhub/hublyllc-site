export default function Nav() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4 bg-black/80 backdrop-blur-sm border-b border-white/15">
      <a href="#home" className="font-display text-lg font-semibold tracking-tight text-white">
        Avery Hubert
      </a>
      <div className="flex items-center gap-6">
        <a href="/quiz" className="text-sm font-medium text-white/65 hover:text-white transition-colors">
          Quiz
        </a>
        <a href="#resources" className="text-sm font-medium text-white/65 hover:text-white transition-colors">
          Resources
        </a>
        <a
          href="https://tryconverso.com/download"
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm font-medium text-white/65 hover:text-white transition-colors"
        >
          App
        </a>
        <a
          href="https://www.instagram.com/notaveryhubert/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Instagram"
          className="text-white/65 hover:text-white transition-colors"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
            <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
            <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
          </svg>
        </a>
        <a
          href="https://www.tiktok.com/@notaveryhubert"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="TikTok"
          className="text-white/65 hover:text-white transition-colors"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
            <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.88a8.19 8.19 0 0 0 4.79 1.52V7.01a4.85 4.85 0 0 1-1.02-.32z" />
          </svg>
        </a>
      </div>
    </nav>
  );
}
