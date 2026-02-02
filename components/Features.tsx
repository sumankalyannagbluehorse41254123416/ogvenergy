// "use client";
// import Image from "next/image";
// import { useEffect, useState } from "react";
// import { fetchPageData } from "@/lib/fetchHomePageData";

// type SubsectionType = {
//   id?: number;
//   title: string;
//   description: string;
//   image: string;
// };

// export default function Features() {
//   const [sectionTitle, setSectionTitle] = useState<string>("");
//   const [sectionDesc, setSectionDesc] = useState<string>("");
//   const [features, setFeatures] = useState<SubsectionType[]>([]);

//   const initialFetch = async () => {
//     try {
//       const result = await fetchPageData(
//         {},
//         "08cd05cf-1681-4ae2-a3a1-942abc89aed8"
//       );

//       const section = result?.pageItemdataWithSubsection?.find(
//         (item: any) => item.id === 33
//       );

//       if (section) {
//         setSectionTitle(section.title || "Features");
//         setSectionDesc(section.shortDescription || "No description");

//         const sorted = (section.subsections || []).sort(
//           (a: any, b: any) => (b.id || 0) - (a.id || 0)
//         );

//         setFeatures(sorted);
//       }
//     } catch (error) {
//       console.error("Error fetching features:", error);
//     }
//   };

//   useEffect(() => {
//     initialFetch();
//   }, []);

//   if (!sectionTitle || features.length === 0) return null;

//   return (
//     <div className="Feature">
//       <p className="Common-Head2">{sectionTitle}</p>

//       <div
//         className="Feature-Title"
//         dangerouslySetInnerHTML={{ __html: sectionDesc }}
//       />

//       <div className="Feature-Items-Container">
//         {features.map((feature) => (
//           <div key={feature.id || feature.title} className="Feature-Item">
//             <Image
//               src={feature.image || "/no-image.png"}
//               alt={feature.title || "Untitled"}
//               width={70}
//               height={70}
//               style={{ width: "auto", height: "70px" }}
//             />
//             <p className="Title">{feature.title}</p>
//             <div
//               className="Details"
//               dangerouslySetInnerHTML={{ __html: feature.description }}
//             />
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }

// components/FeaturesPresentation.tsx (Client Component)
"use client";

import Image from "next/image";

type SubsectionType = {
  id?: number;
  title: string;
  description: string;
  image: string;
};

interface FeaturesPresentationProps {
  sectionTitle: string;
  sectionDesc: string;
  features: SubsectionType[];
}

export default function Features({
  sectionTitle,
  sectionDesc,
  features,
}: FeaturesPresentationProps) {
  // Client-side rendering check
  if (!sectionTitle || features.length === 0) return null;

  return (
    <div className="Feature">
      <h2 className="Common-Head2">{sectionTitle}</h2>

      <div
        className="Feature-Title"
        dangerouslySetInnerHTML={{ __html: sectionDesc }}
      />

      <div className="Feature-Items-Container">
        {features.map((feature) => (
          <div key={feature.id || feature.title} className="Feature-Item">
            <Image
              src={feature.image || "/no-image.png"}
              alt={feature.title || "Untitled"}
              width={70}
              height={70}
              style={{ width: "auto", height: "70px" }}
            />
            <h3 className="Title">{feature.title}</h3>
            <div
              className="Details"
              dangerouslySetInnerHTML={{ __html: feature.description }}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
