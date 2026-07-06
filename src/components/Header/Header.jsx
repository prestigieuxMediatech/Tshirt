"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { HiMenuAlt3, HiX } from 'react-icons/hi';
import './Header.css';

const navLinks = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '#about' },
  { label: 'Catalog', path: '#customization' },
  { label: 'Contact', path: '#contact' }
];

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeLink, setActiveLink] = useState('Home');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <header className={`site-header ${isScrolled ? 'site-header--scrolled' : ''}`}>
        <div className="container header-container">
          <Link href="/" className="header-logo" aria-label="TshirtFactory Home">
            <span className="logo-accent">TSHIRT</span>FACTORY<span className="logo-tld">.ES</span>
          </Link>

          <nav className="desktop-nav" aria-label="Main Navigation">
            <ul className="nav-list">
              {navLinks.map((link) => (
                <li key={link.label} className="nav-item">
                  <Link 
                    href={link.path}
                    className={`nav-link ${activeLink === link.label ? 'nav-link--active' : ''}`}
                    onClick={() => setActiveLink(link.label)}
                  >
                    {link.label}
                    {activeLink === link.label && (
                      <motion.span 
                        layoutId="activeIndicator" 
                        className="active-indicator"
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      />
                    )}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="header-actions">
            <button 
              className="mobile-toggle-btn"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-expanded={isMobileMenuOpen}
              aria-label="Toggle Menu"
            >
              {isMobileMenuOpen ? <HiX /> : <HiMenuAlt3 />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            <motion.div 
              className="mobile-overlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
            />
            <motion.div 
              className="mobile-drawer"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'tween', ease: [0.16, 1, 0.3, 1], duration: 0.4 }}
            >
              <nav className="mobile-nav" aria-label="Mobile Navigation">
                <ul className="mobile-nav-list">
                  {navLinks.map((link) => (
                    <li key={link.label}>
                      <Link 
                        href={link.path} 
                        className="mobile-nav-link"
                        onClick={() => {
                          setActiveLink(link.label);
                          setIsMobileMenuOpen(false);
                        }}
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}