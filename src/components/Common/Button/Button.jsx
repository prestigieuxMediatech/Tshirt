"use client";
import { motion } from 'framer-motion';
import './Button.css';

export default function Button({ 
  children, 
  variant = 'primary', 
  onClick, 
  type = 'button',
  icon,
  className = ''
}) {
  return (
    <motion.button
      type={type}
      className={`custom-btn btn-${variant} ${className}`}
      onClick={onClick}
      whileHover={{ scale: 1.02, y: -2 }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: 'spring', stiffness: 400, damping: 25 }}
    >
      {children}
      {icon && <span className="btn-icon-wrapper">{icon}</span>}
    </motion.button>
  );
}