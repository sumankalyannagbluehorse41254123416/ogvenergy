// // //todo ============================ FAQ ======================================
// // "use client";

// // import { useState, useEffect, useRef } from "react";
// // import { fetchFAQData } from "@/lib/fetchFaqData";

// // interface FaqItem {
// //   id: number;
// //   question: string;
// //   answer: string;
// // }

// // export default function FaqSection() {
// //   const [faqs, setFaqs] = useState<FaqItem[]>([]);
// //   const [activeIndex, setActiveIndex] = useState<number | null>(null);
// //   const [categoryName, setCategoryName] = useState<string>("");
// //   const answerRefs = useRef<HTMLDivElement[]>([]);

// //   useEffect(() => {
// //     const fetchFaqData = async () => {
// //       try {
// //         const result = await fetchFAQData(
// //           {},
// //           "a0139b74-062a-4cba-af02-277fa1905793"
// //         );

// //         if (result?.faqs?.length > 0) {
// //           setCategoryName(result.faqs[0].categoryName || "FAQ");
// //           setFaqs(result.faqs[0].questions || []);
// //         }
// //       } catch (error) {
// //         console.error("Error fetching FAQ data:", error);
// //       }
// //     };
// //     fetchFaqData();
// //   }, []);
// //   const handleToggle = (index: number) => {
// //     setActiveIndex((prev) => (prev === index ? null : index));
// //   };

// //   return (
// //     <section className="faq-section">
// //       <h2 className="faq-title">{categoryName}</h2>
// //       <div className="faq-container">
// //         {faqs.map((item, index) => (
// //           <div
// //             key={item.id}
// //             className={`faq-item ${activeIndex === index ? "active" : ""}`}>
// //             <button
// //               className="faq-question"
// //               onClick={() => handleToggle(index)}>
// //               {item.question}
// //               <span className="icon">{activeIndex === index ? "–" : "+"}</span>
// //             </button>
// //             <div
// //               className="faq-answer"
// //               ref={(el) => {
// //                 if (el) answerRefs.current[index] = el;
// //               }}
// //               style={{
// //                 maxHeight:
// //                   activeIndex === index
// //                     ? `${answerRefs.current[index]?.scrollHeight}px`
// //                     : "0px",
// //               }}>
// //               <p>{item.answer}</p>
// //             </div>
// //           </div>
// //         ))}
// //       </div>
// //     </section>
// //   );
// // }
// "use client";

// import { useState, useRef, useEffect } from "react";

// interface FaqItem {
//   id: number;
//   question: string;
//   answer: string;
// }

// interface FaqPresentationProps {
//   categoryName: string;
//   faqs: FaqItem[];
// }

// export default function Faq({ categoryName, faqs }: FaqPresentationProps) {
//   const [activeIndex, setActiveIndex] = useState<number | null>(null);
//   const answerRefs = useRef<HTMLDivElement[]>([]);

//   const handleToggle = (index: number) => {
//     setActiveIndex((prev) => (prev === index ? null : index));
//   };

//   // If no FAQs, don't render anything
//   if (!faqs || faqs.length === 0) {
//     return null;
//   }

//   return (
//     <section className="faq-section">
//       <h2 className="faq-title">{categoryName}</h2>
//       <div className="faq-container">
//         {faqs.map((item, index) => (
//           <div
//             key={item.id}
//             className={`faq-item ${activeIndex === index ? "active" : ""}`}>
//             <button
//               className="faq-question"
//               onClick={() => handleToggle(index)}
//               aria-expanded={activeIndex === index}>
//               {item.question}
//               <span className="icon" aria-hidden="true">
//                 {activeIndex === index ? "–" : "+"}
//               </span>
//             </button>
//             <div
//               className="faq-answer"
//               ref={(el) => {
//                 if (el) answerRefs.current[index] = el;
//               }}
//               style={{
//                 maxHeight:
//                   activeIndex === index
//                     ? `${answerRefs.current[index]?.scrollHeight}px`
//                     : "0px",
//               }}
//               aria-hidden={activeIndex !== index}>
//               <p>{item.answer}</p>
//             </div>
//           </div>
//         ))}
//       </div>
//     </section>
//   );
// }
