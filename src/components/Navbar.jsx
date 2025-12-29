import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { NavLink } from "react-router-dom";
import { useTheme } from "../Context/Theme/ThemeContext";
import { Menu, X } from "lucide-react";
import { BsSun, BsMoon } from "react-icons/bs";

// Nav links
const navLinks = [
  { name: "Home", path: "/" },
  { name: "Skills", path: "/skills" },
  { name: "Work", path: "/work" },
  { name: "About", path: "/about" },
  { name: "Connect", path: "/connect" },
];

export default function Navbar() {
  const { theme, toggle } = useTheme();
  const [isOpen, setIsOpen] = useState(false);

  // Navbar background
  const navbarBg =
    theme === "dark"
      ? "bg-black border-b border-pink-200/30"
      : "bg-white border-b border-pink-400/30 shadow-md";

  // Desktop links animation
  const linkVariants = {
    hidden: { opacity: 0, x: -10 },
    visible: (i) => ({
      opacity: 1,
      x: 0,
      transition: { delay: i * 0.05, duration: 0.3 },
    }),
  };

  return (
    <motion.nav
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: "easeOut" }}
      className={`fixed top-0 left-0 w-full z-50 backdrop-blur-xl transition-all duration-500 ${navbarBg}`}
    >
      {/* Container */}
      <div className="max-w-7xl mx-auto flex justify-between items-center px-4 sm:px-6 py-3 sm:py-4">
        {/* Logo */}
        <motion.div
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.95 }}
          className="flex items-center"
        >
          <NavLink to="/" className="flex items-center gap-2 group">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-pink-500 to-pink-600 flex items-center justify-center text-white font-bold group-hover:shadow-pink-500/50 transition-all">
              R
            </div>
            <span className="hidden sm:inline text-lg font-bold bg-clip-text bg-gradient-to-r from-pink-500 to-pink-600 text-transparent group-hover:opacity-80">
              Portfolio
            </span>
          </NavLink>
        </motion.div>

        {/* Desktop Nav */}
        <ul className="hidden md:flex gap-2 lg:gap-3">
          {navLinks.map(({ name, path }, i) => (
            <motion.li
              key={i}
              custom={i}
              variants={linkVariants}
              initial="hidden"
              animate="visible"
              className="relative"
            >
              <NavLink
                to={path}
                className={({ isActive }) =>
                  `px-4 py-2 rounded-lg font-medium transition-all duration-300 relative
                  ${
                    isActive
                      ? theme === "dark"
                        ? "text-pink-400 bg-pink-950"
                        : "text-pink-600 bg-pink-100"
                      : theme === "dark"
                      ? "text-gray-300 hover:text-pink-400 hover:bg-pink-950/40"
                      : "text-gray-700 hover:text-pink-700 hover:bg-pink-50"
                  }`
                }
              >
                {name}
                <motion.span
                  className="absolute bottom-0 left-0 h-0.5 bg-pink-500 rounded-full"
                  initial={{ width: 0 }}
                  whileHover={{ width: "100%" }}
                  transition={{ duration: 0.3 }}
                />
              </NavLink>
            </motion.li>
          ))}
        </ul>

        {/* Actions */}
        <div className="flex items-center gap-2">
          {/* Theme toggle */}
          <motion.button
            onClick={toggle}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.85, rotate: 20 }}
            className={`p-2.5 rounded-lg transition-all
              ${
                theme === "dark"
                  ? "bg-pink-900 text-white"
                  : "bg-pink-100 text-pink-600"
              }`}
          >
            <AnimatePresence mode="wait">
              {theme === "dark" ? (
                <motion.div
                  key="sun"
                  initial={{ rotate: -180, scale: 0 }}
                  animate={{ rotate: 0, scale: 1 }}
                  exit={{ rotate: 180, scale: 0 }}
                  transition={{ duration: 0.4 }}
                >
                  <BsSun size={18} />
                </motion.div>
              ) : (
                <motion.div
                  key="moon"
                  initial={{ rotate: 180, scale: 0 }}
                  animate={{ rotate: 0, scale: 1 }}
                  exit={{ rotate: -180, scale: 0 }}
                  transition={{ duration: 0.4 }}
                >
                  <BsMoon size={18} />
                </motion.div>
              )}
            </AnimatePresence>
          </motion.button>

          {/* Mobile menu button */}
          <motion.button
            onClick={() => setIsOpen(!isOpen)}
            whileTap={{ scale: 0.85 }}
            className={`md:hidden p-2.5 rounded-lg
              ${
                theme === "dark"
                  ? "bg-pink-950 text-pink-300"
                  : "bg-pink-50 text-pink-700"
              }`}
          >
            <AnimatePresence mode="wait">
              {isOpen ? (
                <motion.div
                  key="close"
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                >
                  <X size={20} />
                </motion.div>
              ) : (
                <motion.div
                  key="menu"
                  initial={{ rotate: 90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: -90, opacity: 0 }}
                >
                  <Menu size={20} />
                </motion.div>
              )}
            </AnimatePresence>
          </motion.button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className={`md:hidden overflow-hidden
              ${
                theme === "dark"
                  ? "bg-black/90 border-t border-pink-200/20"
                  : "bg-white/90 border-t border-pink-200/40"
              }`}
          >
            <ul className="flex flex-col gap-2 px-6 py-4">
              {navLinks.map(({ name, path }) => (
                <NavLink
                  key={name}
                  to={path}
                  onClick={() => setIsOpen(false)}
                  className={({ isActive }) =>
                    `px-4 py-2 rounded-lg text-center font-medium transition
                    ${
                      isActive
                        ? "text-pink-600 bg-pink-100"
                        : "text-gray-700 hover:bg-pink-50"
                    }`
                  }
                >
                  {name}
                </NavLink>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
