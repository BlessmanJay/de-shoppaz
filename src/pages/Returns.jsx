
import { Link } from "react-router-dom";
import {
  ArrowPathIcon,
  ClipboardDocumentCheckIcon,
  CurrencyDollarIcon,
  ExclamationCircleIcon,
} from "@heroicons/react/24/outline";

const returnSteps = [
  {
    title: "Contact Our Support Team",
    description:
      "Reach out through our Contact Us page and explain why you want to return the product.",
  },
  {
    title: "Provide Order Details",
    description:
      "Include your order number, product details and, where necessary, clear photos showing the issue.",
  },
  {
    title: "Return Assessment",
    description:
      "Our team will review your request and communicate the next steps based on the applicable return policy.",
  },
  {
    title: "Resolution",
    description:
      "If your request is approved, we'll communicate the available resolution and refund procedure.",
  },
];

const policySections = [
  {
    title: "Return Eligibility",
    description:
      "Products may be eligible for return if they are damaged, defective, incorrect or otherwise covered by our final return policy. Eligibility requirements will be confirmed before launch.",
    icon: ClipboardDocumentCheckIcon,
  },
  {
    title: "Non-Returnable Items",
    description:
      "Certain products may be excluded from returns due to their nature, hygiene requirements or other applicable restrictions. Any exclusions will be clearly stated in our final policy.",
    icon: ExclamationCircleIcon,
  },
  {
    title: "Refund Methods",
    description:
      "Approved refunds will be processed through the applicable refund method. Available options and processing procedures will be communicated when our payment system is finalized.",
    icon: CurrencyDollarIcon,
  },
  {
    title: "Refund Processing",
    description:
      "Refund timelines may depend on the payment provider and financial institution involved. Confirmed processing timelines will be published before launch.",
    icon: ArrowPathIcon,
  },
];

function Returns() {
  return (
    <main className="mx-auto max-w-6xl px-6 py-16">
      {/* Page introduction */}
      <section className="mx-auto max-w-3xl text-center">
        <p className="font-semibold uppercase tracking-wider text-emerald-600">
          Customer Protection
        </p>

        <h1 className="mt-4 text-4xl font-bold leading-tight text-gray-900 sm:text-5xl">
          Returns & Refunds
        </h1>

        <p className="mt-5 text-lg leading-8 text-gray-600">
          Your satisfaction matters to us. Here's how we'll handle
          product returns, order issues and approved refunds.
        </p>
      </section>

      {/* Policy information */}
      <section className="mt-16">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900">
            Understanding Our Policy
          </h2>

          <p className="mt-3 text-gray-600">
            Important information about returns and refunds.
          </p>
        </div>

        <div className="mt-8 grid gap-6 sm:grid-cols-2">
          {policySections.map((section) => {
            const Icon = section.icon;

            return (
              <div
                key={section.title}
                className="rounded-2xl border border-gray-200 p-7"
              >
                <div className="flex size-12 items-center justify-center rounded-xl bg-emerald-50">
                  <Icon className="size-6 text-emerald-600" />
                </div>

                <h3 className="mt-5 text-xl font-bold text-gray-900">
                  {section.title}
                </h3>

                <p className="mt-3 leading-7 text-gray-600">
                  {section.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Return process */}
      <section className="mt-20">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900">
            How to Request a Return
          </h2>

          <p className="mt-3 text-gray-600">
            Follow these steps when requesting a return.
          </p>
        </div>

        <div className="mx-auto mt-10 max-w-3xl space-y-8">
          {returnSteps.map((step, index) => (
            <div key={step.title} className="flex gap-5">
              <div className="flex size-11 shrink-0 items-center justify-center rounded-full bg-emerald-600 font-bold text-white">
                {index + 1}
              </div>

              <div>
                <h3 className="font-bold text-gray-900">
                  {step.title}
                </h3>

                <p className="mt-2 leading-7 text-gray-600">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Damaged or incorrect orders */}
      <section className="mt-20 rounded-2xl bg-gray-50 p-8 sm:p-12">
        <h2 className="text-2xl font-bold text-gray-900">
          Received a Damaged or Incorrect Product?
        </h2>

        <p className="mt-4 max-w-3xl leading-8 text-gray-600">
          If your order arrives damaged, defective or different from
          what you ordered, please contact our support team. Include
          your order number and relevant photos so we can review
          the issue and guide you through the next steps.
        </p>

        <Link
          to="/contact"
          className="mt-7 inline-block rounded-lg bg-emerald-600 px-7 py-3 font-semibold text-white transition hover:bg-emerald-700"
        >
          Report an Order Issue
        </Link>
      </section>

      {/* Final notice */}
      <section className="mt-12 rounded-xl border border-amber-200 bg-amber-50 p-6">
        <h3 className="font-bold text-amber-900">
          Policy Notice
        </h3>

        <p className="mt-2 text-sm leading-7 text-amber-800">
          Return eligibility, exclusions, refund methods and
          processing timelines are provisional. Our complete
          Returns & Refunds Policy will be published before the
          official launch.
        </p>
      </section>
    </main>
  );
}

export default Returns;