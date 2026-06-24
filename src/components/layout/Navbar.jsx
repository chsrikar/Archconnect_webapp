// FILE: src/components/layout/Navbar.jsx
import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const Navbar = () => {
  const location = useLocation();
  const pathname = location.pathname;

  const links = [
    { to: '/about', label: 'Story' },
    { to: '/discover', label: 'Discover' },
    { to: '/portfolio', label: 'Portfolio' },
    { to: '/pricing', label: 'Pricing' },
    { to: '/blog', label: 'Blog' },
  ];

  return (
    <div className="fixed top-0 left-0 right-0 w-full px-6 md:px-12 lg:px-16 pt-6 z-50 pointer-events-none">
      <div className="liquid-glass rounded-xl px-4 py-2 flex items-center justify-between border border-white/20 pointer-events-auto">
        {/* Left */}
        <Link to="/" className="text-2xl font-semibold tracking-tight text-white select-none">
          ARCHCONNECT
        </Link>

        {/* Center */}
        <div className="hidden md:flex items-center gap-8 text-sm font-medium">
          {links.map((link) => {
            const isActive = pathname === link.to;
            return (
              <Link
                key={link.to}
                to={link.to}
                className={`transition-colors duration-200 ${
                  isActive ? 'text-white' : 'text-gray-400 hover:text-white'
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </div>

        {/* Right */}
        <Link
          to="/chat"
          className="bg-white text-black px-6 py-2 rounded-lg text-sm font-medium hover:bg-gray-100 transition-colors duration-200"
        >
          Start a Chat
        </Link>
      </div>
    </div>
  );
};

export default Navbar;
