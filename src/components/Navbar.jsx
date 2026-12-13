import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import {
  ShoppingCartIcon,
  Bars3Icon,
  XMarkIcon,
} from "@heroicons/react/24/outline";

function Navbar({ cartCount, onCartClick }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Shop", path: "/shop" },
    { name: "Categories", path: "/#categories" },
    { name: "About Us", path: "/about" },
    { name: "Contact", path: "/contact" },
  ];

  const linkClass = ({ isActive }) =>
    `whitespace-nowrap transition hover:text-emerald-600 ${
      isActive ? "font-semibold text-emerald-600" : "text-gray-700"
    }`;

  return (
    <nav className="relative top-0 z-50 w-full border-b border-gray-200 bg-white px-4 py-4 sm:px-6">
      <div className="flex w-full items-center justify-between gap-4">
        {/* Brand */}
        <Link
          to="/"
          className="shrink-0 text-2xl font-bold text-emerald-600 outline-emerald-500"
          onClick={() => setIsMenuOpen(false)}
        >
          De Shoppaz
          <span className="text-emerald-500">.</span>
        </Link>

        {/* Desktop Navigation */}
        <ul className="hidden flex-1 items-center justify-center gap-5 md:flex">
          {navLinks.map((link) => (
            <li key={link.name}>
              <NavLink
                to={link.path}
                className={linkClass}
                end={link.path === "/"}
              >
                {link.name}
              </NavLink>
            </li>
          ))}
        </ul>

        {/* Cart and Mobile Menu */}
        <div className="flex shrink-0 items-center gap-5">
          <button
            type="button"
            onClick={onCartClick}
            aria-label={`Open shopping cart. ${cartCount} items`}
            className="relative"
          >
            <ShoppingCartIcon className="size-6 text-emerald-600 transition outline-emerald-500" />

            {cartCount > 0 && (
              <span className="absolute -right-2 -top-2 flex size-5 items-center justify-center rounded-full bg-emerald-600 text-xs font-bold text-white">
                {cartCount}
              </span>
            )}
          </button>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setIsMenuOpen((prev) => !prev)}
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-navigation"
            className="md:hidden"
          >
            {isMenuOpen ? (
              <XMarkIcon className="size-6 text-gray-700" />
            ) : (
              <Bars3Icon className="size-6 text-gray-700 outline-emerald-500" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile and Tablet Navigation */}
      {isMenuOpen && (
        <ul
          id="mobile-navigation"
          className="absolute left-0 top-full z-30 flex max-h-[80vh] w-full flex-col gap-5 overflow-y-auto border-t border-gray-200 bg-white px-6 py-5 shadow-lg md:hidden"
        >
          {navLinks.map((link) => (
            <li key={link.name}>
              <NavLink
                to={link.path}
                end={link.path === "/"}
                className={linkClass}
                onClick={() => setIsMenuOpen(false)}
              >
                {link.name}
              </NavLink>
            </li>
          ))}
        </ul>
      )}
    </nav>
  );
}

export default Navbar;
