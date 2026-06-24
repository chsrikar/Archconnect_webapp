// FILE: src/components/layout/Footer.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import { FiTwitter, FiLinkedin, FiInstagram, FiFacebook } from 'react-icons/fi';

const Footer = () => {
  const footerLinks = {
    explore: [
      { label: 'Discover Professionals', to: '/discover' },
      { label: 'Portfolio', to: '/portfolio' },
      { label: 'Projects', to: '/projects/marketplace' },
      { label: 'Blog', to: '/blog' },
    ],
    forProfessionals: [
      { label: 'Join as Professional', to: '/signup' },
      { label: 'Pricing', to: '/pricing' },
      { label: 'Success Stories', to: '/blog' },
      { label: 'Resources', to: '/blog' },
    ],
    company: [
      { label: 'About Us', to: '/about' },
      { label: 'Contact', to: '/contact' },
      { label: 'Careers', to: '/about' },
      { label: 'Press', to: '/about' },
    ],
    legal: [
      { label: 'Privacy Policy', to: '/' },
      { label: 'Terms of Service', to: '/' },
      { label: 'Cookie Policy', to: '/' },
    ],
  };

  const socialLinks = [
    { icon: FiTwitter, url: 'https://twitter.com', label: 'Twitter' },
    { icon: FiLinkedin, url: 'https://linkedin.com', label: 'LinkedIn' },
    { icon: FiInstagram, url: 'https://instagram.com', label: 'Instagram' },
    { icon: FiFacebook, url: 'https://facebook.com', label: 'Facebook' },
  ];

  return (
    <footer className="bg-white border-t border-border mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-8">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="mb-4">
              <span className="text-2xl font-display font-bold text-text-base">
                ARCH<span className="text-primary">CONNECT</span>
              </span>
            </div>
            <p className="text-text-muted text-sm mb-4">
              Connecting Vision with Design
            </p>
            <div className="flex space-x-4">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-text-muted hover:text-primary transition-colors"
                  aria-label={social.label}
                >
                  <social.icon size={20} />
                </a>
              ))}
            </div>
          </div>

          {/* Explore */}
          <div>
            <h3 className="font-semibold text-text-base mb-4">Explore</h3>
            <ul className="space-y-2">
              {footerLinks.explore.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-text-muted hover:text-primary transition-colors text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* For Professionals */}
          <div>
            <h3 className="font-semibold text-text-base mb-4">For Professionals</h3>
            <ul className="space-y-2">
              {footerLinks.forProfessionals.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-text-muted hover:text-primary transition-colors text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="font-semibold text-text-base mb-4">Company</h3>
            <ul className="space-y-2">
              {footerLinks.company.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-text-muted hover:text-primary transition-colors text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="font-semibold text-text-base mb-4">Legal</h3>
            <ul className="space-y-2">
              {footerLinks.legal.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-text-muted hover:text-primary transition-colors text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-border pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-text-muted text-sm">
            © 2025 ArchConnect. Made with ♥ in India.
          </p>
          <p className="text-text-light text-xs mt-2 md:mt-0">
            All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
