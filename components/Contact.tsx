"use client";

export default function Contact() {
  const info = [
    {
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      ),
      label: "Dirección",
      value: "Av. Principal 123, Centro",
    },
    {
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      label: "Horario",
      value: "Lun–Vie 12:00–23:00 | Sáb–Dom 12:00–24:00",
    },
    {
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
        </svg>
      ),
      label: "Teléfono",
      value: "+1 (555) 123-4567",
    },
  ];

  return (
    <section id="contacto" className="py-24 bg-stone-950">
      <div className="max-w-5xl mx-auto px-6">
        <div className="text-center mb-16">
          <p className="text-amber-400 tracking-[0.3em] text-sm font-semibold uppercase mb-3">
            Hablemos
          </p>
          <h2 className="font-playfair text-4xl md:text-5xl font-bold">Reserva tu Mesa</h2>
          <div className="w-16 h-0.5 bg-amber-500 mx-auto mt-5" />
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Info */}
          <div className="space-y-6">
            <p className="text-stone-400 leading-relaxed">
              ¿Celebrando algo especial? ¿Cena de negocios? ¿O simplemente
              quieres disfrutar una buena comida? Escríbenos y con gusto te
              reservamos la mejor mesa.
            </p>

            <ul className="space-y-4">
              {info.map((item) => (
                <li key={item.label} className="flex items-start gap-4">
                  <div className="mt-0.5 text-amber-400">{item.icon}</div>
                  <div>
                    <p className="text-sm text-stone-500 font-medium">{item.label}</p>
                    <p className="text-white">{item.value}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* Form */}
          <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
            <div className="grid sm:grid-cols-2 gap-4">
              <input
                type="text"
                placeholder="Tu nombre"
                className="bg-stone-900 border border-stone-800 rounded-xl px-4 py-3 text-white placeholder-stone-500 focus:outline-none focus:border-amber-500 transition-colors"
              />
              <input
                type="tel"
                placeholder="Teléfono"
                className="bg-stone-900 border border-stone-800 rounded-xl px-4 py-3 text-white placeholder-stone-500 focus:outline-none focus:border-amber-500 transition-colors"
              />
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              <input
                type="date"
                className="bg-stone-900 border border-stone-800 rounded-xl px-4 py-3 text-stone-400 focus:outline-none focus:border-amber-500 transition-colors"
              />
              <select className="bg-stone-900 border border-stone-800 rounded-xl px-4 py-3 text-stone-400 focus:outline-none focus:border-amber-500 transition-colors">
                <option>1–2 personas</option>
                <option>3–4 personas</option>
                <option>5–6 personas</option>
                <option>7+ personas</option>
              </select>
            </div>
            <textarea
              rows={4}
              placeholder="¿Alguna petición especial? Cuéntanos..."
              className="w-full bg-stone-900 border border-stone-800 rounded-xl px-4 py-3 text-white placeholder-stone-500 focus:outline-none focus:border-amber-500 transition-colors resize-none"
            />
            <button
              type="submit"
              className="w-full bg-amber-500 hover:bg-amber-400 text-stone-950 font-semibold py-3 rounded-xl transition-colors"
            >
              Enviar reserva
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
