import React, { useState } from "react";
import { navItems } from "../constant/data";

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeLink, setActiveLink] = useState(navItems[0].id);
  const handleClick = () => setIsOpen((prev) => !prev);

  const handleLinkclick = (id) => {
    setActiveLink(id);
    setIsOpen(false);
  };

  return (
    <header className="fixed top-0 max-lg:left-0 w-full py-4 border-b border-neutral-200 bg-white z-40">
      <div className="container flex items-center justify-between">
        <a href="#" className="text-3xl font-semibold text-gray-900">
          Acentiq
        </a>

        {/* mobile menu */}
        <nav className={`navbar ${isOpen ? "active" : ""}`}>
          <ul className="space-y-2.5 pt-12 text-center">
            {navItems.map((item) => (
              <li key={item.id}>
                <a
                  href={item.url}
                  onClick={() => handleLinkclick(item.id)}
                  className={`hover:text-cyan-600 font-semibold transition-colors ${
                    activeLink === item.id ? "text-cyan-500" : ""
                  }`}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <button className="primary-btn mt-10">Get started</button>
        </nav>

        <ul className="max-lg:hidden flex items-center gap-10">
          {navItems.map((item) => (
            <li key={item.id}>
              <a
                href={item.url}
                onClick={() => handleLinkclick(item.id)}
                className={`hover:text-cyan-600 font-semibold transition-colors ${
                  activeLink === item.id ? "text-cyan-500" : ""
                }`}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <button className="primary-btn max-lg:hidden">Get started</button>

        {/* Menu Button */}
        <button
          className="relative lg:hidden w-6 h-6 flex items-center justify-center"
          onClick={handleClick}
        >
          {/* Top Bar */}
          <span
            className={`absolute w-6 h-0.5 bg-neutral-700 rounded transition-all duration-300 ease-in-out 
      ${isOpen ? "rotate-45 top-1/2" : "top-[6px]"}`}
          ></span>

          {/* Bottom Bar */}
          <span
            className={`absolute w-6 h-0.5 bg-neutral-700 rounded transition-all duration-300 ease-in-out 
      ${isOpen ? "-rotate-45 top-1/2" : "top-[14px]"}`}
          ></span>
        </button>

        {/* overlay */}
        <div
          className={`overlay ${isOpen ? "active" : ""}`}
          onClick={handleClick}
        />
      </div>
    </header>
  );
};

export default Header;
