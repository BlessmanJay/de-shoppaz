import { useState, useEffect, useRef } from "react";
import {
  ShoppingBagIcon,
  TrashIcon,
  XMarkIcon,
} from "@heroicons/react/24/outline";

function Cart({
  cartItems,
  cartMessage,
  removeFromCart,
  updateQuantity,
  isOpen,
  isCheckoutOpen,
  onClose,
  onCloseToCheckout,
  onCheckout,
}) {
  const [itemToRemove, setItemToRemove] = useState(null);

  const modalRef = useRef(null);
  const cancelButtonRef = useRef(null);
  const removeButtonRef = useRef(null);
  const removeTriggerRef = useRef(null);

  const total = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );

  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  // Confirm item removal
  const handleRemoveItem = () => {
    if (!itemToRemove) return;

    removeFromCart(itemToRemove.id);
    setItemToRemove(null);
  };

  useEffect(() => {
    if (!itemToRemove) {
      removeTriggerRef.current?.focus();
      return;
    }

    // Move focus into the modal when it opens.
    cancelButtonRef.current?.focus();

    function handleKeyDown(event) {
      if (event.key === "Escape") {
        setItemToRemove(null);
        return;
      }

      if (event.key === "Tab") {
        const firstButton = cancelButtonRef.current;
        const lastButton = removeButtonRef.current;

        if (event.shiftKey && document.activeElement === firstButton) {
          event.preventDefault();
          lastButton?.focus();
        } else if (!event.shiftKey && document.activeElement === lastButton) {
          event.preventDefault();
          firstButton?.focus();
        } else if (!modalRef.current?.contains(document.activeElement)) {
          event.preventDefault();
          firstButton?.focus();
        }
      }
    }

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [itemToRemove]);

  return (
    <>
      {/* Gray Backdrop */}
      <div
        aria-hidden="true"
        className={`fixed inset-0 z-40 bg-black/40 transition-opacity duration-300 ${
          isOpen ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
        onClick={onClose}
      />

      <section
        aria-label="Shopping cart"
        aria-hidden={!isOpen}
        inert={!isOpen}
        className={`fixed inset-y-0 right-0 z-50 w-full max-w-lg overflow-y-auto bg-white px-6 py-8 shadow-2xl transition-transform duration-300 ease-in-out ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-2xl font-bold">
            Your Shopping Cart ({totalItems}{" "}
            {totalItems === 1 || totalItems === 0 ? "item" : "items"})
          </h2>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close shopping cart"
            className="rounded-full p-2 text-gray-500 transition hover:bg-gray-100 hover:text-gray-900"
          >
            <XMarkIcon className="size-6" />
          </button>
        </div>

        {/* Display cart message */}
        {cartMessage && (
          <p className="my-3 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-600">
            {cartMessage}
          </p>
        )}

        {isCheckoutOpen && (
          <button
            onClick={onCloseToCheckout}
            className="mb-6 rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium transition hover:bg-gray-100"
          >
            Review Checkout
          </button>
        )}

        {cartItems.length === 0 ? (
          <div className="flex flex-col items-center py-12 text-center">
            <ShoppingBagIcon className="size-16 text-gray-300" />

            <h3 className="mt-5 text-xl font-semibold text-gray-800">
              Your cart is empty
            </h3>

            <p className="mt-2 max-w-xs text-sm leading-6 text-gray-500">
              Looks like you haven't added anything to your cart yet. Explore
              our collection and find something you'll love.
            </p>

            <button
              type="button"
              onClick={onClose}
              className="mt-6 rounded-lg bg-emerald-600 px-6 py-3 font-semibold text-white transition hover:bg-emerald-700"
            >
              Start Shopping
            </button>
          </div>
        ) : (
          <div>
            {cartItems.map((item) => (
              <div
                key={item.id}
                className="flex items-center gap-4 border-b border-gray-200 py-4"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="h-20 w-20 rounded-lg bg-gray-50 object-contain p-1"
                />

                <div className="min-w-0 flex-1">
                  <h3 className="font-semibold">{item.name}</h3>

                  <p className="text-emerald-600">
                    ₦{item.price.toLocaleString()}
                  </p>

                  <p className="mt-1 text-sm font-semibold text-gray-700">
                    Subtotal: ₦{(item.price * item.quantity).toLocaleString()}
                  </p>

                  <div className="flex items-center justify-between gap-4">
                    <div className="mt-2 flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() =>
                          updateQuantity(item.id, item.quantity - 1)
                        }
                        disabled={item.quantity <= 1}
                        aria-label={`Decrease quantity of ${item.name}`}
                        className="flex h-8 w-8 items-center justify-center rounded border border-gray-300 transition hover:bg-gray-100 disabled:cursor-not-allowed disabled:bg-gray-100 disabled:text-gray-400"
                      >
                        -
                      </button>

                      <span className="font-medium">{item.quantity}</span>

                      <button
                        type="button"
                        onClick={() =>
                          updateQuantity(item.id, item.quantity + 1)
                        }
                        disabled={item.quantity >= item.stock}
                        aria-label={`Increase quantity of ${item.name}`}
                        className="flex h-8 w-8 items-center justify-center rounded border border-gray-300 transition hover:bg-gray-100 disabled:cursor-not-allowed disabled:bg-gray-100 disabled:text-gray-400"
                      >
                        +
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => setItemToRemove(item)}
                      aria-label={`Remove ${item.name} from cart`}
                      className="mt-3 rounded-full p-2 text-gray-500 transition hover:bg-red-50 hover:text-red-600"
                    >
                      <TrashIcon className="size-5" />
                    </button>
                  </div>
                </div>
              </div>
            ))}

            <div className="mt-6 flex justify-between border-t border-gray-200 pt-4">
              <h3 className="text-lg font-bold">Subtotal</h3>

              <p className="text-lg font-bold text-emerald-600">
                ₦{total.toLocaleString()}
              </p>
            </div>

            <button
              onClick={onCheckout}
              disabled={cartItems.length === 0}
              className="mt-6 w-full rounded-lg bg-emerald-600 py-3 font-semibold text-white transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:bg-gray-300"
            >
              Proceed to Checkout
            </button>
          </div>
        )}
      </section>

      {/* Custom Remove Confirmation Modal */}
      {itemToRemove && (
        <div
          className="fixed inset-0 z-60 flex items-center justify-center bg-black/50 px-4"
          onClick={(event) => {
            removeTriggerRef.current = event.currentTarget;
            setItemToRemove(null);
          }}
        >
          <div
            role="alertdialog"
            aria-modal="true"
            aria-labelledby="remove-modal-title"
            ref={modalRef}
            aria-describedby="remove-modal-description"
            className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="mx-auto flex size-14 items-center justify-center rounded-full bg-red-50">
              <TrashIcon className="size-7 text-red-600" />
            </div>

            <h3
              id="remove-modal-title"
              className="mt-4 text-center text-xl font-bold text-gray-900"
            >
              Remove Item?
            </h3>

            <p
              id="remove-modal-description"
              className="mt-2 text-center text-sm leading-6 text-gray-500"
            >
              Are you sure you want to remove{" "}
              <span className="font-semibold text-gray-800">
                {itemToRemove.name}
              </span>{" "}
              from your shopping cart?
            </p>

            <div className="mt-6 flex gap-3">
              <button
                ref={cancelButtonRef}
                type="button"
                onClick={() => setItemToRemove(null)}
                className="flex-1 rounded-lg border border-gray-300 px-4 py-3 text-sm font-semibold text-gray-700 transition hover:bg-gray-100"
              >
                Cancel
              </button>

              <button
                ref={removeButtonRef}
                type="button"
                onClick={handleRemoveItem}
                className="flex-1 rounded-lg bg-red-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-red-700"
              >
                Remove Item
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default Cart;
