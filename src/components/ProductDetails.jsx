import { useState } from "react";
import Button from "./Button";

function ProductDetails({ product, onClose, setCartItems, cartItems }) {
  const [message, setMessage] = useState("");

  const cartItem = cartItems.find((item) => item.id === product.id);

  const quantityInCart = cartItem ? cartItem.quantity : 0;

  function onAddToCart() {
    if (product.stock <= 0) {
      setMessage("Sorry, this product is out of stock.");
      return;
    }

    const existingItem = cartItems.find((item) => item.id === product.id);

    if (existingItem && existingItem.quantity >= product.stock) {
      setMessage("You've reached the available stock limit.");
      return;
    }

    setCartItems((currentItems) => {
      const existing = currentItems.find((item) => item.id === product.id);

      if (existing) {
        if (existing.quantity >= product.stock) {
          return currentItems;
        }

        return currentItems.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        );
      }

      return [...currentItems, { ...product, quantity: 1 }];
    });

    setMessage(`${product.name} added to cart!`);
  }

  return (
    <section className="mx-auto max-w-5xl px-6 py-10">
      <button
        onClick={onClose}
        className="mb-6 cursor-pointer text-sm font-medium text-emerald-600 hover:text-emerald-700"
      >
        ← Back to Shop
      </button>

      <div className="grid items-center gap-8 md:grid-cols-2">
        {/* Product Image */}
        <div className="flex h-80 items-center justify-center overflow-hidden rounded-xl bg-gray-50 p-6">
          <img
            src={product.image}
            alt={product.name}
            className="h-full w-full object-contain"
          />
        </div>

        {/* Product Information */}
        <div>
          <p className="text-sm font-medium text-gray-500">
            {product.category}
          </p>

          <h2 className="mt-2 text-3xl font-bold text-gray-900">
            {product.name}
          </h2>

          <p className="mt-4 text-2xl font-bold text-emerald-600">
            ₦{product.price.toLocaleString()}
          </p>

          <p className="mt-4 leading-7 text-gray-600">{product.description}</p>

          {/* Stock Information */}
          {product.stock > 0 ? (
            <p className="mt-5 text-sm font-medium text-emerald-600">
              {product.stock} {product.stock === 1 ? "item" : "items"} available
            </p>
          ) : (
            <p className="mt-5 text-sm font-semibold text-red-600">
              Out of Stock
            </p>
          )}

          {quantityInCart > 0 && (
            <p className="mt-2 text-sm font-medium text-gray-600">
              Already in your cart: {quantityInCart}
              {quantityInCart === 1 ? " item" : " items"}
            </p>
          )}

          {/* Feedback Message */}
          {message && (
            <p className="mt-4 text-sm font-medium text-emerald-600">
              {message}
            </p>
          )}

          {/* Add to Cart */}
          {product.stock > 0 && (
            <Button onClick={onAddToCart}>Add to Cart</Button>
          )}
        </div>
      </div>
    </section>
  );
}

export default ProductDetails;
