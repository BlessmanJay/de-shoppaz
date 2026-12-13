import { Link } from "react-router-dom";

function Contact() {
  return (
    <main className="mx-auto max-w-6xl px-6 py-16">
      <section className="mx-auto max-w-3xl text-center">
        <p className="font-semibold uppercase tracking-wider text-emerald-600">
          Contact De Shoppaz
        </p>

        <h1 className="mt-4 text-4xl font-bold text-gray-900 sm:text-5xl">
          We're here to help.
        </h1>

        <p className="mt-5 text-lg leading-8 text-gray-600">
          Have a question about a product, an order, or our services? Get in
          touch with us. We'd be happy to hear from you.
        </p>
      </section>

      <section className="mt-16 grid gap-12 md:grid-cols-2">
        {/* Contact information */}
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Get in touch</h2>

          <p className="mt-3 leading-7 text-gray-600">
            Reach out to us through any of the contact details below.
          </p>

          <div className="mt-8 space-y-7">
            <div>
              <h3 className="font-semibold text-gray-900">Email</h3>
              <a
                href="mailto:support@yourdomain.com"
                className="mt-2 inline-block text-emerald-700 hover:underline"
              >
                support@yourdomain.com
              </a>
            </div>

            <div>
              <h3 className="font-semibold text-gray-900">Phone</h3>
              <a
                href="tel:+2348000000000"
                className="mt-2 inline-block text-emerald-700 hover:underline"
              >
                +234 800 000 0000
              </a>
            </div>

            <div>
              <h3 className="font-semibold text-gray-900">Business Location</h3>
              <p className="mt-2 text-gray-600">
                Business address to be added before launch.
              </p>
            </div>
          </div>

          <div className="mt-10 rounded-xl bg-emerald-50 p-6">
            <h3 className="font-semibold text-emerald-900">
              Need help with an order?
            </h3>
            <p className="mt-2 leading-7 text-emerald-800">
              Include your order number when contacting us about an existing
              order so we can assist you more effectively.
            </p>
          </div>
        </div>

        {/* Contact form */}
        <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8">
          <h2 className="text-2xl font-bold text-gray-900">
            Send us a message
          </h2>

          <p className="mt-2 text-sm leading-6 text-gray-600">
            Fill in the form below and we'll be happy to assist.
          </p>

          <form className="mt-8 space-y-5">
            <div>
              <label
                htmlFor="name"
                className="mb-2 block text-sm font-medium text-gray-700"
              >
                Full Name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                autoComplete="name"
                placeholder="Enter your full name"
                className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none transition focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100"
              />
            </div>

            <div>
              <label
                htmlFor="email"
                className="mb-2 block text-sm font-medium text-gray-700"
              >
                Email Address
              </label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                placeholder="Enter your email address"
                className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none transition focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100"
              />
            </div>

            <div>
              <label
                htmlFor="subject"
                className="mb-2 block text-sm font-medium text-gray-700"
              >
                Subject
              </label>
              <input
                id="subject"
                name="subject"
                type="text"
                placeholder="What is your enquiry about?"
                className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none transition focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100"
              />
            </div>

            <div>
              <label
                htmlFor="message"
                className="mb-2 block text-sm font-medium text-gray-700"
              >
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows="5"
                placeholder="Write your message here..."
                className="w-full resize-y rounded-lg border border-gray-300 px-4 py-3 outline-none transition focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100"
              />
            </div>

            <button
              type="button"
              disabled
              className="w-full cursor-not-allowed rounded-lg bg-emerald-600 px-6 py-3 font-semibold text-white opacity-60"
            >
              Message Submission Coming Soon
            </button>

            <p className="text-xs leading-5 text-gray-500">
              Our contact form is not connected yet. We'll activate message
              submission before launch.
            </p>
          </form>
        </div>
      </section>

      <section className="mt-16 text-center">
        <p className="text-gray-600">
          Looking for answers to common questions?
        </p>
        <Link
          to="/faq"
          className="mt-3 inline-block font-semibold text-emerald-700 hover:underline"
        >
          Visit our FAQs
        </Link>
      </section>
    </main>
  );
}

export default Contact;
