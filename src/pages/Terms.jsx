import { Link } from "react-router-dom";

const termsSections = [
  {
    title: "1. Acceptance of Terms",
    content: [
      "By accessing or using De Shoppaz, you agree to comply with these Terms & Conditions and any applicable policies published on our platform.",
      "If you do not agree with these terms, you should discontinue using the platform.",
    ],
  },
  {
    title: "2. Product Information",
    content: [
      "We aim to provide accurate product descriptions, images, specifications and pricing information.",
      "Product images are for illustration where applicable. Actual products may have minor differences in appearance or packaging.",
      "Product availability and displayed stock information may change.",
    ],
  },
  {
    title: "3. Pricing and Payments",
    content: [
      "All prices will be displayed in Nigerian Naira (₦), unless otherwise stated.",
      "Applicable delivery charges and other fees will be displayed during checkout.",
      "Orders will be subject to the applicable payment and order-confirmation procedures.",
    ],
  },
  {
    title: "4. Orders and Order Acceptance",
    content: [
      "Submitting an order constitutes a purchase request. An order is not necessarily accepted until it has been reviewed and confirmed through our order process.",
      "We reserve the right to decline or cancel orders where necessary, including cases involving pricing errors, unavailable products or suspected fraudulent activity.",
      "Where payment has already been collected for a cancelled order, applicable refunds will be handled according to our Returns & Refunds Policy and applicable law.",
    ],
  },
  {
    title: "5. Shipping and Delivery",
    content: [
      "Delivery availability, fees and estimated timelines will depend on the destination and selected delivery method.",
      "Customers are responsible for providing accurate contact information and delivery addresses.",
      "Delivery arrangements and any applicable limitations will be communicated through our Shipping & Delivery Policy.",
    ],
  },
  {
    title: "6. Returns and Refunds",
    content: [
      "Product returns, exchanges and refunds will be handled in accordance with our published Returns & Refunds Policy and applicable consumer-protection laws.",
      "Customers should report damaged, defective or incorrect products through our customer support channels.",
    ],
  },
  {
    title: "7. Customer Responsibilities",
    content: [
      "Customers agree to provide accurate information when placing orders and communicating with De Shoppaz.",
      "Customers must not misuse the platform, interfere with its operation or engage in fraudulent, unlawful or abusive activities.",
    ],
  },
  {
    title: "8. Intellectual Property",
    content: [
      "Website content, branding, graphics, text, design elements and other materials belonging to De Shoppaz may not be copied, reproduced or commercially exploited without appropriate authorization.",
      "Third-party names, logos and materials remain the property of their respective owners.",
    ],
  },
  {
    title: "9. Limitation of Liability",
    content: [
      "To the extent permitted by applicable law, De Shoppaz will not be responsible for losses arising from circumstances beyond its reasonable control.",
      "Nothing in these terms is intended to exclude or restrict consumer rights or legal responsibilities that cannot lawfully be excluded or restricted.",
    ],
  },
  {
    title: "10. Changes to These Terms",
    content: [
      "We may update these Terms & Conditions when our platform, services or legal obligations change.",
      "Updated terms will be published on this page. Continued use of the platform after changes take effect will be subject to the revised terms, where permitted by applicable law.",
    ],
  },
];

function Terms() {
  return (
    <main className="mx-auto max-w-5xl px-6 py-16">
      {/* Introduction */}
      <section className="mx-auto max-w-3xl text-center">
        <p className="font-semibold uppercase tracking-wider text-emerald-600">
          Legal Information
        </p>

        <h1 className="mt-4 text-4xl font-bold text-gray-900 sm:text-5xl">
          Terms & Conditions
        </h1>

        <p className="mt-5 text-lg leading-8 text-gray-600">
          Please read these terms carefully before using De Shoppaz or placing
          an order through our platform.
        </p>
      </section>

      {/* Policy notice */}
      <section className="mt-12 rounded-xl border border-amber-200 bg-amber-50 p-6">
        <h2 className="font-bold text-amber-900">Preliminary Legal Document</h2>

        <p className="mt-2 text-sm leading-7 text-amber-800">
          This is a preliminary draft, not a finalized legal agreement. It must
          be reviewed and adapted to our actual business operations and
          applicable Nigerian laws before the official launch.
        </p>
      </section>

      {/* Terms sections */}
      <section className="mx-auto mt-14 max-w-3xl space-y-10">
        {termsSections.map((section) => (
          <article key={section.title}>
            <h2 className="text-xl font-bold text-gray-900">{section.title}</h2>

            <div className="mt-3 space-y-3">
              {section.content.map((paragraph, index) => (
                <p key={index} className="leading-8 text-gray-600">
                  {paragraph}
                </p>
              ))}
            </div>
          </article>
        ))}
      </section>

      {/* Related policies */}
      <section className="mt-16 rounded-2xl bg-gray-50 p-8 text-center">
        <h2 className="text-2xl font-bold text-gray-900">
          Need More Information?
        </h2>

        <p className="mt-3 text-gray-600">
          Explore our other policies or contact our support team.
        </p>

        <div className="mt-6 flex flex-wrap justify-center gap-4">
          <Link
            to="/privacy"
            className="rounded-lg border border-gray-300 bg-white px-6 py-3 font-semibold text-gray-700 transition hover:border-emerald-600 hover:text-emerald-700"
          >
            Privacy Policy
          </Link>

          <Link
            to="/contact"
            className="rounded-lg bg-emerald-600 px-6 py-3 font-semibold text-white transition hover:bg-emerald-700"
          >
            Contact Us
          </Link>
        </div>
      </section>
    </main>
  );
}

export default Terms;
