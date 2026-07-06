"use client";

import { motion } from 'framer-motion';
import { HiOutlineCalendarDays, HiOutlineBriefcase, HiOutlineUsers, HiOutlineBuildingOffice2 } from 'react-icons/hi2';
import './Trust.css';

export default function Trust() {
  const sectionLabel = "WHY CHOOSE US";
  const sectionHeading = "Why Customers Trust Us";
  const sectionSub = "Building long-term partnerships across Tenerife through transparent metrics, veteran industry expertise, and uncompromised quality controls.";

  const trustCards = [
    {
      id: 1,
      icon: <HiOutlineCalendarDays />,
      number: "1996",
      title: "Established Since",
      desc: "Trusted T-shirt printing company serving Tenerife since 1996."
    },
    {
      id: 2,
      icon: <HiOutlineBriefcase />,
      number: "30+",
      title: "Years of Experience",
      desc: "Decades of industry expertise delivering reliable printing solutions."
    },
    {
      id: 3,
      icon: <HiOutlineUsers />,
      number: "4",
      title: "Skilled Professionals",
      desc: "Dedicated experts managing every stage of production with precision."
    },
    {
      id: 4,
      icon: <HiOutlineBuildingOffice2 />,
      number: "100%",
      title: "In-House Production",
      desc: "Every project is produced in-house for complete quality control and faster delivery."
    }
  ];

  // Seamless Stagger Animation Configurations
  const sectionVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 1.0, ease: [0.16, 1, 0.3, 1] }
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.2 }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 35 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1] }
    }
  };

  return (
    <section id="trust" className="trust-section">
      <div className="container trust-container-wrap">
        
        {/* Section Header with Premium White Hierarchy */}
        <motion.div 
          className="trust-global-header"
          variants={sectionVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-20%" }}
        >
          <span className="trust-tag-center">{sectionLabel}</span>
          <h2 className="trust-title-center">{sectionHeading}</h2>
          <p className="trust-desc-center">{sectionSub}</p>
        </motion.div>

        {/* Master Staggered Dark Premium Grid */}
        <motion.div 
          className="trust-master-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-15%" }}
        >
          {trustCards.map((card) => (
            <motion.div 
              key={card.id} 
              className="trust-card-node"
              variants={cardVariants}
              whileHover={{ 
                y: -8, 
                scale: 1.03,
                boxShadow: "0 20px 40px rgba(0, 0, 0, 0.6)" 
              }}
            >
              <div className="trust-icon-wrapper">
                {card.icon}
              </div>
              <h3 className="trust-card-stat">{card.number}</h3>
              <h4 className="trust-card-title">{card.title}</h4>
              <p className="trust-card-desc">{card.desc}</p>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}


























































// "use client";

// import { motion } from 'framer-motion';
// import { HiOutlineCalendarDays, HiOutlineBriefcase, HiOutlineUsers, HiOutlineBuildingOffice2 } from 'react-icons/hi2';
// import './Trust.css';

// export default function Trust() {
//   const sectionLabel = "WHY CHOOSE US";
//   const sectionHeading = "Why Customers Trust Us";
//   const sectionSub = "Building long-term partnerships across Tenerife through transparent metrics, veteran industry expertise, and uncompromised quality controls.";

//   const trustCards = [
//     {
//       id: 1,
//       icon: <HiOutlineCalendarDays />,
//       number: "1996",
//       title: "Established Since",
//       desc: "Trusted T-shirt printing company serving Tenerife since 1996."
//     },
//     {
//       id: 2,
//       icon: <HiOutlineBriefcase />,
//       number: "30+",
//       title: "Years of Experience",
//       desc: "Decades of industry expertise delivering reliable printing solutions."
//     },
//     {
//       id: 3,
//       icon: <HiOutlineUsers />,
//       number: "4",
//       title: "Skilled Professionals",
//       desc: "Dedicated experts managing every stage of production with precision."
//     },
//     {
//       id: 4,
//       icon: <HiOutlineBuildingOffice2 />,
//       number: "100%",
//       title: "In-House Production",
//       desc: "Every project is produced in-house for complete quality control and faster delivery."
//     }
//   ];

//   // Elite Slow Scroll Trigger Settings
//   const sectionVariants = {
//     hidden: { opacity: 0, y: 40 },
//     visible: {
//       opacity: 1,
//       y: 0,
//       transition: { duration: 1.2, ease: [0.16, 1, 0.3, 1] }
//     }
//   };

//   const containerVariants = {
//     hidden: { opacity: 0 },
//     visible: {
//       opacity: 1,
//       transition: { staggerChildren: 0.15, delayChildren: 0.2 }
//     }
//   };

//   const cardVariants = {
//     hidden: { opacity: 0, y: 30 },
//     visible: {
//       opacity: 1,
//       y: 0,
//       transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1] }
//     }
//   };

//   return (
//     <section id="trust" className="trust-section">
//       <div className="container trust-container-wrap">
        
//         {/* Section Header */}
//         <motion.div 
//           className="trust-global-header"
//           variants={sectionVariants}
//           initial="hidden"
//           whileInView="visible"
//           viewport={{ once: true, margin: "-20%" }}
//         >
//           <span className="trust-tag-center">{sectionLabel}</span>
//           <h2 className="trust-title-center">{sectionHeading}</h2>
//           <p className="trust-desc-center">{sectionSub}</p>
//         </motion.div>

//         {/* Master Staggered Responsive Grid */}
//         <motion.div 
//           className="trust-master-grid"
//           variants={containerVariants}
//           initial="hidden"
//           whileInView="visible"
//           viewport={{ once: true, margin: "-15%" }}
//         >
//           {trustCards.map((card) => (
//             <motion.div 
//               key={card.id} 
//               className="trust-card-node"
//               variants={cardVariants}
//               whileHover={{ 
//                 y: -8, 
//                 scale: 1.03,
//                 boxShadow: "0 20px 40px rgba(0, 0, 0, 0.06)" 
//               }}
//             >
//               <div className="trust-icon-wrapper">
//                 {card.icon}
//               </div>
//               <h3 className="trust-card-stat">{card.number}</h3>
//               <h4 className="trust-card-title">{card.title}</h4>
//               <p className="trust-card-desc">{card.desc}</p>
//             </motion.div>
//           ))}
//         </motion.div>

//       </div>
//     </section>
//   );
// }