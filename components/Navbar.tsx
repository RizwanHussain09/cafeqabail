import React, { useState } from 'react';
import { CAFE_DETAILS } from '../constants';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Menu', href: '#menu' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Reviews', href: '#reviews' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className="fixed w-full z-50 bg-white/95 backdrop-blur-sm shadow-md transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center gap-2">
            <div className="w-10 h-10 bg-brand-red rounded-full flex items-center justify-center text-white font-bold text-xl font-serif">
              Q
            </div>
            <a href="#home" className="text-2xl font-serif font-bold text-brand-black tracking-wide">
              {CAFE_DETAILS.name.toUpperCase()}
            </a>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-brand-black hover:text-brand-red px-3 py-2 rounded-md text-sm font-semibold uppercase tracking-wider transition-colors"
                >
                  {link.name}
                </a>
              ))}
              <a 
                href="#reservations" 
                className="bg-brand-red text-white px-5 py-2.5 rounded-full text-sm font-bold uppercase tracking-wide hover:bg-brand-darkRed transition-colors shadow-lg"
              >
                Book Table
              </a>
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="-mr-2 flex md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-brand-black hover:text-brand-red focus:outline-none"
            >
              <span className="sr-only">Open main menu</span>
              {!isOpen ? (
                <svg className="block h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              ) : (
                <svg className="block h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-gray-100">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="text-brand-black hover:text-brand-red block px-3 py-4 rounded-md text-base font-bold uppercase text-center"
              >
                {link.name}
              </a>
            ))}
             <a
                href="#reservations"
                onClick={() => setIsOpen(false)}
                className="text-white bg-brand-red block px-3 py-4 rounded-md text-base font-bold uppercase text-center mt-4"
              >
                Book a Table
              </a>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
