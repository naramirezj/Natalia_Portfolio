import { useState } from "react";
import { Link, NavLink } from "react-router-dom";

import { navLinks } from "../constants";
import { logo, menu, close } from "../assets";
import { styles } from "../styles";

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const linkClass = ({ isActive }) =>
    `text-[16px] font-medium transition-colors ${
      isActive
        ? "text-white"
        : "text-secondary hover:text-white"
    }`;

  const closeMenu = () => setMobileOpen(false);

  return (
    <header className="fixed top-0 left-0 z-50 w-full bg-primary/95 backdrop-blur-md border-b border-white/10">
      <nav
        className={`${styles.paddingX} mx-auto flex h-20 max-w-7xl items-center justify-between`}
        aria-label="Main navigation"
      >
        {/* Logo */}
        <Link
          to="/"
          onClick={closeMenu}
          className="flex items-center gap-2"
        >
          <img
            src={logo}
            alt=""
            className="h-9 w-9 object-contain"
          />

          <span className="text-white font-bold text-[16px]">
            Natalia Ramirez
          </span>
        </Link>

        {/* Desktop navigation */}
        <ul className="hidden lg:flex items-center gap-6">
          {navLinks.map(({ id, title, path }) => (
            <li key={id}>
              <NavLink
                to={path}
                end={path === "/"}
                className={linkClass}
              >
                {title}
              </NavLink>
            </li>
          ))}
        </ul>

        {/* Mobile menu button */}
        <button
          type="button"
          className="lg:hidden p-2"
          aria-label={
            mobileOpen ? "Close navigation" : "Open navigation"
          }
          aria-controls="mobile-navigation"
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((prev) => !prev)}
        >
          <img
            src={mobileOpen ? close : menu}
            alt=""
            className="h-7 w-7"
          />
        </button>

        {/* Mobile menu */}
        {mobileOpen && (
          <div
            id="mobile-navigation"
            className="absolute top-20 right-4 left-4 rounded-xl border border-white/10 bg-primary p-6 shadow-xl lg:hidden"
          >
            <ul className="flex flex-col gap-5">
              {navLinks.map(({ id, title, path }) => (
                <li key={id}>
                  <NavLink
                    to={path}
                    end={path === "/"}
                    className={linkClass}
                    onClick={closeMenu}
                  >
                    {title}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Navbar;
