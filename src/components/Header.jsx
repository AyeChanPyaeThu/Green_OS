import React from "react";
import { FiMenu, FiSearch, FiX } from "react-icons/fi";
import { FaShoppingCart } from "react-icons/fa";
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { HashLink } from "react-router-hash-link";
import { PiPlantFill } from "react-icons/pi";

export default function Header() {
  const { cartCount, cartRef } = useCart();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <div
      className={`sticky top-0 left-0 z-10 ${scrolled ? "bg-green-500" : ""}`}
    >
      <div className="flex flex-wrap justify-between items-center gap-x-4 gap-y-3 text-white py-3 px-3 sm:px-6 lg:px-10">
        <div className="mon-exbold text-base sm:text-lg flex items-end shrink-0">
          <PiPlantFill className="w-8 h-8 sm:w-10 sm:h-10" /> GreenFarm
        </div>

        <nav className="hidden md:flex md:space-x-5 lg:space-x-8">
          <HashLink
            smooth
            to={"/"}
            className="mon-reg cursor-pointer hover:underline"
            onClick={() => setMenuOpen(false)}
          >
            Home
          </HashLink>
          <HashLink
            smooth
            to={"/product-page#top"}
            className="mon-reg cursor-pointer hover:underline"
            onClick={() => setMenuOpen(false)}
          >
            Products
          </HashLink>
          <HashLink
            smooth
            to={"/about-us"}
            className="mon-reg cursor-pointer hover:underline"
            onClick={() => setMenuOpen(false)}
          >
            About Us
          </HashLink>
        </nav>

        <div className="flex space-x-3 sm:space-x-4 items-center">
          <div className="hidden sm:flex mon-reg pr-2 justify-between items-center rounded-full border border-white">
            <input
              type="text"
              placeholder="Search..."
              size="12"
              className="min-w-0 py-1 pl-3 border-r mr-2 rounded-full focus:outline-none bg-transparent text-white placeholder:text-white/80"
            />
            <FiSearch size={23} />
          </div>

          <div className="relative text-2xl cursor-pointer">
            <Link
              to={"/cart"}
              ref={cartRef}
              className="mon-reg"
              aria-label="Shopping cart"
              onClick={() => setMenuOpen(false)}
            >
              <FaShoppingCart size={28} />
            </Link>
            <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs px-2 rounded-full">
              {cartCount}
            </span>
          </div>
          <button
            type="button"
            className="md:hidden p-1"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <FiX size={25} /> : <FiMenu size={25} />}
          </button>
        </div>
        {menuOpen && (
          <nav className="flex w-full flex-col gap-3 border-t border-white/30 pt-3 md:hidden">
            <HashLink smooth to="/" onClick={() => setMenuOpen(false)} className="mon-reg">
              Home
            </HashLink>
            <HashLink smooth to="/product-page#top" onClick={() => setMenuOpen(false)} className="mon-reg">
              Products
            </HashLink>
            <HashLink smooth to="/about-us" onClick={() => setMenuOpen(false)} className="mon-reg">
              About Us
            </HashLink>
          </nav>
        )}
      </div>
    </div>
  );
}
