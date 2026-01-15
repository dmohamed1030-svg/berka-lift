import { motion } from "framer-motion";

const images = [
  { src: "/images/lift.jpg", alt: "Lift Berka Lift" },
  { src: "/images/chantier.jpg", alt: "Intervention lift" },
  { src: "/images/camion.jpg", alt: "Camion 20m³" },
];

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-white">
      {/* fond animé */}
      <motion.div
        className="pointer-events-none absolute -top-32 -left-32 h-96 w-96 rounded-full bg-yellow-300/40 blur-3xl"
        animate={{ x: [0, 40, 0], y: [0, 30, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="pointer-events-none absolute -bottom-40 -right-40 h-[28rem] w-[28rem] rounded-full bg-zinc-200/70 blur-3xl"
        animate={{ x: [0, -35, 0], y: [0, -25, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="mx-auto max-w-6xl px-6 py-16 md:py-20">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          {/* Texte */}
          <div>
            <motion.p
              className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white/70 px-4 py-2 text-sm font-medium text-zinc-700 backdrop-blur"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              🇧🇪 Belgique • Lift & déménagement • Devis gratuit
            </motion.p>

            <motion.h1
              className="mt-5 text-4xl font-extrabold tracking-tight text-zinc-900 md:text-5xl"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
            >
              Berka Lift<span className="text-yellow-500">.</span>
              <br />
              Déménagement & Lift en Belgique
            </motion.h1>

            <motion.p
              className="mt-4 max-w-xl text-lg text-zinc-600"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
            >
              Location de lift avec opérateur dès <strong>50€/h</strong>. Camion 20m³ avec chauffeur
              dès <strong>40€/h</strong>. Vide-maison / Transport international sur demande.
            </motion.p>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <a
                href="tel:+32486167318"
                className="inline-flex items-center justify-center rounded-xl bg-zinc-900 px-6 py-3 font-semibold text-white shadow-sm transition hover:bg-zinc-800"
              >
                📞 Appeler 0486.167/318
              </a>

              <a
                href="mailto:berkalift@gmail.com"
                className="inline-flex items-center justify-center rounded-xl border border-zinc-300 bg-white px-6 py-3 font-semibold text-zinc-900 shadow-sm transition hover:bg-zinc-50"
              >
                ✉️ Demander un devis
              </a>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-3 text-sm text-zinc-700 sm:grid-cols-3">
              <div className="rounded-xl border border-zinc-200 bg-white/70 p-3 backdrop-blur">
                <div className="font-semibold">Lift</div>
                <div className="text-zinc-600">50€/h</div>
              </div>
              <div className="rounded-xl border border-zinc-200 bg-white/70 p-3 backdrop-blur">
                <div className="font-semibold">Camion 20m³</div>
                <div className="text-zinc-600">40€/h</div>
              </div>
              <div className="rounded-xl border border-zinc-200 bg-white/70 p-3 backdrop-blur">
                <div className="font-semibold">Homme en +</div>
                <div className="text-zinc-600">20€/h</div>
              </div>
            </div>
          </div>

          {/* Galerie */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.15 }}
          >
            <div className="rounded-3xl border border-zinc-200 bg-white/70 p-6 shadow-sm backdrop-blur">
              <div className="text-sm font-semibold text-zinc-700">
                Avenue du Diamant 59 • 1030 Schaerbeek
              </div>
              <div className="mt-2 text-sm text-zinc-600">TVA: BE 0753.746.517</div>

              <div className="mt-5 grid gap-3">
                {images.map((img) => (
                  <div key={img.src} className="overflow-hidden rounded-2xl border border-zinc-200">
                    <img
                      src={img.src}
                      alt={img.alt}
                      className="h-44 w-full object-cover"
                      onError={(e) => (e.currentTarget.style.display = "none")}
                    />
                  </div>
                ))}
              </div>

              <div className="mt-5 rounded-xl bg-zinc-900/5 p-4 text-sm text-zinc-700">
                <span className="font-semibold">Conseil :</span> pense à réserver une place + panneaux de stationnement
                à la commune pour installer l’élévateur.
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}