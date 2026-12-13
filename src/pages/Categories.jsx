const categories = [
  {
    name: "Electronics",
    description: "Discover gadgets and everyday technology.",
    image: "https://images.unsplash.com/photo-1498049794561-7780e7231661",
  },
  {
    name: "Fashion",
    description: "Find styles that suit your everyday life.",
    image: "https://images.unsplash.com/photo-1483985988355-763728e1935b",
  },
  {
    name: "Home & Living",
    description: "Make your living space feel like home.",
    image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0",
  },
  {
    name: "Beauty",
    description: "Explore beauty and personal care essentials.",
    image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b",
  },
];

function Categories({ onSelectCategory }) {
  return (
    <section id="categories" className="scroll-mt-24 px-6 py-12 sm:py-16">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8">
          <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-emerald-600">
            Explore our collection
          </p>

          <h2 className="text-2xl font-bold text-gray-900 sm:text-3xl">
            Shop by Category
          </h2>

          <p className="mt-2 text-sm leading-6 text-gray-500">
            Find exactly what you're looking for by exploring our categories.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {categories.map((category) => (
            <a
              key={category.name}
              href="#products"
              onClick={() => onSelectCategory(category.name)}
              className="group relative isolate h-64 overflow-hidden rounded-2xl bg-gray-900 shadow-sm"
            >
              <img
                src={category.image}
                alt=""
                loading="lazy"
                className="absolute inset-0 size-full object-cover transition duration-500 group-hover:scale-110"
              />

              <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/20 to-transparent" />

              <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                <h3 className="text-xl font-bold">{category.name}</h3>

                <p className="mt-2 text-sm leading-5 text-gray-200">
                  {category.description}
                </p>

                <span className="mt-4 inline-block text-sm font-semibold text-emerald-300 transition group-hover:text-white">
                  Explore Category →
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Categories;
