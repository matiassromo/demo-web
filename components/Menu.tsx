const categories = [
  {
    name: "Entradas",
    items: [
      { name: "Ceviche de la casa", desc: "Fresco, cítrico, con ají amarillo y maíz tostado", price: "$8" },
      { name: "Bruschetta al horno", desc: "Pan artesanal, tomate, albahaca y aceite de oliva", price: "$6" },
      { name: "Tabla de embutidos", desc: "Selección de quesos, jamón serrano y aceitunas", price: "$12" },
    ],
  },
  {
    name: "Platos principales",
    items: [
      { name: "Filete a la parrilla", desc: "Res angus 250g, puré rústico y chimichurri casero", price: "$22" },
      { name: "Pasta al ragú", desc: "Tagliatelle fresca, ragú de res y parmesano 24 meses", price: "$16" },
      { name: "Pollo al limón y hierbas", desc: "Pechuga tierna, papas asadas y ensalada verde", price: "$14" },
      { name: "Risotto de mariscos", desc: "Arroz cremoso, camarones, vieiras y vino blanco", price: "$18" },
    ],
  },
  {
    name: "Postres",
    items: [
      { name: "Tiramisú clásico", desc: "Mascarpone, espresso y cacao en polvo", price: "$7" },
      { name: "Brownie caliente", desc: "Chocolate belga, helado de vainilla y nueces", price: "$6" },
      { name: "Panna cotta de frutos rojos", desc: "Suave, cremosa, con coulis de frambuesa", price: "$6" },
    ],
  },
  {
    name: "Bebidas",
    items: [
      { name: "Limonada de la casa", desc: "Jengibre, menta y limón natural", price: "$4" },
      { name: "Copa de vino tinto", desc: "Malbec o Cabernet Sauvignon, según temporada", price: "$8" },
      { name: "Cóctel del chef", desc: "Varía cada semana — pregunta al mesero", price: "$9" },
    ],
  },
];

export default function Menu() {
  return (
    <section id="menu" className="py-24 bg-stone-900">
      <div className="max-w-5xl mx-auto px-6">
        <div className="text-center mb-16">
          <p className="text-amber-400 tracking-[0.3em] text-sm font-semibold uppercase mb-3">
            Lo que ofrecemos
          </p>
          <h2 className="font-playfair text-4xl md:text-5xl font-bold">Nuestro Menú</h2>
          <div className="w-16 h-0.5 bg-amber-500 mx-auto mt-5" />
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          {categories.map((cat) => (
            <div key={cat.name}>
              <h3 className="font-playfair text-2xl text-amber-400 mb-6 pb-2 border-b border-stone-700">
                {cat.name}
              </h3>
              <ul className="space-y-5">
                {cat.items.map((item) => (
                  <li key={item.name} className="flex justify-between gap-4">
                    <div>
                      <p className="font-semibold text-white">{item.name}</p>
                      <p className="text-stone-400 text-sm mt-0.5">{item.desc}</p>
                    </div>
                    <span className="text-amber-400 font-semibold whitespace-nowrap">{item.price}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
