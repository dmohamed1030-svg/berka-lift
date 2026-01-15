const items = [
  {
    title: "Location de lift (avec opérateur)",
    price: "50€/h",
    desc: "Monte-meuble / élévateur sécurisé, assistance professionnelle, jusqu’au 10e étage.",
  },
  {
    title: "Camion 20m³ avec chauffeur",
    price: "40€/h",
    desc: "Transport sécurisé, idéal pour déménagements et livraisons en Belgique.",
  },
  {
    title: "Homme supplémentaire",
    price: "20€/h",
    desc: "Main forte pour porter, charger, décharger. 10€ par ½h supplémentaire.",
  },
  {
    title: "Vide-maison / International",
    price: "Sur demande",
    desc: "Devis gratuit, solutions adaptées (particuliers & professionnels).",
  },
];

export default function Services() {
  return (
    <section id="services" className="border-t border-zinc-200 bg-white">
      <div className="mx-auto max-w-6xl px-6 py-16">
        <h2 className="text-2xl font-extrabold tracking-tight">Services & Tarifs</h2>
        <p className="mt-2 max-w-2xl text-zinc-600">
          Berka Lift vous accompagne partout en Belgique. Prix clairs, équipe expérimentée, sécurité garantie.
        </p>

        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {items.map((it) => (
            <div key={it.title} className="rounded-2xl border border-zinc-200 p-6 shadow-sm">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="text-lg font-bold">{it.title}</div>
                  <div className="mt-1 text-sm text-zinc-600">{it.desc}</div>
                </div>
                <div className="shrink-0 rounded-xl bg-zinc-900 px-3 py-1 text-sm font-semibold text-white">
                  {it.price}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 rounded-2xl border border-yellow-200 bg-yellow-50 p-6 text-zinc-800">
          <div className="font-bold">Formule lift pas cher</div>
          <div className="mt-1 text-sm">
            Lift + opérateur : <strong>50€/h</strong> & <strong>25€</strong> par ½h supplémentaire.
          </div>
        </div>
      </div>
    </section>
  );
}