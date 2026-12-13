
import { Link } from "react-router-dom";
import {
  TruckIcon,
  ClockIcon,
  MapPinIcon,
  CubeIcon,
} from "@heroicons/react/24/outline";

const deliveryOptions = [
  {
    title: "Standard Delivery",
    description:
      "An affordable delivery option for customers who don't mind waiting a little longer.",
    fee: "₦2,000",
    timeline: "Estimated timeline to be confirmed",
    icon: TruckIcon,
  },
  {
    title: "Express Delivery",
    description:
      "A faster delivery option for customers who need their orders sooner.",
    fee: "₦4,000",
    timeline: "Estimated timeline to be confirmed",
    icon: ClockIcon,
  },
];

const deliverySteps = [
  {
    title: "Order Placement",
    description:
      "Choose your products, add them to your cart and complete the checkout details.",
  },
  {
    title: "Order Processing",
    description:
      "Your order details will be reviewed and prepared for dispatch.",
  },
  {
    title: "Dispatch",
    description:
      "Once prepared, your order will be handed over for delivery.",
  },
  {
    title: "Delivery",
    description:
      "Your order will be delivered to the address provided during checkout.",
  },
];

function Shipping() {
  return (
    <main className="mx-auto max-w-6xl px-6 py-16">
      {/* Page introduction */}
      <section className="mx-auto max-w-3xl text-center">
        <p className="font-semibold uppercase tracking-wider text-emerald-600">
          Shipping & Delivery
        </p>

        <h1 className="mt-4 text-4xl font-bold leading-tight text-gray-900 sm:text-5xl">
          Getting your orders to you.
        </h1>

        <p className="mt-5 text-lg leading-8 text-gray-600">
          We want your shopping experience to be convenient from the
          moment you place an order until it arrives at your doorstep.
        </p>
      </section>

      {/* Delivery options */}
      <section className="mt-16">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900">
            Our Delivery Options
          </h2>

          <p className="mt-3 text-gray-600">
            Choose the delivery option that works best for you.
          </p>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {deliveryOptions.map((option) => {
            const Icon = option.icon;

            return (
              <div
                key={option.title}
                className="rounded-2xl border border-gray-200 p-7 transition hover:border-emerald-300 hover:shadow-md"
              >
                <div className="flex size-12 items-center justify-center rounded-xl bg-emerald-50">
                  <Icon className="size-6 text-emerald-600" />
                </div>

                <h3 className="mt-5 text-xl font-bold text-gray-900">
                  {option.title}
                </h3>

                <p className="mt-3 leading-7 text-gray-600">
                  {option.description}
                </p>

                <div className="mt-6 border-t border-gray-100 pt-5">
                  <p className="text-sm text-gray-500">Delivery fee</p>
                  <p className="mt-1 text-2xl font-bold text-emerald-700">
                    {option.fee}
                  </p>

                  <p className="mt-3 text-sm text-gray-600">
                    {option.timeline}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        <p className="mt-5 text-center text-sm text-gray-500">
          Delivery fees and timelines are provisional and subject to
          confirmation before launch.
        </p>
      </section>

      {/* Delivery process */}
      <section className="mt-20">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900">
            How Delivery Works
          </h2>

          <p className="mt-3 text-gray-600">
            Here's what happens after you place an order.
          </p>
        </div>

        <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {deliverySteps.map((step, index) => (
            <div key={step.title} className="relative">
              <div className="flex size-11 items-center justify-center rounded-full bg-emerald-600 font-bold text-white">
                {index + 1}
              </div>

              <h3 className="mt-5 font-bold text-gray-900">
                {step.title}
              </h3>

              <p className="mt-2 text-sm leading-7 text-gray-600">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Delivery information */}
      <section className="mt-20 grid gap-6 md:grid-cols-2">
        <div className="rounded-2xl bg-gray-50 p-8">
          <MapPinIcon className="size-8 text-emerald-600" />

          <h3 className="mt-5 text-xl font-bold text-gray-900">
            Delivery Coverage
          </h3>

          <p className="mt-3 leading-7 text-gray-600">
            Our delivery locations and coverage areas will be
            announced before the official launch. Please contact us
            to enquire about delivery to your location.
          </p>
        </div>

        <div className="rounded-2xl bg-gray-50 p-8">
          <CubeIcon className="size-8 text-emerald-600" />

          <h3 className="mt-5 text-xl font-bold text-gray-900">
            Order Processing
          </h3>

          <p className="mt-3 leading-7 text-gray-600">
            Orders will be reviewed and prepared before dispatch.
            Processing schedules and delivery estimates will be
            communicated once our operations are finalized.
          </p>
        </div>
      </section>

      {/* Customer support */}
      <section className="mt-20 rounded-2xl bg-emerald-50 px-6 py-12 text-center">
        <h2 className="text-2xl font-bold text-gray-900">
          Have a delivery question?
        </h2>

        <p className="mt-3 text-gray-600">
          Get in touch with our team if you need assistance with
          delivery information.
        </p>

        <Link
          to="/contact"
          className="mt-6 inline-block rounded-lg bg-emerald-600 px-7 py-3 font-semibold text-white transition hover:bg-emerald-700"
        >
          Contact Us
        </Link>
      </section>
    </main>
  );
}

export default Shipping;