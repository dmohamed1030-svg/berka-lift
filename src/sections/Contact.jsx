export default function Contact() {
  return (
    <section id="contact" className="border-t border-zinc-200 bg-zinc-50">
      <div className="mx-auto max-w-6xl px-6 py-16">
        <h2 className="text-2xl font-extrabold tracking-tight">Contact</h2>
        <p className="mt-2 max-w-2xl text-zinc-600">
          Devis gratuit sur demande. Intervention dans toute la Belgique.
        </p>

        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm">
            <div className="text-lg font-bold">Berka Lift</div>
            <div className="mt-2 text-sm text-zinc-700">
              Avenue du Diamant 59, 1030 Schaerbeek
            </div>
            <div className="mt-1 text-sm text-zinc-700">TVA: BE 0753.746.517</div>

            <div className="mt-5 grid gap-3">
              <a className="rounded-xl bg-zinc-900 px-5 py-3 text-center font-semibold text-white hover:bg-zinc-800" href="tel:+32486167318">
                📞 0486.167/318
              </a>
              <a className="rounded-xl border border-zinc-300 bg-white px-5 py-3 text-center font-semibold hover:bg-zinc-50" href="mailto:berkalift@gmail.com">
                ✉️ berkalift@gmail.com
              </a>
            </div>
          </div>

          <div className="overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm">
            <iframe
              title="Berka Lift - Google Maps"
              className="h-80 w-full"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              src="https://www.google.com/maps?q=Avenue%20du%20Diamant%2059%201030%20Schaerbeek&output=embed"
            />
          </div>
        </div>
      </div>
    </section>
  );
}