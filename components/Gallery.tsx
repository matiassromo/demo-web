const photos = [
  {
    url: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=600&q=80",
    alt: "Plato principal del chef",
  },
  {
    url: "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=600&q=80",
    alt: "Desayuno especial",
  },
  {
    url: "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=600&q=80",
    alt: "Ensalada fresca",
  },
  {
    url: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=600&q=80",
    alt: "Pizza artesanal",
  },
  {
    url: "https://images.unsplash.com/photo-1482049016688-2d3e1b311543?w=600&q=80",
    alt: "Cena romántica",
  },
  {
    url: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600&q=80",
    alt: "Ambiente del restaurante",
  },
];

export default function Gallery() {
  return (
    <section id="galeria" className="py-24 bg-stone-900">
      <div className="max-w-5xl mx-auto px-6">
        <div className="text-center mb-16">
          <p className="text-amber-400 tracking-[0.3em] text-sm font-semibold uppercase mb-3">
            Imágenes
          </p>
          <h2 className="font-playfair text-4xl md:text-5xl font-bold">Nuestra Galería</h2>
          <div className="w-16 h-0.5 bg-amber-500 mx-auto mt-5" />
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {photos.map((photo, i) => (
            <div
              key={i}
              className="relative overflow-hidden rounded-xl group aspect-square"
            >
              <img
                src={photo.url}
                alt={photo.alt}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-stone-950/0 group-hover:bg-stone-950/40 transition-colors duration-300" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
