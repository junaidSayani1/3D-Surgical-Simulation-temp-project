type Page = "home" | "demo" | "research";

export function NavBar({
  page,
  onNavigate,
}: {
  page: Page;
  onNavigate: (p: Page) => void;
}) {
  const link = (id: Page, label: string) => (
    <button
      type="button"
      onClick={() => onNavigate(id)}
      className={`rounded-lg px-3 py-2 text-sm font-medium transition ${
        page === id
          ? "bg-clinical-800 text-white shadow-lg shadow-accent-cyan/10"
          : "text-clinical-400 hover:bg-clinical-800/60 hover:text-clinical-200"
      }`}
    >
      {label}
    </button>
  );

  return (
    <header className="fixed left-0 right-0 top-0 z-50 border-b border-clinical-800/80 bg-clinical-950/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 md:px-6">
        <button
          type="button"
          onClick={() => onNavigate("home")}
          className="flex items-center gap-2 text-left"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-accent-cyan/20 to-accent-teal/10 ring-1 ring-accent-cyan/30">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" className="text-accent-cyan">
              <path
                d="M12 3v18M6 9h12M6 15h12"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          </span>
          <span>
            <span className="block font-display text-lg leading-tight text-white">SurgiSynth</span>
            <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-accent-teal/90">
              VR Training
            </span>
          </span>
        </button>
        <nav className="flex items-center gap-1">
          {link("home", "Product")}
          {link("demo", "Live demo")}
          {link("research", "Thesis stack")}
        </nav>
      </div>
    </header>
  );
}
