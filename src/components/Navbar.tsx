import React from 'react';
import { motion } from 'framer-motion';

const navItems = [
  { name: 'Home', href: '#home' },
  { name: 'Skills', href: '#resume' },
  { name: 'Projects', href: '#projects' },
  { name: 'Social', href: '#social' },
  { name: 'Contact', href: '#contact' }
];

function Navbar() {
  return (
    <motion.nav
      className="fixed top-0 left-0 right-0 z-40 bg-white/80 dark:bg-dark/80 backdrop-blur-md"
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">

          {/* Professional Logo */}
          <motion.a
            href="#home"
            className="flex items-center gap-2 group"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
          >
            {/* Gradient Icon Box */}
            <div className="relative w-9 h-9 rounded-lg bg-gradient-to-br from-primary via-purple-500 to-pink-500 flex items-center justify-center shadow-lg shadow-purple-500/30 group-hover:shadow-purple-500/50 transition-shadow duration-300">
              {/* Inner glow */}
              <div className="absolute inset-0 rounded-lg bg-gradient-to-br from-primary via-purple-500 to-pink-500 opacity-0 group-hover:opacity-100 blur-sm transition-opacity duration-300" />
              <span className="relative text-white text-sm font-bold font-poppins tracking-tight leading-none">AK</span>
            </div>
            {/* Name Text */}
            <span className="hidden sm:block font-poppins font-semibold text-sm bg-clip-text text-transparent bg-gradient-to-r from-primary via-purple-500 to-pink-500 tracking-wide">
              Abhishek
            </span>
          </motion.a>

          {/* Nav Links */}
          <div className="hidden md:flex space-x-8">
            {navItems.map((item) => (
              <motion.a
                key={item.name}
                href={item.href}
                className="text-gray-700 dark:text-gray-300 hover:text-primary dark:hover:text-primary font-medium"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.95 }}
              >
                {item.name}
              </motion.a>
            ))}
          </div>

        </div>
      </div>
    </motion.nav>
  );
}

export default Navbar;