export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-zinc-200 bg-white/80 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-3">
        <a href="#top" className="flex items-center gap-3">
          <img
            src="/images/logo.png"
            alt="Berka Lift"
            className="h-10 w-10 rounded-xl object-contain"
            onError={(e) => (e.currentTarget.style.display = "none")}
          />
          <div className="leading-tight">
            <div className="text-base font-extrabold tracking-tight">
              Berka<span className="text-yellow-500">Lift</span>
            </div>
            <div className="text-xs text-zinc-600">Déménagement / Lift</div>
          </div>
        </a>

        <nav className="hidden items-center gap-5 text-sm font-medium text-zinc-700 md:flex">
          <a className="hover:text-zinc-900" href="#services">Services</a>
          <a className="hover:text-zinc-900" href="#packs">Packs</a>
          <a className="hover:text-zinc-900" href="#conseils">Conseils</a>
          <a className="hover:text-zinc-900" href="#contact">Contact</a>
        </nav>

        <div className="flex items-center gap-2">
          <a
            href="tel:+32486167318"
            className="rounded-xl bg-zinc-900 px-4 py-2 text-sm font-semibold text-white hover:bg-zinc-800"
          >
            Appeler
          </a>
        </div>
      </div>
    </header>
  );
}