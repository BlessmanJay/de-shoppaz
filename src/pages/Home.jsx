import { useState } from "react";
import ProductCard from "../components/ProductCard";
import { products } from "../data/products";
import Categories from "./Categories";

function Home({ cartItems, setCartItems, onProductClick }) {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [sortOrder, setSortOrder] = useState("default");

  // Filtered Products(Current)
  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.name
      .toLowerCase()
      .includes(searchTerm.toLowerCase());

    const matchesCategory =
      selectedCategory === "All" || product.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  // Sort Products by Price
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortOrder === "price-low-high") {
      return a.price - b.price;
    }

    if (sortOrder === "price-high-low") {
      return b.price - a.price;
    }

    return 0;
  });

  return (
    <main>
      <section className="grid items-center gap-10 bg-emerald-50 px-6 py-16 md:grid-cols-2 md:px-12 lg:px-20">
        <div>
          <p className="mb-3 font-semibold uppercase tracking-wider text-emerald-600">
            Welcome to De Shoppaz
          </p>

          <h2 className="max-w-xl text-4xl leading-tight font-bold text-gray-900 sm:text-5xl">
            Everything You Need, All in One Place.
          </h2>

          <p className="mt-5 max-w-lg leading-relaxed text-gray-600">
            Discover quality products across electronics, fashion, home
            essentials and more. Enjoy a convenient shopping experience with De
            Shoppaz.
          </p>

          <a
            href="#products"
            className="mt-7 inline-block rounded-lg bg-emerald-600 px-7 py-3 font-semibold text-white transition hover:bg-emerald-700"
          >
            Shop Now
          </a>
        </div>

        <div className="flex min-h-64 items-center justify-center rounded-2xl bg-emerald-100 p-8">
          <img
            src="https://images.unsplash.com/photo-1441986300917-64674bd600d8"
            alt="Modern retail shopping store"
            className="h-64 w-full rounded-xl object-cover"
          />
        </div>
      </section>

      <Categories onSelectCategory={setSelectedCategory} />

      <section id="products" className="px-6 py-10">
        <div className="mb-6">
          <h2 className="text-2xl font-bold">Featured Products</h2>
          <p className="mt-2 text-sm text-gray-500">
            Explore our collection and find what you need.
          </p>
        </div>

        {/* Search and Filter Controls */}
        <div id="categories" className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {/* Search */}
          <input
            type="text"
            placeholder="Search products..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-emerald-500"
          />

          {/* Category Filter */}
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-emerald-500"
          >
            <option value="All">All Categories</option>
            <option value="Electronics">Electronics</option>
            <option value="Fashion">Fashion</option>
            <option value="Home & Living">Home & Living</option>
            <option value="Beauty">Beauty</option>
          </select>

          {/* Sorting */}
          <select
            value={sortOrder}
            onChange={(e) => setSortOrder(e.target.value)}
            className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-emerald-500"
          >
            <option value="default">Sort by: Default</option>
            <option value="price-low-high">Price: Low to High</option>
            <option value="price-high-low">Price: High to Low</option>
          </select>
        </div>

        {/* Reset Filters */}
        {(searchTerm ||
          selectedCategory !== "All" ||
          sortOrder !== "default") && (
          <button
            onClick={() => {
              setSearchTerm("");
              setSelectedCategory("All");
              setSortOrder("default");
            }}
            className="mt-4 cursor-pointer text-sm font-medium text-emerald-600 hover:text-emerald-700"
          >
            Reset Filters
          </button>
        )}

        {/* Product Count */}
        <p className="mt-6 text-sm text-gray-500">
          {sortedProducts.length}{" "}
          {sortedProducts.length === 1 ? "product" : "products"} found
        </p>

        {/* Product Grid */}
        <div className="mt-4 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {sortedProducts.length > 0 ? (
            sortedProducts.map((product) => (
              <ProductCard
                key={product.id}
                id={product.id}
                name={product.name}
                price={product.price}
                stock={product.stock}
                image={product.image}
                description={product.description}
                cartItems={cartItems}
                onProductClick={() => onProductClick(product)}
                setCartItems={setCartItems}
              />
            ))
          ) : (
            <p className="col-span-full py-8 text-center text-gray-500">
              No products found. Try another search.
            </p>
          )}
        </div>
      </section>
    </main>
  );
}

export default Home;
