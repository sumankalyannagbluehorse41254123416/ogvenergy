// export default function Intro() {
//   return (
//     <div className="Intro">
//       <h1 className="Intro-Title">Vision</h1>
//       <p className="Intro-Details">
//         From inception to delivery we navigate through complex environments in the whole spectrum of the hydrocarbon
//         value chain securing reliable supply at competitive prices.
//       </p>
//     </div>
//   )
// }
// "use client";
// import { fetchPageData } from "@/lib/fetchHomePageData";
// // import axios from "axios";
// import { useEffect, useState } from "react";
// type SectionType = {};
// export default function Intro() {
//   const [title, setTitle] = useState<string>("");
//   const [description, setDescription] = useState<string>("");

//   const initialFetch = async () => {
//     try {
//       const result = await fetchPageData(
//         {},
//         "08cd05cf-1681-4ae2-a3a1-942abc89aed8"
//       );
//       const introSection = result?.pageItemdataWithSubsection?.find(
//         (item: any) => item.id === 28
//       );
//       if (introSection) {
//         setTitle(introSection.title);
//         setDescription(introSection.shortDescription);
//       }
//     } catch (error) {
//       console.log("Error fetching", error);
//     }
//   };

//   useEffect(() => {
//     initialFetch();
//   }, []);
//   if (!title && !description) {
//     return null;
//   }
//   return (
//     <div className="Intro">
//       <h2 className="Intro-Title">{title}</h2>
//       <p
//         className="Intro-Details"
//         dangerouslySetInnerHTML={{ __html: description }}
//       />
//     </div>
//   );
// }

// components/IntroPresentation.tsx (Client Component)
"use client";

interface IntroPresentationProps {
  title: string;
  description: string;
}

export default function Intro({ title, description }: IntroPresentationProps) {
  if (!title && !description) {
    return null;
  }

  return (
    <div className="Intro">
      <h2 className="Intro-Title">{title}</h2>
      <div
        className="Intro-Details"
        dangerouslySetInnerHTML={{ __html: description }}
      />
    </div>
  );
}
