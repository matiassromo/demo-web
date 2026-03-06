export default function About() {
  const stats = [
    { value: "12+", label: "Años de experiencia" },
    { value: "3k+", label: "Clientes satisfechos" },
    { value: "40+", label: "Platos en carta" },
    { value: "5★", label: "Calificación promedio" },
  ];

  return (
    <section id="nosotros" className="py-24 bg-stone-950">
      <div className="max-w-5xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Image */}
          <div className="relative">
            <div
              className="rounded-2xl overflow-hidden h-96 bg-cover bg-center"
              style={{
                backgroundImage:
                  "url('https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800&q=80')",
              }}
            />
            <div className="absolute -bottom-5 -right-5 bg-amber-500 text-stone-950 rounded-xl px-6 py-4 shadow-xl">
              <p className="font-playfair text-3xl font-bold">12+</p>
              <p className="text-sm font-semibold">Años sirviendo</p>
            </div>
          </div>

          {/* Text */}
          <div>
            <p className="text-amber-400 tracking-[0.3em] text-sm font-semibold uppercase mb-3">
              Nuestra historia
            </p>
            <h2 className="font-playfair text-4xl md:text-5xl font-bold mb-6 leading-tight">
              Cocina con alma, servicio con corazón
            </h2>
            <p className="text-stone-400 mb-4 leading-relaxed">
              Nacimos de la pasión por la buena mesa y el deseo de compartir
              sabores honestos. Cada plato que sale de nuestra cocina lleva el
              cuidado de ingredientes frescos, recetas perfeccionadas con el
              tiempo y el amor de nuestro equipo.
            </p>
            <p className="text-stone-400 mb-8 leading-relaxed">
              No importa si es una cena romántica, un almuerzo familiar o una
              reunión de amigos — en La Mesa Buena siempre hay un lugar para ti.
            </p>

            <div className="grid grid-cols-2 gap-6">
              {stats.map((s) => (
                <div key={s.label} className="bg-stone-900 rounded-xl p-4 text-center">
                  <p className="font-playfair text-3xl font-bold text-amber-400">{s.value}</p>
                  <p className="text-stone-400 text-sm mt-1">{s.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
