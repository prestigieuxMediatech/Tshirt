"use client";

import { motion } from 'framer-motion';
import Image from 'next/image';
import { 
  HiOutlineUser, 
  HiOutlineEnvelope, 
  HiOutlinePhone, 
  HiOutlineBriefcase, 
  HiOutlineTag, 
  HiOutlineChatBubbleBottomCenterText, 
  HiOutlineMapPin,
  HiOutlineClock,
  HiOutlinePaperAirplane
} from 'react-icons/hi2';
import './Contact.css';

export default function Contact() {
  const sectionLabel = "GET IN TOUCH";
  const sectionHeading = "Request a Free Quote";
  const sectionSub = "We help businesses, restaurants, sports teams, events, clubs, and large organizations create premium custom apparel. Get your tailored production quote today.";

  const infoCards = [
    {
      id: 1,
      icon: <HiOutlineMapPin />,
      title: "Location",
      detail: "Calle Las Industrias, 14, Santa Cruz de Tenerife, Spain"
    },
    {
      id: 2,
      icon: <HiOutlinePhone />,
      title: "Phone",
      detail: "+34 922 123 456"
    },
    {
      id: 3,
      icon: <HiOutlineEnvelope />,
      title: "Email",
      detail: "orders@tshirtfactory.es"
    },
    {
      id: 4,
      icon: <HiOutlineClock />,
      title: "Business Hours",
      detail: "Monday - Friday | 09:00 - 18:00"
    }
  ];

  /* ========================================================
     SMOOTH KINETIC ANIMATIONS (Triggers exactly on user arrival)
     ======================================================== */
  
  // Header section smooth fade & lift
  const fadeUpHeader = {
    hidden: { opacity: 0, y: 40 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { duration: 1.2, ease: [0.16, 1, 0.3, 1] } 
    }
  };

  // Left Form slide-in with absolute smoothness
  const slideLeftForm = {
    hidden: { opacity: 0, y: 60, scale: 0.98 },
    visible: { 
      opacity: 1, 
      y: 0, 
      scale: 1,
      transition: { duration: 1.5, ease: [0.16, 1, 0.3, 1], delay: 0.1 } 
    }
  };

  // Right column cards staggered layout entrance
  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1, 
      transition: { staggerChildren: 0.15, delayChildren: 0.2 } 
    }
  };

  const cardSlideRight = {
    hidden: { opacity: 0, y: 30, scale: 0.97 },
    visible: { 
      opacity: 1, 
      y: 0, 
      scale: 1,
      transition: { duration: 1.2, ease: [0.16, 1, 0.3, 1] } 
    }
  };

  // Bottom Map smooth layout reveal
  const mapReveal = {
    hidden: { opacity: 0, y: 50 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { duration: 1.5, ease: [0.16, 1, 0.3, 1], delay: 0.3 } 
    }
  };

  return (
    <section id="contact" className="contact-section">
      <div className="contact-master-container">
        
        {/* Header Block */}
        <div className="contact-header-block">
          <motion.span 
            variants={fadeUpHeader} initial="hidden" whileInView="visible" 
            viewport={{ once: true, amount: 0.3, margin: "-50px" }}
            className="contact-mini-label"
          >
            {sectionLabel}
          </motion.span>
          <motion.h2 
            variants={fadeUpHeader} initial="hidden" whileInView="visible" 
            viewport={{ once: true, amount: 0.3, margin: "-50px" }}
            className="contact-main-title"
          >
            {sectionHeading}
          </motion.h2>
          <motion.p 
            variants={fadeUpHeader} initial="hidden" whileInView="visible" 
            viewport={{ once: true, amount: 0.3, margin: "-50px" }}
            className="contact-sub-paragraph"
          >
            {sectionSub}
          </motion.p>
        </div>

        {/* Grid Layout Framework */}
        <div className="contact-layout-grid">
          
          {/* Left Side: Form Framework */}
          <motion.div 
            className="contact-form-wrapper"
            variants={slideLeftForm} initial="hidden" whileInView="visible" 
            viewport={{ once: true, amount: 0.2, margin: "-100px" }} // Triggers only when 20% form hits screen view
          >
            <form className="contact-actual-form" onSubmit={(e) => e.preventDefault()}>
              <div className="contact-form-row">
                <div className="contact-input-group">
                  <label htmlFor="fullname" className="contact-field-label">Full Name</label>
                  <div className="contact-field-inner">
                    <HiOutlineUser className="contact-field-icon" />
                    <input type="text" id="fullname" placeholder="Enter your full name" required className="contact-input-node" />
                  </div>
                </div>
                <div className="contact-input-group">
                  <label htmlFor="email" className="contact-field-label">Email Address</label>
                  <div className="contact-field-inner">
                    <HiOutlineEnvelope className="contact-field-icon" />
                    <input type="email" id="email" placeholder="Enter your email address" required className="contact-input-node" />
                  </div>
                </div>
              </div>

              <div className="contact-form-row">
                <div className="contact-input-group">
                  <label htmlFor="phone" className="contact-field-label">Phone Number</label>
                  <div className="contact-field-inner">
                    <HiOutlinePhone className="contact-field-icon" />
                    <input type="tel" id="phone" placeholder="Enter your phone number" required className="contact-input-node" />
                  </div>
                </div>
                <div className="contact-input-group">
                  <label htmlFor="company" className="contact-field-label">Company Name (Optional)</label>
                  <div className="contact-field-inner">
                    <HiOutlineBriefcase className="contact-field-icon" />
                    <input type="text" id="company" placeholder="Company Name (Optional)" className="contact-input-node" />
                  </div>
                </div>
              </div>

              <div className="contact-input-group full-width-row">
                <label htmlFor="subject" className="contact-field-label">Subject</label>
                <div className="contact-field-inner">
                  <HiOutlineTag className="contact-field-icon" />
                  <input type="text" id="subject" placeholder="Project Subject" required className="contact-input-node" />
                </div>
              </div>

              <div className="contact-input-group full-width-row">
                <label htmlFor="message" className="contact-field-label">Message</label>
                <div className="contact-field-inner text-area-inner">
                  <HiOutlineChatBubbleBottomCenterText className="contact-field-icon text-area-icon" />
                  <textarea id="message" rows="6" placeholder="Tell us about your printing requirements..." required className="contact-textarea-node"></textarea>
                </div>
              </div>

              <div className="contact-submit-area full-width-row">
                <motion.button 
                  type="submit" className="contact-cta-button"
                  whileHover={{ scale: 1.012, translateY: -2 }}
                  whileTap={{ scale: 0.99 }}
                >
                  Request Free Quote <HiOutlinePaperAirplane className="contact-btn-submit-icon" />
                </motion.button>
                <span className="contact-sla-text">We usually respond within 24 hours.</span>
              </div>
            </form>
          </motion.div>

          {/* Right Side: Contact Info Cards & Synchronized Level Image */}
          <div className="contact-trust-column">
            <motion.div 
              className="contact-cards-stack"
              variants={staggerContainer} initial="hidden" whileInView="visible" 
              viewport={{ once: true, amount: 0.2, margin: "-100px" }}
            >
              {infoCards.map((card) => (
                <motion.div 
                  key={card.id} className="contact-info-card"
                  variants={cardSlideRight}
                  whileHover={{ y: -3, borderColor: "#f2a900" }}
                >
                  <div className="contact-card-icon-frame">{card.icon}</div>
                  <div className="contact-card-details">
                    <h3 className="contact-card-heading">{card.title}</h3>
                    <p className="contact-card-description">{card.detail}</p>
                  </div>
                </motion.div>
              ))}

              {/* Dynamic Bottom Balance Anchor Image - Inside motion tracker to slide up beautifully */}
              <motion.div className="contact-level-anchor-image-wrapper" variants={cardSlideRight}>
                <Image 
                  src="/images/contact-banner.png" 
                  alt="Production Quality Standards"
                  fill
                  sizes="(max-width: 992px) 100vw, 40vw"
                  className="contact-level-img-node"
                  priority
                />
              </motion.div>
            </motion.div>
          </div>

        </div>

        {/* Embedded Google Map Workshop Block */}
        <motion.div 
          className="contact-map-frame-wrapper"
          variants={mapReveal} initial="hidden" whileInView="visible" 
          viewport={{ once: true, amount: 0.1 }}
        >
          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3507.034789523455!2d-16.3150534!3d28.4483713!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjjCsDI2JzU0LjEiTiAxNsKwMTgnNTQuMiJX!5e0!3m2!1sen!2ses!4v1710000000000!5m2!1sen!2ses"
            className="contact-map-iframe"
            allowFullScreen="" 
            loading="lazy" 
            referrerPolicy="no-referrer-when-downgrade"
            title="Location HQ Map"
          ></iframe>
        </motion.div>

      </div>
    </section>
  );
}






























































// "use client";

// import { motion } from 'framer-motion';
// import Image from 'next/image';
// import { 
//   HiOutlineUser, 
//   HiOutlineEnvelope, 
//   HiOutlinePhone, 
//   HiOutlineBriefcase, 
//   HiOutlineTag, 
//   HiOutlineChatBubbleBottomCenterText, 
//   HiOutlineMapPin,
//   HiOutlineClock,
//   HiOutlinePaperAirplane
// } from 'react-icons/hi2';
// import './Contact.css';

// export default function Contact() {
//   const sectionLabel = "GET IN TOUCH";
//   const sectionHeading = "Request a Free Quote";
//   const sectionSub = "We help businesses, restaurants, sports teams, events, clubs, and large organizations create premium custom apparel. Get your tailored production quote today.";

//   const infoCards = [
//     {
//       id: 1,
//       icon: <HiOutlineMapPin />,
//       title: "Location",
//       detail: "Calle Las Industrias, 14, Santa Cruz de Tenerife, Spain"
//     },
//     {
//       id: 2,
//       icon: <HiOutlinePhone />,
//       title: "Phone",
//       detail: "+34 922 123 456"
//     },
//     {
//       id: 3,
//       icon: <HiOutlineEnvelope />,
//       title: "Email",
//       detail: "orders@tshirtfactory.es"
//     },
//     {
//       id: 4,
//       icon: <HiOutlineClock />,
//       title: "Business Hours",
//       detail: "Monday - Friday | 09:00 - 18:00"
//     }
//   ];

//   // Animations
//   const fadeUpHeader = {
//     hidden: { opacity: 0, y: 30 },
//     visible: { opacity: 1, y: 0, transition: { duration: 1.0, ease: [0.16, 1, 0.3, 1] } }
//   };

//   const slideLeftForm = {
//     hidden: { opacity: 0, x: -40 },
//     visible: { opacity: 1, x: 0, transition: { duration: 1.2, ease: [0.16, 1, 0.3, 1] } }
//   };

//   const staggerContainer = {
//     hidden: { opacity: 0 },
//     visible: { opacity: 1, transition: { staggerChildren: 0.12 } }
//   };

//   const cardSlideRight = {
//     hidden: { opacity: 0, x: 40 },
//     visible: { opacity: 1, x: 0, transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1] } }
//   };

//   return (
//     <section id="contact" className="contact-section">
//       <div className="contact-master-container">
        
//         {/* Header */}
//         <div className="contact-header-block">
//           <motion.span 
//             variants={fadeUpHeader} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-20%" }}
//             className="contact-mini-label"
//           >
//             {sectionLabel}
//           </motion.span>
//           <motion.h2 
//             variants={fadeUpHeader} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-20%" }}
//             className="contact-main-title"
//           >
//             {sectionHeading}
//           </motion.h2>
//           <motion.p 
//             variants={fadeUpHeader} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-20%" }}
//             className="contact-sub-paragraph"
//           >
//             {sectionSub}
//           </motion.p>
//         </div>

//         {/* Grid Layout */}
//         <div className="contact-layout-grid">
          
//           {/* Left Side: Form */}
//           <motion.div 
//             className="contact-form-wrapper"
//             variants={slideLeftForm} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-20%" }}
//           >
//             <form className="contact-actual-form" onSubmit={(e) => e.preventDefault()}>
//               <div className="contact-form-row">
//                 <div className="contact-input-group">
//                   <label htmlFor="fullname" className="contact-field-label">Full Name</label>
//                   <div className="contact-field-inner">
//                     <HiOutlineUser className="contact-field-icon" />
//                     <input type="text" id="fullname" placeholder="Enter your full name" required className="contact-input-node" />
//                   </div>
//                 </div>
//                 <div className="contact-input-group">
//                   <label htmlFor="email" className="contact-field-label">Email Address</label>
//                   <div className="contact-field-inner">
//                     <HiOutlineEnvelope className="contact-field-icon" />
//                     <input type="email" id="email" placeholder="Enter your email address" required className="contact-input-node" />
//                   </div>
//                 </div>
//               </div>

//               <div className="contact-form-row">
//                 <div className="contact-input-group">
//                   <label htmlFor="phone" className="contact-field-label">Phone Number</label>
//                   <div className="contact-field-inner">
//                     <HiOutlinePhone className="contact-field-icon" />
//                     <input type="tel" id="phone" placeholder="Enter your phone number" required className="contact-input-node" />
//                   </div>
//                 </div>
//                 <div className="contact-input-group">
//                   <label htmlFor="company" className="contact-field-label">Company Name (Optional)</label>
//                   <div className="contact-field-inner">
//                     <HiOutlineBriefcase className="contact-field-icon" />
//                     <input type="text" id="company" placeholder="Company Name (Optional)" className="contact-input-node" />
//                   </div>
//                 </div>
//               </div>

//               <div className="contact-input-group full-width-row">
//                 <label htmlFor="subject" className="contact-field-label">Subject</label>
//                 <div className="contact-field-inner">
//                   <HiOutlineTag className="contact-field-icon" />
//                   <input type="text" id="subject" placeholder="Project Subject" required className="contact-input-node" />
//                 </div>
//               </div>

//               <div className="contact-input-group full-width-row">
//                 <label htmlFor="message" className="contact-field-label">Message</label>
//                 <div className="contact-field-inner text-area-inner">
//                   <HiOutlineChatBubbleBottomCenterText className="contact-field-icon text-area-icon" />
//                   <textarea id="message" rows="6" placeholder="Tell us about your printing requirements..." required className="contact-textarea-node"></textarea>
//                 </div>
//               </div>

//               <div className="contact-submit-area full-width-row">
//                 <motion.button 
//                   type="submit" className="contact-cta-button"
//                   whileHover={{ scale: 1.012, translateY: -2 }}
//                   whileTap={{ scale: 0.99 }}
//                 >
//                   Request Free Quote <HiOutlinePaperAirplane className="contact-btn-submit-icon" />
//                 </motion.button>
//                 <span className="contact-sla-text">We usually respond within 24 hours.</span>
//               </div>
//             </form>
//           </motion.div>

//           {/* Right Side: Info & Level Alignment Image */}
//           <div className="contact-trust-column">
//             <motion.div 
//               className="contact-cards-stack"
//               variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-20%" }}
//             >
//               {infoCards.map((card) => (
//                 <motion.div 
//                   key={card.id} className="contact-info-card"
//                   variants={cardSlideRight}
//                   whileHover={{ y: -3, borderColor: "#f2a900" }}
//                 >
//                   <div className="contact-card-icon-frame">{card.icon}</div>
//                   <div className="contact-card-details">
//                     <h3 className="contact-card-heading">{card.title}</h3>
//                     <p className="contact-card-description">{card.detail}</p>
//                   </div>
//                 </motion.div>
//               ))}
//             </motion.div>

//             {/* Directly Aligning Image Frame (Pill points removed smoothly) */}
//             <div className="contact-level-anchor-image-wrapper">
//               <Image 
//                 src="/images/contact-banner.png" 
//                 alt="Production Quality Standards"
//                 fill
//                 sizes="(max-width: 992px) 100vw, 40vw"
//                 className="contact-level-img-node"
//                 priority
//               />
//             </div>
//           </div>

//         </div>

//         {/* Map */}
//         <div className="contact-map-frame-wrapper">
//           <iframe 
//             src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3507.034789523455!2d-16.3150534!3d28.4483713!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjjCsDI2JzU0LjEiTiAxNsKwMTgnNTQuMiJX!5e0!3m2!1sen!2ses!4v1710000000000!5m2!1sen!2ses"
//             className="contact-map-iframe"
//             allowFullScreen="" 
//             loading="lazy" 
//             referrerPolicy="no-referrer-when-downgrade"
//             title="Location HQ Map"
//           ></iframe>
//         </div>

//       </div>
//     </section>
//   );
// }