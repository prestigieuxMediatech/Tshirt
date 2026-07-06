"use client";

import React from "react";
import { FaWhatsapp } from "react-icons/fa";
import "./WhatsappButton.css";

export default function WhatsappButton() {
  // Apna WhatsApp Number yahan daalein (Country code ke saath, bina '+' sign ke)
  const phoneNumber = "919999999999"; 
  const message = "Hello! I am interested in custom t-shirts/polos.";
  
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

  return (
    <a
      href={whatsappUrl}
      className="whatsapp-sticky-btn"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
    >
      <FaWhatsapp className="whatsapp-icon" />
      {/* Optional Tooltip Text */}
      <span className="whatsapp-tooltip">Chat with us</span>
    </a>
  );
}