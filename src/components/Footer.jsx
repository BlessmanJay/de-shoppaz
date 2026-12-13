import Facebook from "../components/socials/Facebook";
import Instagram from "../components/socials/Instagram";
import Tiktok from "../components/socials/Tiktok";
import { Link } from "react-router-dom";

const footerLinks = [
  {
    title: "Quick Links",
    links: [
      { name: "Home", path: "/" },
      { name: "Shop", path: "/shop" },
      { name: "Categories", path: "/#categories" },
      { name: "About Us", path: "/about" },
    ],
  },
  {
    title: "Customer Service",
    links: [
      { name: "FAQs", path: "/faq" },
      { name: "Shipping & Delivery", path: "/shipping" },
      { name: "Returns & Refunds", path: "/returns" },
      { name: "Contact Us", path: "/contact" },
    ],
  },
  {
    title: "Legal",
    links: [
      { name: "Privacy Policy", path: "/privacy" },
      { name: "Terms & Conditions", path: "/terms" },
    ],
  },
];

function Footer() {
  return (
    <footer className="w-full min-w-0 overflow-x-clip border-t border-gray-200 bg-gray-950 text-gray-300">
      <div className="mx-auto w-full max-w-7xl px-4 py-14 sm:px-6">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <Link
              to="/"
              className="text-2xl font-bold tracking-tight text-white"
            >
              De Shoppaz<span className="text-emerald-500">.</span>
            </Link>

            <p className="mt-5 max-w-xs text-sm leading-7 text-gray-400">
              Your convenient destination for discovering and shopping for
              everyday products.
            </p>

            <p className="mt-5 text-sm font-medium text-emerald-500">
              Shopping made simple.
            </p>
          </div>

          {/* Footer link sections */}
          {footerLinks.map((section) => (
            <div key={section.title}>
              <h3 className="font-semibold text-white">{section.title}</h3>

              <ul className="mt-5 space-y-4">
                {section.links.map((link) => (
                  <li key={link.name}>
                    <Link
                      to={link.path}
                      onClick={() => {
                        if (!link.path.includes("#")) {
                          window.scrollTo({
                            top: 0,
                            left: 0,
                            behavior: "smooth",
                          });
                        }
                      }}
                      className="text-sm text-gray-400 transition hover:text-emerald-400"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Newsletter */}
          <div>
            <h3 className="font-semibold text-white">Stay Updated</h3>

            <p className="mt-5 text-sm leading-7 text-gray-400">
              Get updates about new products, offers and exciting announcements.
            </p>

            <form className="mt-5 flex flex-col gap-3">
              <input
                type="email"
                placeholder="Enter your email address"
                aria-label="Email address for newsletter"
                disabled
                className="w-full rounded-lg border border-gray-700 bg-gray-900 px-4 py-3 text-sm text-white placeholder:text-gray-500"
              />

              <button
                type="button"
                disabled
                className="w-full cursor-not-allowed rounded-lg bg-emerald-600 px-5 py-3 text-sm font-semibold text-white opacity-60"
              >
                Coming Soon
              </button>
            </form>
          </div>
        </div>

        {/* Social links */}
        <div className="mt-14 border-t border-gray-800 pt-8">
          <div className="flex flex-col items-center justify-between gap-5 sm:flex-row">
            <div>
              <p className="text-sm font-semibold text-white">
                Follow De Shoppaz
              </p>

              <p className="mt-2 text-xs text-gray-500">
                Follow us on social media for more...
              </p>
            </div>

            <div className="flex gap-5 text-sm text-gray-400">
              <Facebook />
              <Instagram />
              <Tiktok />
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-8 border-t border-gray-800 pt-6 text-center">
          <p className="text-sm text-gray-500">
            © {new Date().getFullYear()} De Shoppaz. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
