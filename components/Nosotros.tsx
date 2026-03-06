const stats = [
  { value: '15+', label: 'Años de experiencia' },
  { value: '50K+', label: 'Clientes satisfechos' },
  { value: '120+', label: 'Platos en carta' },
  { value: '4.9★', label: 'Calificación promedio' },
]

export default function Nosotros() {
  return (
    <section id="nosotros" className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-16 items-center mb-20">
          {/* Image */}
          <div className="relative">
            <div className="rounded-2xl overflow-hidden aspect-[4/3]">
              <img
                src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80"
                alt="Nuestro restaurante"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 bg-amber-500 text-white p-6 rounded-2xl shadow-xl">
              <p className="text-4xl font-bold">15</p>
              <p className="text-sm font-medium leading-snug">años de<br />pasión</p>
            </div>
          </div>

          {/* Text */}
          <div>
            <p className="text-amber-500 font-medium tracking-widest uppercase text-sm mb-3">Quiénes Somos</p>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Una historia de <span className="text-amber-500">sabor</span> y pasión
            </h2>
            <p className="text-gray-600 leading-relaxed mb-4">
              Fundado en 2010, El Gran Sabor nació del sueño de crear un espacio donde la gastronomía de calidad
              se encuentre con la calidez del hogar. Cada plato que servimos cuenta una historia, elaborada con
              ingredientes frescos y técnicas que honran la tradición.
            </p>
            <p className="text-gray-600 leading-relaxed mb-8">
              Nuestro chef ejecutivo, con formación en Europa y más de 20 años de experiencia, lidera un equipo
              comprometido con brindarle una experiencia gastronómica inigualable en cada visita.
            </p>
            <a
              href="#contacto"
              className="inline-block bg-gray-900 text-white px-8 py-4 rounded-full font-semibold hover:bg-gray-700 transition-colors"
            >
              Reserva tu mesa
            </a>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((stat, i) => (
            <div key={i} className="text-center p-6 bg-gray-50 rounded-2xl">
              <p className="text-4xl font-bold text-amber-500 mb-2">{stat.value}</p>
              <p className="text-gray-600 text-sm">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
