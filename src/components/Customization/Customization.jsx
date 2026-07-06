"use client";

import { motion } from 'framer-motion';
import Image from 'next/image';
import './Customization.css';

const techniques = [
  {
    title: "Screen Printing",
    description: "Ideal for high-volume custom orders requiring extreme color accuracy, high ink durability, and premium tactile depth.",
    image: "/images/custom-screen-printing.png"
  },
  {
    title: "DTF Printing",
    description: "Perfect for ultra-complex multi-color graphics, complex gradients, and photo-realistic premium reproductions.",
    image: "/images/custom-dtf.png"
  },
  {
    title: "Premium Vinyl",
    description: "Specially engineered for sharp high-contrast layouts, distinct numbering arrays, and durable single-color designs.",
    image: "/images/custom-vinyl.png"
  },
  {
    title: "High-Density Embroidery",
    description: "Premium execution offering top-tier dimension structures, refined threading lines, and elite corporate branding life cycles.",
    image: "/images/custom-embroidery.png"
  }
];

export default function Customization() {
  return (
    <section id="customization" className="customization-section">
      <div className="container">
        <div className="section-header">
          <motion.span 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            className="section-tag"
          >
            Unmatched Craftsmanship
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ delay: 0.1 }}
            className="section-title"
          >
            Multiple Customization Techniques
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ delay: 0.2 }}
            className="section-description"
          >
            We match your enterprise needs with the perfect production layout, ensuring pixel-perfect brand identity replication.
          </motion.p>
        </div>

        <div className="techniques-grid">
          {techniques.map((tech, index) => (
            <motion.div 
              key={tech.title}
              className="tech-card"
              initial={{ opacity: 0, y: 60 }} // Increased start drop distance
              whileInView={{ opacity: 1, y: 0 }}
              /* Fixed: Margin "-20%" ensures animation starts ONLY when user rolls into viewport view bounds */
              viewport={{ once: true, margin: "-20%" }} 
              transition={{ 
                delay: index * 0.2, // Premium sequential delay gap
                duration: 0.8,      // Slowed down smoothly
                ease: [0.16, 1, 0.3, 1] 
              }}
              whileHover={{ y: -8 }}
            >
              <div className="tech-image-wrapper">
                <Image 
                  src={tech.image} 
                  alt={tech.title}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                  className="tech-optimized-img"
                />
                {/* Removed: Dark layout mask node block is wiped out from here */}
              </div>
              <div className="tech-card-content">
                <h3 className="tech-card-title">{tech.title}</h3>
                <p className="tech-card-description">{tech.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}



































































// "use client";
// import { motion } from 'framer-motion';
// import './Customization.css';

// const techniques = [
//   {
//     title: "Screen Printing",
//     description: "Ideal for high-volume custom orders requiring extreme color accuracy, high ink durability, and premium tactile depth.",
//     image: "/images/custom-screen-printing.png"
//   },
//   {
//     title: "DTF Printing",
//     description: "Perfect for ultra-complex multi-color graphics, complex gradients, and photo-realistic premium reproductions.",
//     image: "/images/custom-dtf.png"
//   },
//   {
//     title: "Premium Vinyl",
//     description: "Specially engineered for sharp high-contrast layouts, distinct numbering arrays, and durable single-color designs.",
//     image: "/images/custom-vinyl.png"
//   },
//   {
//     title: "High-Density Embroidery",
//     description: "Premium execution offering top-tier dimension structures, refined threading lines, and elite corporate branding life cycles.",
//     image: "/images/custom-embroidery.png"
//   }
// ];

// export default function Customization() {
//   return (
//     <section id="customization" className="customization-section">
//       <div className="container">
//         <div className="section-header">
//           <motion.span 
//             initial={{ opacity: 0, y: 15 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             viewport={{ once: true, margin: "-100px" }}
//             className="section-tag"
//           >
//             Unmatched Craftsmanship
//           </motion.span>
//           <motion.h2 
//             initial={{ opacity: 0, y: 20 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             viewport={{ once: true, margin: "-100px" }}
//             transition={{ delay: 0.1 }}
//             className="section-title"
//           >
//             Multiple Customization Techniques
//           </motion.h2>
//           <motion.p 
//             initial={{ opacity: 0, y: 20 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             viewport={{ once: true, margin: "-100px" }}
//             transition={{ delay: 0.2 }}
//             className="section-description"
//           >
//             We match your enterprise needs with the perfect production layout, ensuring pixel-perfect brand identity replication across every thread.
//           </motion.p>
//         </div>

//         <div className="techniques-grid">
//           {techniques.map((tech, index) => (
//             <motion.div 
//               key={tech.title}
//               className="tech-card"
//               initial={{ opacity: 0, y: 40 }}
//               whileInView={{ opacity: 1, y: 0 }}
//               viewport={{ once: true, margin: "-50px" }}
//               transition={{ delay: index * 0.15, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
//               whileHover={{ y: -8 }}
//             >
//               <div className="tech-image-wrapper">
//                 <div className="tech-image-placeholder" style={{ backgroundImage: `url(${tech.image})` }} />
//                 <div className="tech-card-overlay" />
//               </div>
//               <div className="tech-card-content">
//                 <h3 className="tech-card-title">{tech.title}</h3>
//                 <p className="tech-card-description">{tech.description}</p>
//               </div>
//             </motion.div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }