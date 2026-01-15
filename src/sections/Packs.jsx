const packs = [
  {
    name: "Pack Confort",
    price: "250€",
    details: "3H • Lift + Camion 20–25m² • 1 à 2 déménageurs",
    extra: "45€ par ½h supplémentaire",
  },
  {
    name: "Pack Confort Plus",
    price: "310€",
    details: "3H • Lift + Camion 20–25m² • 1 à 3 déménageurs",
    extra: "55€ par ½h supplémentaire",
  },
  {
    name: "Pack Berka Lift",
    price: "180€",
    details: "2H • Lift + Camion 20–25m² • 1 à 2 déménageurs",
    extra: "45€ par ½h supplémentaire",
  },
  {
    name: "Pack Berka Lift Deluxe",
    price: "Sur demande",
    details: "4H • Lift + Camion 20–25m² • 1 à 2 déménageurs",
    extra: "45€ par ½h supplémentaire",
  },
];

export default function Packs() {
  return (
    <section id="packs" className="border-t border-zinc-200 bg-zinc-50">
      <div className="mx-auto max-w-6xl px-6 py-16">
        <h2 className="text-2xl font-extrabold tracking-tight">Nos Formules</h2>
        <p className="mt-2 max-w-2xl text-zinc-600">
          Packs adaptés à votre budget. Contactez-nous pour un devis gratuit.
        </p>

        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {packs.map((p) => (
            <div key={p.name} className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm">
              <div className="flex items-center justify-between gap-4">
                <div className="text-lg font-bold">{p.name}</div>
                <div className="rounded-xl bg-yellow-500 px-3 py-1 text-sm font-semibold text-black">
                  {p.price}
                </div>
              </div>
              <div className="mt-2 text-sm text-zinc-700">{p.details}</div>
              <div className="mt-2 text-sm text-zinc-500">{p.extra}</div>
            </div>
          ))}
        </div>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <a
            href="tel:+32486167318"
            className="rounded-xl bg-zinc-900 px-6 py-3 text-center font-semibold text-white hover:bg-zinc-800"
          >
            📞 Appeler 0486.167/318
          </a>
          <a
            href="mailto:berkalift@gmail.com"
            className="rounded-xl border border-zinc-300 bg-white px-6 py-3 text-center font-semibold hover:bg-zinc-50"
          >
            ✉️ Devis gratuit par email
          </a>
        </div>
      </div>
    </section>
  );
}