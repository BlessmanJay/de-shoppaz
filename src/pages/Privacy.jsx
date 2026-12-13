import { Link } from "react-router-dom";

const privacySections = [
  {
    title: "1. Information We Collect",
    content: [
      "When you use De Shoppaz, you may provide information such as your name, email address, phone number and delivery address during the shopping and checkout process.",
      "We may also collect technical information such as browser type, device information and website usage data when analytics and other relevant services are introduced.",
    ],
  },
  {
    title: "2. How We Use Your Information",
    content: [
      "Information provided by customers may be used to process orders, arrange deliveries, respond to enquiries and provide customer support.",
      "We may also use relevant information to improve our website, shopping experience and services.",
    ],
  },
  {
    title: "3. Data Storage and Security",
    content: [
      "We intend to implement appropriate technical and organisational measures to protect customer information against unauthorized access, loss, misuse or disclosure.",
      "The specific storage systems, security measures and retention periods will be documented before the platform officially launches.",
    ],
  },
  {
    title: "4. Cookies and Local Storage",
    content: [
      "De Shoppaz currently uses browser local storage to remember shopping cart information between visits.",
      "Future features may use cookies or similar technologies to support website functionality, improve user experience and provide relevant analytics.",
    ],
  },
  {
    title: "5. Third-Party Services",
    content: [
      "De Shoppaz may use trusted third-party providers for services such as payment processing, website hosting, analytics and delivery operations.",
      "Where these services process customer information, their involvement and applicable privacy practices will be explained in the final policy.",
    ],
  },
  {
    title: "6. Sharing of Information",
    content: [
      "Customer information will only be shared where necessary to provide requested services, comply with applicable legal obligations or protect legitimate business interests.",
      "We do not intend to sell customers' personal information to third parties.",
    ],
  },
  {
    title: "7. Your Privacy Rights",
    content: [
      "Subject to applicable laws, customers may have rights to request access to their personal information, correct inaccurate information, request deletion or object to certain forms of processing.",
      "Requests and enquiries about personal information can be directed to our support team.",
    ],
  },
  {
    title: "8. Changes to This Policy",
    content: [
      "We may update this Privacy Policy when our services, technology or legal obligations change.",
      "Any revised policy will be published on this page with an updated effective date.",
    ],
  },
];

function Privacy() {
  return (
    <main className="mx-auto max-w-5xl px-6 py-16">
      {/* Introduction */}
      <section className="mx-auto max-w-3xl text-center">
        <p className="font-semibold uppercase tracking-wider text-emerald-600">
          Your Privacy Matters
        </p>

        <h1 className="mt-4 text-4xl font-bold text-gray-900 sm:text-5xl">
          Privacy Policy
        </h1>

        <p className="mt-5 text-lg leading-8 text-gray-600">
          This policy explains how De Shoppaz intends to collect, use, protect
          and manage personal information when customers interact with our
          platform.
        </p>
      </section>

      {/* Policy notice */}
      <section className="mt-12 rounded-xl border border-amber-200 bg-amber-50 p-6">
        <h2 className="font-bold text-amber-900">Preliminary Policy</h2>

        <p className="mt-2 text-sm leading-7 text-amber-800">
          This is a preliminary policy draft. Our data collection, storage,
          third-party services, contact details and legal obligations must be
          reviewed and finalized before launch.
        </p>
      </section>

      {/* Policy sections */}
      <section className="mx-auto mt-14 max-w-3xl space-y-10">
        {privacySections.map((section) => (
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

      {/* Contact */}
      <section className="mt-16 rounded-2xl bg-gray-50 p-8 text-center">
        <h2 className="text-2xl font-bold text-gray-900">
          Questions About Your Privacy?
        </h2>

        <p className="mt-3 text-gray-600">
          Contact our team if you have questions about how your personal
          information is handled.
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

export default Privacy;
