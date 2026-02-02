// "use client";

// import { useState, useEffect } from "react";
// import Image from "next/image";

// export default function ClientSlider({ slides }: { slides: any[] }) {
//   const [currentSlide, setCurrentSlide] = useState(0);

//   useEffect(() => {
//     if (slides.length === 0) return;

//     const interval = setInterval(() => {
//       setCurrentSlide((prev) => (prev + 1) % slides.length);
//     }, 8000);

//     return () => clearInterval(interval);
//   }, [slides]);

//   if (slides.length === 0) {
//     return <div>No banners available</div>;
//   }

//   return (
//     <div className="Intro-Slides-Container">
//       {slides.map((slide, index) => (
//         <div
//           key={slide.uuid || index}
//           className={`Intro-Slide ${
//             index === currentSlide ? "Intro-Fade" : ""
//           }`}
//           style={{ display: index === currentSlide ? "block" : "none" }}>
//           <div className="slider_hero_content">
//             <h1>Connecting Businesses to a World of Global Energys</h1>
//             <p>
//               We deliver smarter Global Energy Solutions by connecting
//               businesses to international crude oil, LPG, and fuel oil markets
//               with trusted expertise and reliable growth.
//             </p>
//             <a href="#" className="cta_button_slider">
//               Explore Our Solutions
//             </a>
//           </div>
//           <Image
//             src={slide.desktopImage}
//             alt={slide.title || `banner-${index + 1}`}
//             width={1600}
//             height={600}
//             priority={index === 0}
//             style={{ width: "100%", height: "auto" }}
//           />
//         </div>
//       ))}
//     </div>
//   );
// }
