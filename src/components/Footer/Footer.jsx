"use client";

import React from 'react';
import Link from 'next/link';
import { 
  FaFacebookF, 
  FaInstagram, 
  FaXTwitter,
  FaWhatsapp 
} from 'react-icons/fa6';
import { 
  HiOutlineLocationMarker, 
  HiOutlinePhone, 
  HiOutlineMail 
} from 'react-icons/hi';
import './Footer.css';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="main-premium-footer">
      {/* Upper Grid Workspace */}
      <div className="footer-max-container">
        <div className="footer-layout-grid">
          
          {/* Column 1: Brand Profile */}
          <div className="footer-column brand-profile-box">
            <h2 className="footer-logo-text">
              TSHIRTFACTORY<span className="logo-domain">.es</span>
            </h2>
            <p className="brand-tagline">
              Premium custom apparel and high-density textile printing solutions tailored meticulously across Tenerife.
            </p>
          </div>

          {/* Column 2: Quick Navigation */}
          <div className="footer-column">
            <h3 className="footer-column-heading">Navigation</h3>
            <ul className="footer-links-list">
              <li><Link href="/">Home</Link></li>
              <li><Link href="#about">About</Link></li>
              <li><Link href="#catalog">Catalog</Link></li>
              <li><Link href="#contact">Contact</Link></li>
            </ul>
          </div>

          {/* Column 3: Contact Directly */}
          <div className="footer-column">
            <h3 className="footer-column-heading">Connect</h3>
            <ul className="footer-contact-details">
              <li>
                <HiOutlineLocationMarker className="contact-icon-node" />
                <span>Calle Las Industrias, 14, Santa Cruz de Tenerife, Spain</span>
              </li>
              <li>
                <HiOutlinePhone className="contact-icon-node" />
                <a href="tel:+34922123456">+34 922 123 456</a>
              </li>
              <li>
                <HiOutlineMail className="contact-icon-node" />
                <a href="mailto:orders@tshirtfactory.es">orders@tshirtfactory.es</a>
              </li>
            </ul>
          </div>

          {/* Column 4: Social Vectors */}
          <div className="footer-column">
            <h3 className="footer-column-heading">Follow Us</h3>
            <div className="footer-social-wrapper">
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="social-icon-frame" aria-label="Instagram Profile">
                <FaInstagram />
              </a>
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="social-icon-frame" aria-label="Facebook Page">
                <FaFacebookF />
              </a>
              <a
                  href="https://wa.me/919876543210?text=Hello,%20I%20want%20to%20know%20more%20about%20your%20services."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-icon-frame"
                  aria-label="WhatsApp"
                >
                  <FaWhatsapp />
              </a>
              {/* <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="social-icon-frame" aria-label="LinkedIn Network">
                <FaLinkedinIn />
              </a> */}
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="social-icon-frame" aria-label="X Twitter Account">
                <FaXTwitter />
              </a>
            </div>
          </div>

        </div>
      </div>

      {/* Lower Baseline Framework */}
      <div className="footer-baseline-bar">
        <div className="footer-max-container baseline-split-wrapper">
          <div className="baseline-left-copyright">
            &copy; {currentYear} <span className="highlight-brand-text">TSHIRTFACTORY.es</span>. All rights reserved. Made in Tenerife.
          </div>
          <div className="baseline-right-legal">
            <Link href="/privacy-policy" className="legal-anchor">Privacy Policy</Link>
            <span className="legal-divider">|</span>
            <Link href="/terms" className="legal-anchor">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}