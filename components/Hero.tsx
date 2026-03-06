export default function Hero() {
  return (
    <section
      id="inicio"
      className="relative min-h-screen flex items-center justify-center text-center overflow-hidden"
    >
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1600&q=80')",
        }}
      />
      {/* Overlay */}
      <div className="absolute inset-0 bg-stone-950/70" />

      <div className="relative z-10 px-6 max-w-3xl mx-auto">
        <p className="text-amber-400 tracking-[0.3em] text-sm font-semibold uppercase mb-4">
          Bienvenido a
        </p>
        <h1 className="font-playfair text-5xl md:text-7xl font-bold leading-tight mb-6">
          La Mesa Buena
        </h1>
        <p className="text-stone-300 text-lg md:text-xl mb-10 max-w-xl mx-auto">
          Sabores auténticos, ingredientes frescos y una experiencia que no
          olvidarás. Ven y disfruta con quienes más quieres.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="#menu"
            className="bg-amber-500 hover:bg-amber-400 text-stone-950 font-semibold px-8 py-3 rounded-full transition-colors text-sm tracking-wide"
          >
            Ver menú
          </a>
          <a
            href="#contacto"
            className="border border-amber-500 text-amber-400 hover:bg-amber-500 hover:text-stone-950 font-semibold px-8 py-3 rounded-full transition-colors text-sm tracking-wide"
          >
            Reservar mesa
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <svg className="w-6 h-6 text-amber-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </div>
    </section>
  );
}
