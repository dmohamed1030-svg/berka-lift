const conseils = [
  "Réserver un emplacement de parking.",
  "Réserver des panneaux de stationnement à la commune pour installer l’élévateur / monte-charge.",
  "Si des véhicules occupent l’emplacement réservé : téléphoner à la police 1h à l’avance pour dépanner.",
];

export default function Conseils() {
  return (
    <section id="conseils" className="border-t border-zinc-200 bg-white">
      <div className="mx-auto max-w-6xl px-6 py-16">
        <h2 className="text-2xl font-extrabold tracking-tight">Nos conseils avant votre déménagement</h2>
        <p className="mt-2 max-w-2xl text-zinc-600">
          Pour une intervention rapide et efficace, voici les points importants à préparer.
        </p>

        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {conseils.map((c, i) => (
            <div key={i} className="rounded-2xl border border-zinc-200 p-6 shadow-sm">
              <div className="text-sm font-semibold text-zinc-900">Conseil {i + 1}</div>
              <div className="mt-2 text-sm text-zinc-700">{c}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}