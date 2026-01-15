export default function Footer() {
  return (
    <footer className="border-t border-zinc-200 bg-white">
      <div className="mx-auto max-w-6xl px-6 py-10">
        <div className="flex flex-col gap-2 text-sm text-zinc-600 sm:flex-row sm:items-center sm:justify-between">
          <div>
            © {new Date().getFullYear()} <span className="font-semibold text-zinc-900">Berka Lift</span> — Déménagement / Lift
          </div>
          <div className="flex gap-4">
            <a className="hover:text-zinc-900" href="tel:+32486167318">Appeler</a>
            <a className="hover:text-zinc-900" href="mailto:berkalift@gmail.com">Email</a>
          </div>
        </div>
      </div>
    </footer>
  );
}