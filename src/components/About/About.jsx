"use client";

import { motion } from 'framer-motion';
import Image from 'next/image';
import { HiCheckCircle, HiArrowRight } from 'react-icons/hi';
import './About.css';

export default function About() {
  const sectionLabel = "ABOUT US";
  const sectionHeading = "Printing in Tenerife Since 1996";
  const sectionSub = "Delivering premium custom apparel and high-end printing infrastructure across Tenerife.";

  const paragraphs = [
    "We are your elite manufacturing hub in Tenerife, specializing in translating complex brand concepts into wearable corporate identity assets. From high-density embroidery to photo-realistic DTF structures, our workshop operates on the highest standards of textile engineering.",
    "By controlling 100% of our production layout internally, we bypass third-party delays and secure flawless dye accuracy, crisp edge retention, and heavy durability across small local runs and high-volume corporate contracts alike."
  ];

  const checkListItems = [
    "Established Since 1996",
    "In-house Production Facilities",
    "30+ Years Printing Experience",
    "Trusted Printing Partner in Tenerife"
  ];

  // Elite Ultra-Slow Organic Transitions

  //  AB ISSE REPLACE KAR DO (Slow & Cinematic UX):
const imageVariants = {
  hidden: { opacity: 0, x: -30 },
  visible: { 
    opacity: 1, 
    x: 0, 
    transition: { 
      duration: 1.8,          // Animation ko slow aur organic bana diya (1.8 seconds)
      delay: 0.3,             // User ke wahan pahunchne ke 0.3s baad shuru hoga
      ease: [0.16, 1, 0.3, 1] // Premium cubic easing for premium slowdown effect
    } 
  }
};










//   const imageVariants = {
//     hidden: { opacity: 0, x: -30 },
//     visible: { 
//       opacity: 1, 
//       x: 0, 
//       transition: { duration: 1.2, ease: [0.16, 1, 0.3, 1] } 
//     }
//   };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2, delayChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 25 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { duration: 1.0, ease: [0.16, 1, 0.3, 1] } 
    }
  };

  const handleContactScroll = (e) => {
    e.preventDefault();
    const contactSection = document.querySelector('#contact');
    if (contactSection) {
      const targetPosition = contactSection.getBoundingClientRect().top + window.scrollY - 90;
      const startPosition = window.scrollY;
      const distance = targetPosition - startPosition;
      
      let start = null;
      const duration = 1800;

      function easeInOutCubic(t, b, c, d) {
        t /= d / 2;
        if (t < 1) return c / 2 * t * t * t + b;
        t -= 2;
        return c / 2 * (t * t * t + 2) + b;
      }

      function animation(currentTime) {
        if (start === null) start = currentTime;
        const timeElapsed = currentTime - start;
        const run = easeInOutCubic(timeElapsed, startPosition, distance, duration);
        window.scrollTo(0, run);
        if (timeElapsed < duration) requestAnimationFrame(animation);
      }
      requestAnimationFrame(animation);
    }
  };

  return (
    <section id="about" className="about-section">
      <div className="container about-container-wrap">
        
        {/* Top Centered Section Header */}
        <div className="about-global-header">
          <motion.span 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-30%" }}
            transition={{ duration: 0.8 }}
            className="about-tag-center"
          >
            {sectionLabel}
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-30%" }}
            transition={{ delay: 0.1, duration: 0.9 }}
            className="about-title-center"
          >
            {sectionHeading}
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-30%" }}
            transition={{ delay: 0.2, duration: 1.0 }}
            className="about-desc-center"
          >
            {sectionSub}
          </motion.p>
        </div>

        {/* Main Grid Block */}
        <div className="about-main-grid">
          
          {/* Left Column (45%) */}
          <motion.div 
            className="about-left-col"
            variants={imageVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-30%" }} // Deep trigger window lock
          >
            <div className="about-image-wrapper">
              <Image 
                src="/images/about-banner.png" 
                alt="Tshirt Factory Production Layout"
                fill
                sizes="(max-width: 992px) 100vw, 45vw"
                className="about-img-node"
                priority
              />
            </div>
          </motion.div>

          {/* Right Column (55%) -> Fixed Text Bounds */}
          <motion.div 
            className="about-right-col"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-30%" }} // Deep trigger window lock
          >
            <div className="about-paragraphs-block">
              {paragraphs.map((para, i) => (
                <motion.p key={i} variants={itemVariants} className="about-paragraph-text">
                  {para}
                </motion.p>
              ))}
            </div>

            <motion.ul className="about-checklist" variants={containerVariants}>
              {checkListItems.map((item) => (
                <motion.li key={item} variants={itemVariants} className="about-check-item">
                  <HiCheckCircle className="about-check-icon" />
                  <span className="about-check-text">{item}</span>
                </motion.li>
              ))}
            </motion.ul>

            <motion.div variants={itemVariants} className="about-cta-container">
              <a href="#contact" onClick={handleContactScroll} className="about-btn-premium">
                Contact Us Today <HiArrowRight className="about-btn-arrow" />
              </a>
            </motion.div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
















































// "use client";

// import { motion } from 'framer-motion';
// import Image from 'next/image';
// import { HiCheckCircle, HiArrowRight } from 'react-icons/hi';
// import './About.css';

// export default function About() {
//   // Core text definitions
//   const sectionLabel = "ABOUT US";
//   const sectionHeading = "Printing in Tenerife Since 1996";
//   const sectionSub = "Delivering premium custom apparel and high-end printing infrastructure across Tenerife.";

//   const paragraphs = [
//     "We are your elite manufacturing hub in Tenerife, specialing in translating complex brand concepts into wearable corporate identity assets. From high-density embroidery to photo-realistic DTF structures, our workshop operates on the highest standards of textile engineering.",
//     "By controlling 100% of our production layout internally, we bypass third-party delays and secure flawless dye accuracy, crisp edge retention, and heavy durability across small local runs and high-volume corporate contracts alike."
//   ];

//   const checkListItems = [
//     "Established Since 1996",
//     "In-house Production Facilities",
//     "30+ Years Printing Experience",
//     "Trusted Printing Partner in Tenerife"
//   ];

//   // Framer Motion Animation Settings
//   const imageVariants = {
//     hidden: { opacity: 0, x: -50 },
//     visible: { 
//       opacity: 1, 
//       x: 0, 
//       transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } 
//     }
//   };

//   const containerVariants = {
//     hidden: { opacity: 0 },
//     visible: {
//       opacity: 1,
//       transition: { staggerChildren: 0.15, delayChildren: 0.1 }
//     }
//   };

//   const itemVariants = {
//     hidden: { opacity: 0, x: 40 },
//     visible: { 
//       opacity: 1, 
//       x: 0, 
//       transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } 
//     }
//   };

//   const checkItemVariants = {
//     hidden: { opacity: 0, x: 20 },
//     visible: { 
//       opacity: 1, 
//       x: 0, 
//       transition: { duration: 0.5, ease: "easeOut" } 
//     }
//   };

//   // Luxury Slow Scroll Trigger helper for the CTA button
//   const handleContactScroll = (e) => {
//     e.preventDefault();
//     const contactSection = document.querySelector('#contact');
//     if (contactSection) {
//       const targetPosition = contactSection.getBoundingClientRect().top + window.scrollY - 90;
//       const startPosition = window.scrollY;
//       const distance = targetPosition - startPosition;
      
//       let start = null;
//       const duration = 1600; // Match header custom timing speed

//       function easeInOutCubic(t, b, c, d) {
//         t /= d / 2;
//         if (t < 1) return c / 2 * t * t * t + b;
//         t -= 2;
//         return c / 2 * (t * t * t + 2) + b;
//       }

//       function animation(currentTime) {
//         if (start === null) start = currentTime;
//         const timeElapsed = currentTime - start;
//         const run = easeInOutCubic(timeElapsed, startPosition, distance, duration);
//         window.scrollTo(0, run);
//         if (timeElapsed < duration) requestAnimationFrame(animation);
//       }
//       requestAnimationFrame(animation);
//     }
//   };

//   return (
//     <section id="about" className="about-section">
//       <div className="container">
        
//         {/* Top Centered Section Header */}
//         <div className="about-global-header">
//           <motion.span 
//             initial={{ opacity: 0, y: 15 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             viewport={{ once: true, margin: "-15%" }}
//             className="about-tag-center"
//           >
//             {sectionLabel}
//           </motion.span>
//           <motion.h2 
//             initial={{ opacity: 0, y: 20 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             viewport={{ once: true, margin: "-15%" }}
//             transition={{ delay: 0.1 }}
//             className="about-title-center"
//           >
//             {sectionHeading}
//           </motion.h2>
//           <motion.p 
//             initial={{ opacity: 0, y: 20 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             viewport={{ once: true, margin: "-15%" }}
//             transition={{ delay: 0.2 }}
//             className="about-desc-center"
//           >
//             {sectionSub}
//           </motion.p>
//         </div>

//         {/* Main Two-Column Layout */}
//         <div className="about-main-grid">
          
//           {/* Left Column (45% Width Frame) */}
//           <motion.div 
//             className="about-left-col"
//             variants={imageVariants}
//             initial="hidden"
//             whileInView="visible"
//             viewport={{ once: true, margin: "-15%" }}
//           >
//             <div className="about-image-wrapper">
//               <Image 
//                 src="/images/hero-1.jpg" // Using your stunning heavy machinery printing asset directly
//                 alt="Tshirt Factory Production Facility"
//                 fill
//                 sizes="(max-width: 992px) 100vw, 45vw"
//                 className="about-img-node"
//                 priority
//               />
//             </div>
//           </motion.div>

//           {/* Right Column (55% Width Information Block) */}
//           <motion.div 
//             className="about-right-col"
//             variants={containerVariants}
//             initial="hidden"
//             whileInView="visible"
//             viewport={{ once: true, margin: "-15%" }}
//           >
//             <motion.span variants={itemVariants} className="about-side-tag">
//               {sectionLabel}
//             </motion.span>
            
//             <motion.h3 variants={itemVariants} className="about-side-heading">
//               {sectionHeading}
//             </motion.h3>

//             <div className="about-paragraphs-block">
//               {paragraphs.map((para, i) => (
//                 <motion.p key={i} variants={itemVariants} className="about-paragraph-text">
//                   {para}
//                 </motion.p>
//               ))}
//             </div>

//             {/* Micro Checklist Stack with Icons */}
//             <motion.ul className="about-checklist" variants={containerVariants}>
//               {checkListItems.map((item) => (
//                 <motion.li key={item} variants={checkItemVariants} className="about-check-item">
//                   <HiCheckCircle className="about-check-icon" />
//                   <span className="about-check-text">{item}</span>
//                 </motion.li>
//               ))}
//             </motion.ul>

//             {/* Premium CTA Trigger Option Button */}
//             <motion.div variants={itemVariants} className="about-cta-container">
//               <a href="#contact" onClick={handleContactScroll} className="about-btn-premium">
//                 Contact Us Today <HiArrowRight className="about-btn-arrow" />
//               </a>
//             </motion.div>
//           </motion.div>

//         </div>
//       </div>
//     </section>
//   );
// }