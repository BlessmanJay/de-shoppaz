import { Link } from "react-router-dom";

function About() {
  return (
    <main className="mx-auto max-w-6xl px-6 py-16">
      {/* Introduction */}
      <section className="mx-auto max-w-3xl text-center">
        <p className="font-semibold uppercase tracking-wider text-emerald-600">
          About De Shoppaz
        </p>

        <h1 className="mt-4 text-4xl font-bold leading-tight text-gray-900 sm:text-5xl">
          Shopping made simple.
        </h1>

        <p className="mt-6 text-lg leading-8 text-gray-600">
          De Shoppaz is an online shopping platform designed to make discovering
          and shopping for everyday products easier and more convenient.
        </p>
      </section>

      {/* Who We Are */}
      <section className="mt-20 grid items-center gap-10 md:grid-cols-2">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Who We Are</h2>

          <p className="mt-4 leading-8 text-gray-600">
            We believe shopping should be straightforward, convenient and
            enjoyable. De Shoppaz brings different product categories together
            in one place, helping customers explore products and make their
            shopping decisions.
          </p>
        </div>

        <div className="rounded-2xl bg-emerald-50 p-10">
          <h3 className="text-xl font-bold text-emerald-800">Our Mission</h3>

          <p className="mt-4 leading-8 text-emerald-900">
            To make online shopping more accessible and convenient by providing
            a simple and user-friendly shopping experience.
          </p>
        </div>
      </section>

      {/* Vision */}
      <section className="mt-16 rounded-2xl bg-gray-50 p-8 sm:p-12">
        <h2 className="text-2xl font-bold text-gray-900">Our Vision</h2>

        <p className="mt-4 max-w-3xl leading-8 text-gray-600">
          To grow into a trusted online shopping destination where customers can
          conveniently discover and purchase products that meet their everyday
          needs.
        </p>
      </section>

      {/* Call to Action */}
      <section className="mt-16 text-center">
        <h2 className="text-2xl font-bold text-gray-900">Ready to explore?</h2>

        <p className="mt-3 text-gray-600">
          Discover what De Shoppaz has to offer.
        </p>

        <Link
          to="/"
          className="mt-6 inline-block rounded-lg bg-emerald-600 px-7 py-3 font-semibold text-white transition hover:bg-emerald-700"
        >
          Start Shopping
        </Link>
      </section>
    </main>
  );
}

export default About;
