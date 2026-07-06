"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { HiChevronLeft, HiChevronRight } from "react-icons/hi";
import "./Hero.css";

const slidesData = [
  {
    desktop: "/images/hero1-desktop.png",
    tablet: "/images/hero1-tablet.png",
    mobile: "/images/hero1-mobile.png",
    alt: "Print Solutions Hero Banner"
  },
  {
    desktop: "/images/hero2-desktop.png",
    tablet: "/images/hero2-tablet.png",
    mobile: "/images/hero2-mobile.png",
    alt: "Apparel and Sectors Hero Banner"
  },
  {
    desktop: "/images/hero3-desktop.png",
    tablet: "/images/hero3-tablet.png",
    mobile: "/images/hero3-mobile.png",
    alt: "Future Hero Banner 3"
  },
  {
    desktop: "/images/hero4-desktop.png",
    tablet: "/images/hero4-tablet.png",
    mobile: "/images/hero4-mobile.png",
    alt: "Future Hero Banner 4"
  },
  {
    desktop: "/images/hero5-desktop.png",
    tablet: "/images/hero5-tablet.png",
    mobile: "/images/hero5-mobile.png",
    alt: "Future Hero Banner 5"
  },



  {
    desktop: "/images/hero6-desktop.png",
    tablet: "/images/hero6-tablet.png",
    alt: "Future Hero Banner 6"
  }
];

export default function Hero() {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(0);

  const handleNext = useCallback(() => {
    setDirection(1);
    setCurrent((prev) => (prev + 1) % slidesData.length);
  }, []);

  const handlePrev = () => {
    setDirection(-1);
    setCurrent((prev) => (prev - 1 + slidesData.length) % slidesData.length);
  };

  // Auto cycle every 2.5 seconds
  useEffect(() => {
    const timer = setInterval(handleNext, 1800);
    return () => clearInterval(timer);
  }, [handleNext]);

  const slideVariants = {
    enter: (dir) => ({
      opacity: 0,
      x: dir > 0 ? 30 : -30
    }),
    center: {
      zIndex: 1,
      opacity: 1,
      x: 0,
      transition: { duration: 0.8, ease: "easeInOut" }
    },
    exit: (dir) => ({
      zIndex: 0,
      opacity: 0,
      x: dir > 0 ? -30 : 30,
      transition: { duration: 0.6, ease: "easeInOut" }
    })
  };

  return (
    <section className="hero-section" aria-label="Hero Banner Slideshow">
      <div className="hero-slider-wrapper">
        <AnimatePresence initial={false} custom={direction} mode="popLayout">
          <motion.div
            key={current}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            className="hero-slide-track"
          >
            <picture>
              <source
                srcSet={slidesData[current].mobile}
                media="(max-width: 767px)"
              />
              <source
                srcSet={slidesData[current].tablet}
                media="(max-width: 1199px)"
              />
              <img
                src={slidesData[current].desktop}
                alt={slidesData[current].alt}
                /* Class fires ONLY on the first image before any sliding interaction */
                className={`hero-image ${current === 0 && direction === 0 ? "hero-entrance-slide" : ""}`}
              />
            </picture>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Navigation Arrows */}
      <button
        className="slider-arrow arrow-left"
        onClick={handlePrev}
        aria-label="Previous Slide"
      >
        <HiChevronLeft />
      </button>
      <button
        className="slider-arrow arrow-right"
        onClick={handleNext}
        aria-label="Next Slide"
      >
        <HiChevronRight />
      </button>

      {/* Pagination Dots */}
      <div className="slider-dots">
        {slidesData.map((_, index) => (
          <button
            key={index}
            className={`slider-dot ${
              index === current ? "slider-dot--active" : ""
            }`}
            onClick={() => {
              setDirection(index > current ? 1 : -1);
              setCurrent(index);
            }}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </section>
  );
}































































// "use client";

// import { useState, useEffect, useCallback } from "react";
// import { motion, AnimatePresence } from "framer-motion";
// import { HiChevronLeft, HiChevronRight } from "react-icons/hi";
// import "./Hero.css";

// // 6 Slides with responsive image sets
// const slidesData = [
//   {
//     desktop: "/images/hero1-desktop.png",
//     tablet: "/images/hero1-tablet.png",
//     mobile: "/images/hero1-mobile.png",
//     alt: "Print Solutions Hero Banner"
//   },
//   {
//     desktop: "/images/hero2-desktop.png",
//     tablet: "/images/hero2-tablet.png",
//     mobile: "/images/hero2-mobile.png",
//     alt: "Apparel and Sectors Hero Banner"
//   },
//   {
//     desktop: "/images/hero3-desktop.png",
//     tablet: "/images/hero3-tablet.png",
//     mobile: "/images/hero3-mobile.png",
//     alt: "Future Hero Banner 3"
//   },
//   {
//     desktop: "/images/hero4-desktop.png",
//     tablet: "/images/hero4-tablet.png",
//     mobile: "/images/hero4-mobile.png",
//     alt: "Future Hero Banner 4"
//   },
//   {
//     desktop: "/images/hero5-desktop.png",
//     tablet: "/images/hero5-tablet.png",
//     mobile: "/images/hero5-mobile.png",
//     alt: "Future Hero Banner 5"
//   },
//   {
//     desktop: "/images/hero6-desktop.png",
//     tablet: "/images/hero6-tablet.png",
//     mobile: "/images/hero6-mobile.png",
//     alt: "Future Hero Banner 6"
//   }
// ];

// export default function Hero() {
//   const [current, setCurrent] = useState(0);
//   const [direction, setDirection] = useState(0);

//   const handleNext = useCallback(() => {
//     setDirection(1);
//     setCurrent((prev) => (prev + 1) % slidesData.length);
//   }, []);

//   const handlePrev = () => {
//     setDirection(-1);
//     setCurrent((prev) => (prev - 1 + slidesData.length) % slidesData.length);
//   };

//   // Auto cycle every 8 seconds (premium smooth cycle)
//   useEffect(() => {
//     const timer = setInterval(handleNext, 2500);
//     return () => clearInterval(timer);
//   }, [handleNext]);

//   const slideVariants = {
//     enter: (dir) => ({
//       opacity: 0,
//       x: dir > 0 ? 30 : -30
//     }),
//     center: {
//       zIndex: 1,
//       opacity: 1,
//       x: 0,
//       transition: { duration: 0.8, ease: "easeInOut" }
//     },
//     exit: (dir) => ({
//       zIndex: 0,
//       opacity: 0,
//       x: dir > 0 ? -30 : 30,
//       transition: { duration: 0.6, ease: "easeInOut" }
//     })
//   };

//   return (
//     <section className="hero-section" aria-label="Hero Banner Slideshow">
//       <div className="hero-slider-wrapper">
//         <AnimatePresence initial={false} custom={direction} mode="popLayout">
//           <motion.div
//             key={current}
//             custom={direction}
//             variants={slideVariants}
//             initial="enter"
//             animate="center"
//             exit="exit"
//             className="hero-slide-track"
//           >
//             <picture>
//               {/* Mobile first */}
//               <source
//                 srcSet={slidesData[current].mobile}
//                 media="(max-width: 767px)"
//               />
//               <source
//                 srcSet={slidesData[current].tablet}
//                 media="(max-width: 1199px)"
//               />
//               <img
//                 src={slidesData[current].desktop}
//                 alt={slidesData[current].alt}
//                 className="hero-image"
//                 loading="lazy"
//               />
//             </picture>
//           </motion.div>
//         </AnimatePresence>
//       </div>

//       {/* Navigation Arrows */}
//       <button
//         className="slider-arrow arrow-left"
//         onClick={handlePrev}
//         aria-label="Previous Slide"
//       >
//         <HiChevronLeft />
//       </button>
//       <button
//         className="slider-arrow arrow-right"
//         onClick={handleNext}
//         aria-label="Next Slide"
//       >
//         <HiChevronRight />
//       </button>

//       {/* Pagination Dots */}
//       <div className="slider-dots">
//         {slidesData.map((_, index) => (
//           <button
//             key={index}
//             className={`slider-dot ${
//               index === current ? "slider-dot--active" : ""
//             }`}
//             onClick={() => {
//               setDirection(index > current ? 1 : -1);
//               setCurrent(index);
//             }}
//             aria-label={`Go to slide ${index + 1}`}
//           />
//         ))}
//       </div>
//     </section>
//   );
// }






























































// "use client";

// import { useState, useEffect, useCallback } from 'react';
// import { motion, AnimatePresence } from 'framer-motion';
// import { HiChevronLeft, HiChevronRight } from 'react-icons/hi';
// import './Hero.css';

// // 5 to 6 Image Map Configuration Setup
// const slidesData = [
//   { bgClass: "slide-1" }, // Maps to hero-1.jpg (Print Solutions)
//   { bgClass: "slide-2" }, // Maps to hero-2.jpg (Apparel / Sectors)
//   { bgClass: "slide-3" }, // For future hero-3.jpg (Currently mapped to 1)
//   { bgClass: "slide-4" }, // For future hero-4.jpg (Currently mapped to 2)
//   { bgClass: "slide-5" }, // For future hero-5.jpg (Currently mapped to 1)
//   { bgClass: "slide-6" }  // For future hero-6.jpg (Currently mapped to 2)
// ];

// export default function Hero() {
//   const [current, setCurrent] = useState(0);
//   const [direction, setDirection] = useState(0);

//   const handleNext = useCallback(() => {
//     setDirection(1);
//     setCurrent((prev) => (prev + 1) % slidesData.length);
//   }, []);

//   const handlePrev = () => {
//     setDirection(-1);
//     setCurrent((prev) => (prev - 1 + slidesData.length) % slidesData.length);
//   };

//   // Slow Premium Motion Cycle: Auto changes every 8 seconds
//   useEffect(() => {
//     const timer = setInterval(handleNext, 2500);
//     return () => clearInterval(timer);
//   }, [handleNext]);

//   const slideVariants = {
//     enter: (dir) => ({
//       opacity: 0,
//       x: dir > 0 ? 30 : -30
//     }),
//     center: {
//       zIndex: 1,
//       opacity: 1,
//       x: 0,
//       transition: { duration: 0.8, ease: "easeInOut" } // Slow premium organic transition
//     },
//     exit: (dir) => ({
//       zIndex: 0,
//       opacity: 0,
//       x: dir > 0 ? -30 : 30,
//       transition: { duration: 0.6, ease: "easeInOut" }
//     })
//   };

//   return (
//     <section className="hero-section" aria-label="Hero Banner Slideshow">
//       <div className="hero-slider-wrapper">
//         <AnimatePresence initial={false} custom={direction} mode="popLayout">
//           <motion.div
//             key={current}
//             custom={direction}
//             variants={slideVariants}
//             initial="enter"
//             animate="center"
//             exit="exit"
//             className={`hero-slide-track ${slidesData[current].bgClass}`}
//           />
//         </AnimatePresence>
//       </div>

//       {/* Re-enabled Classic Slider Manual Controls */}
//       <button className="slider-arrow arrow-left" onClick={handlePrev} aria-label="Previous Slide">
//         <HiChevronLeft />
//       </button>
//       <button className="slider-arrow arrow-right" onClick={handleNext} aria-label="Next Slide">
//         <HiChevronRight />
//       </button>

//       {/* Discrete bottom navigation dots */}
//       <div className="slider-dots">
//         {slidesData.map((_, index) => (
//           <button
//             key={index}
//             className={`slider-dot ${index === current ? 'slider-dot--active' : ''}`}
//             onClick={() => {
//               setDirection(index > current ? 1 : -1);
//               setCurrent(index);
//             }}
//             aria-label={`Go to slide ${index + 1}`}
//           />
//         ))}
//       </div>
//     </section>
//   );
// }