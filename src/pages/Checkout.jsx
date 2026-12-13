import { useState } from "react";
import Button from "../components/Button";

function Checkout({ cartItems, onBackToShop }) {
  const total = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );

  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [deliveryAddress, setDeliveryAddress] = useState("");
  const [deliveryMethod, setDeliveryMethod] = useState("standard");
  const [paymentMethod, setPaymentMethod] = useState("card");
  const [errors, setErrors] = useState({});

  const [reviewedCartKey, setReviewedCartKey] = useState(null);

  const cartKey = JSON.stringify(
    cartItems.map(({ id, quantity, price }) => [id, quantity, price]),
  );

  const orderReady = reviewedCartKey === cartKey && reviewedCartKey !== null;

  const deliveryFees = {
    standard: 2000,
    express: 4000,
  };
  const deliveryFee = cartItems.length > 0 ? deliveryFees[deliveryMethod] : 0;
  const grandTotal = total + deliveryFee;

  function handlePlaceOrder() {
    const nextErrors = {};

    const nameRegex = /^[A-Za-z]+(?:[ '-][A-Za-z]+)+$/;
    const phoneRegex = /^(?:\+234|234|0)[789][01]\d{8}$/;
    const addressRegex = /^(?=.*[A-Za-z])[A-Za-z0-9\s,.'/#()-]{10,}$/;

    if (!nameRegex.test(fullName.trim())) {
      nextErrors.fullName =
        "Please enter a valid full name (first and last name).";
    }

    if (!phoneRegex.test(phone.trim())) {
      nextErrors.phone = "Please enter a valid Nigerian phone number.";
    }

    if (!addressRegex.test(deliveryAddress.trim())) {
      nextErrors.deliveryAddress =
        "Please enter a valid delivery address (at least 10 characters).";
    }

    if (cartItems.length === 0) {
      nextErrors.cart = "Your cart is empty.";
    }

    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setReviewedCartKey(null);
      return;
    }

    setReviewedCartKey(cartKey);
  }

  const sectionStyle = "mt-8 rounded-xl border border-gray-200 p-6";
  const inputClass =
    "w-full rounded-lg border border-gray-300 px-4 py-3 outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100";

  return (
    <div className="mx-auto max-w-4xl px-6 py-10">
      <h1 className="text-2xl font-bold text-gray-900">Checkout</h1>

      <p className="mt-2 text-gray-600">Complete your order details below.</p>

      {/* Empty cart error message */}
      {cartItems.length === 0 && (
        <div className="mt-6 rounded-xl border border-amber-200 bg-amber-50 p-5">
          <p className="font-semibold text-amber-800">
            Your shopping cart is empty.
          </p>

          <p className="mt-1 text-sm text-amber-700">
            Add some products to your cart before proceeding to checkout.
          </p>
        </div>
      )}

      <button
        onClick={onBackToShop}
        className="mt-4 text-sm font-medium text-emerald-600 hover:text-emerald-700 hover:bg-emerald-50 p-4 rounded-lg"
      >
        ← Continue Shopping
      </button>

      <div className="mt-8 rounded-xl border border-gray-200 p-6">
        <h2 className="text-xl font-bold text-gray-900">Order Summary</h2>

        {cartItems.map((item) => (
          <div
            key={item.id}
            className="mt-4 flex items-center justify-between gap-4"
          >
            <div className="flex min-w-0 items-center gap-3">
              <img
                src={item.image}
                alt={item.name}
                className="h-16 w-16 rounded-lg bg-gray-50 object-contain p-1"
              />

              <div className="min-w-0">
                <h3 className="truncate font-medium text-gray-800">
                  {item.name}
                </h3>

                <p className="text-sm text-gray-500">
                  ₦{item.price.toLocaleString()} × {item.quantity}
                </p>
              </div>
            </div>

            <p className="shrink-0 font-semibold text-gray-800">
              ₦{(item.price * item.quantity).toLocaleString()}
            </p>
          </div>
        ))}

        {/* Empty-cart error */}
        {errors.cart && (
          <p className="mt-3 text-sm text-red-600">{errors.cart}</p>
        )}

        <div className="mt-6 space-y-3 border-t border-gray-200 pt-4">
          <div className="flex justify-between">
            <span className="text-gray-600">Subtotal</span>
            <span className="font-medium">₦{total.toLocaleString()}</span>
          </div>

          <div className="flex justify-between">
            <span className="text-gray-600">Delivery Fee</span>
            <span className="font-medium">₦{deliveryFee.toLocaleString()}</span>
          </div>

          <div className="flex justify-between border-t border-gray-200 pt-3">
            <span className="text-lg font-bold">Grand Total</span>
            <span className="text-lg font-bold text-emerald-600">
              ₦{grandTotal.toLocaleString()}
            </span>
          </div>
        </div>
      </div>

      {/* Customer Information Section */}
      <form
        noValidate
        onSubmit={(e) => {
          e.preventDefault();
          handlePlaceOrder();
        }}
      >
        <section className={sectionStyle}>
          <h2 className="text-xl font-bold text-gray-900 mb-4">
            Customer Information
          </h2>

          <label
            htmlFor="fullName"
            className="mb-2 block text-sm font-medium text-gray-700"
          >
            Full Name
          </label>

          <input
            type="text"
            id="fullName"
            required
            autoComplete="name"
            aria-invalid={Boolean(errors.fullName)}
            aria-describedby={errors.fullName ? "fullName-error" : undefined}
            value={fullName}
            onChange={(e) => {
              setFullName(e.target.value);
              setErrors((prev) => ({ ...prev, fullName: "" }));
              setReviewedCartKey(null);
            }}
            placeholder="Enter your full name"
            className={inputClass}
          />

          {errors.fullName && (
            <p id="fullName-error" className="mt-2 text-sm text-red-600">
              {errors.fullName}
            </p>
          )}

          {/* Phone */}
          <div className="mt-5">
            <label
              htmlFor="phone"
              className="mb-2 block text-sm font-medium text-gray-700"
            >
              Phone Number
            </label>

            <input
              type="tel"
              id="phone"
              required
              autoComplete="tel"
              aria-invalid={Boolean(errors.phone)}
              aria-describedby={errors.phone ? "phone-error" : undefined}
              value={phone}
              onChange={(e) => {
                setPhone(e.target.value);
                setErrors((prev) => ({ ...prev, phone: "" }));
                setReviewedCartKey(null);
              }}
              placeholder="Enter your phone number"
              className={inputClass}
            />

            {errors.phone && (
              <p id="phone-error" className="mt-2 text-sm text-red-600">
                {errors.phone}
              </p>
            )}
          </div>

          {/* Address */}
          <div className="mt-5">
            <label
              htmlFor="deliveryAddress"
              className="mb-2 block text-sm font-medium text-gray-700"
            >
              Delivery Address
            </label>

            <textarea
              id="deliveryAddress"
              required
              autoComplete="street-address"
              aria-invalid={Boolean(errors.deliveryAddress)}
              aria-describedby={
                errors.deliveryAddress ? "deliveryAddress-error" : undefined
              }
              value={deliveryAddress}
              onChange={(e) => {
                setDeliveryAddress(e.target.value);
                setErrors((prev) => ({ ...prev, deliveryAddress: "" }));
                setReviewedCartKey(null);
              }}
              placeholder="Enter your complete delivery address"
              rows={3}
              className={inputClass}
            />

            {errors.deliveryAddress && (
              <p
                id="deliveryAddress-error"
                className="mt-2 text-sm text-red-600"
              >
                {errors.deliveryAddress}
              </p>
            )}
          </div>
        </section>

        {/* Delivery Method section */}
        <section className={sectionStyle}>
          <h2 className="text-xl font-bold text-gray-900">Delivery Method</h2>

          <label className="mt-5 flex cursor-pointer items-start gap-3 rounded-lg border border-gray-200 p-4">
            <input
              type="radio"
              name="delivery"
              value="standard"
              checked={deliveryMethod === "standard"}
              onChange={(e) => {
                setDeliveryMethod(e.target.value);
                setReviewedCartKey(null);
              }}
              className="mt-1 accent-emerald-600"
            />

            <div className="flex flex-1 items-center justify-between gap-4">
              <div>
                <p className="font-semibold text-gray-800">Standard Delivery</p>
                <p className="mt-1 text-sm text-gray-500">
                  Estimated delivery: 3–5 business days
                </p>
              </div>

              <span className="font-semibold text-gray-800">₦2,000</span>
            </div>
          </label>

          {/* Express Delivery  */}
          <label className="mt-4 flex cursor-pointer items-start gap-3 rounded-lg border border-gray-200 p-4">
            <input
              type="radio"
              name="delivery"
              value="express"
              checked={deliveryMethod === "express"}
              onChange={(e) => {
                setDeliveryMethod(e.target.value);
                setReviewedCartKey(null);
              }}
              className="mt-1 accent-emerald-600"
            />

            <div className="flex flex-1 items-center justify-between gap-4">
              <div>
                <p className="font-semibold text-gray-800">Express Delivery</p>
                <p className="mt-1 text-sm text-gray-500">
                  Estimated delivery: 1–2 business days
                </p>
              </div>

              <span className="font-semibold text-gray-800">₦4,000</span>
            </div>
          </label>
        </section>

        {/* Payment Method section */}
        <section className={sectionStyle}>
          <h2 className="text-xl font-bold text-gray-900">Payment Method</h2>

          <label className="mt-5 flex items-center gap-3">
            <input
              type="radio"
              name="payment"
              required
              value="card"
              checked={paymentMethod === "card"}
              onChange={(e) => {
                setPaymentMethod(e.target.value);
                setReviewedCartKey(null);
              }}
            />
            <span>Card Payment</span>
          </label>

          <label className="mt-4 flex items-center gap-3">
            <input
              type="radio"
              name="payment"
              required
              value="transfer"
              checked={paymentMethod === "transfer"}
              onChange={(e) => {
                setPaymentMethod(e.target.value);
                setReviewedCartKey(null);
              }}
            />
            <span>Bank Transfer</span>
          </label>
        </section>

        {/* Order validation Information */}
        {orderReady && (
          <div className="mt-6 rounded-xl border border-emerald-200 bg-emerald-50 p-5">
            <h3 className="text-lg font-bold text-emerald-700">
              Details Verified!
            </h3>

            <p className="mt-2 text-sm text-emerald-700">
              Your checkout information has passed validation. Review your order
              details below.
            </p>

            <div className="mt-5 space-y-3 border-t border-emerald-200 pt-4 text-sm">
              <div className="flex justify-between gap-4">
                <span>Customer</span>
                <span className="font-semibold">{fullName}</span>
              </div>

              <div className="flex justify-between gap-4">
                <span>Phone Number</span>
                <span className="font-semibold">{phone}</span>
              </div>

              <div className="flex justify-between gap-4">
                <span>Delivery Address</span>
                <span className="max-w-xs text-right font-semibold">
                  {deliveryAddress}
                </span>
              </div>

              <div className="flex justify-between gap-4">
                <span>Delivery Method</span>
                <span className="font-semibold">
                  {deliveryMethod === "standard"
                    ? "Standard Delivery"
                    : "Express Delivery"}
                </span>
              </div>

              <div className="flex justify-between gap-4">
                <span>Payment Method</span>
                <span className="font-semibold">
                  {paymentMethod === "card" ? "Card Payment" : "Bank Transfer"}
                </span>
              </div>

              <div className="flex justify-between gap-4">
                <span>Subtotal</span>
                <span className="font-semibold">₦{total.toLocaleString()}</span>
              </div>

              <div className="flex justify-between gap-4">
                <span>Delivery Fee</span>
                <span className="font-semibold">
                  ₦{deliveryFee.toLocaleString()}
                </span>
              </div>

              <div className="flex justify-between gap-4 border-t border-emerald-200 pt-3">
                <span className="font-bold">Grand Total</span>
                <span className="font-bold text-emerald-700">
                  ₦{grandTotal.toLocaleString()}
                </span>
              </div>
            </div>
          </div>
        )}

        <Button
          type="submit"
          className="mt-8 w-full"
          disabled={cartItems.length === 0}
        >
          Review Order
        </Button>
      </form>
    </div>
  );
}

export default Checkout;
