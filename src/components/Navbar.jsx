import React, { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { motion } from "framer-motion";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const links = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Projects", path: "/projects" },
    { name: "Certificates", path: "/certificates" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <motion.nav
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="fixed w-full z-50 bg-black/80 backdrop-blur-md shadow-md"
    >
      <div className="max-w-6xl mx-auto flex justify-between items-center px-6 py-3">
        <Link to="/" className="text-2xl font-bold text-cyan-400">
          Sudo|Crypt
        </Link>

        {/* Mobile Menu Icon */}
        <div className="md:hidden cursor-pointer" onClick={() => setOpen(!open)}>
          <span className="text-3xl">☰</span>
        </div>

        {/* Nav Links */}
        <ul
          className={`md:flex md:gap-6 md:static absolute md:bg-transparent bg-black/90 w-full left-0 md:w-auto transition-all duration-300 ease-in-out ${
            open ? "top-14" : "top-[-400px]"
          }`}
        >
          {links.map((link) => (
            <li key={link.name} className="text-center py-2 md:py-0">
              <NavLink
                to={link.path}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `capitalize block px-4 py-2 transition ${
                    isActive ? "text-cyan-400 font-semibold" : "text-gray-300 hover:text-cyan-400"
                  }`
                }
              >
                {link.name}
              </NavLink>
            </li>
          ))}
        </ul>
      </div>
    </motion.nav>
  );
};

export default Navbar;
