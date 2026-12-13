function ProductCard({
  name,
  price,
  image,
  stock,
  id,
  cartItems,
  setCartItems,
  onProductClick,
}) {
  const cartItem = Array.isArray(cartItems)
    ? cartItems.find((item) => item.id === id)
    : undefined;

  const quantity = cartItem ? cartItem.quantity : 0;

  function addToCart() {
    if (
      typeof id !== "number" ||
      typeof name !== "string" ||
      typeof price !== "number" ||
      !Number.isFinite(price) ||
      price < 0
    ) {
      return;
    }

    if (stock <= 0) {
      return;
    }

    setCartItems((currentItems) => {
      const existingItem = currentItems.find((item) => item.id === id);

      if (existingItem && existingItem.quantity >= stock) {
        return currentItems.map((item) =>
          item.id === id ? { ...item, stock } : item,
        );
      }

      if (existingItem) {
        return currentItems.map((item) =>
          item.id === id
            ? { ...item, stock, quantity: item.quantity + 1 }
            : item,
        );
      }

      return [...currentItems, { id, name, price, image, stock, quantity: 1 }];
    });
  }

  return (
    <div className="rounded-xl border border-gray-200 p-5 transition duration-300 hover:-translate-y-1 hover:shadow-lg">
      <div className="flex h-48 items-center justify-center overflow-hidden rounded-lg bg-gray-50">
        <img
          src={image}
          alt={name}
          className="h-full w-full cursor-pointer object-contain p-2 transition-transform duration-200 hover:scale-105"
          onClick={() => onProductClick()}
        />
      </div>
      <h3
        onClick={() => onProductClick()}
        className="mt-4 font-semibold cursor-pointer"
      >
        {name}
      </h3>

      {/* No stocks left*/}
      {stock === 0 && (
        <span className="mt-2 inline-block rounded-full bg-red-100 px-3 py-1 text-xs font-semibold text-red-600">
          Out of Stock
        </span>
      )}

      {/* Total number of stocks left*/}
      {stock > 0 && (
        <p className="mt-2 text-xs px-3 py-1 inline-block font-medium rounded-full bg-gray-100 text-gray-500">
          {stock} {stock === 1 ? "item" : "items"} left
        </p>
      )}

      <p className="mt-2 text-emerald-600 font-bold ">
        ₦{price.toLocaleString()}
      </p>

      <button
        onClick={addToCart}
        disabled={stock === 0}
        className="mt-4 w-full rounded-lg bg-emerald-600 py-2 text-white transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:bg-gray-300 disabled:hover:bg-gray-300"
      >
        Add to Cart ({quantity})
      </button>
    </div>
  );
}

export default ProductCard;
