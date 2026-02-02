// "use client";
// import Image from "next/image";
// import { useEffect, useState } from "react";
// import { fetchPageData } from "@/lib/fetchHomePageData";

// export default function Map() {
//   const [mapTitle, setMapTitle] = useState<string>("");
//   const [mapImage, setMapImage] = useState<string>("");

//   const initialFetch = async () => {
//     try {
//       const result = await fetchPageData(
//         {},
//         "08cd05cf-1681-4ae2-a3a1-942abc89aed8"
//       );

//       const mapSection = result?.pageItemdataWithSubsection?.find(
//         (item: any) => item.id === 34
//       );

//       if (mapSection) {
//         setMapTitle(mapSection.title || "Our Location");
//         setMapImage(mapSection.image || "");
//       }
//     } catch (error) {
//       console.error("Error fetching map:", error);
//     }
//   };

//   useEffect(() => {
//     initialFetch();
//   }, []);

//   if (!mapImage) return null;
//   // console.log("mmmmmmmmmmmmm", mapImage);
//   // console.log("mmmmmmmmmmmmm", mapImage);

//   return (
//     <div className="Map">
//       <p className="Common-Head">{mapTitle}</p>
//       <Image
//         src={mapImage}
//         alt={mapTitle}
//         width={1600}
//         height={800}
//         style={{ width: "100%", height: "auto" }}
//       />
//     </div>
//   );
// }

// components/MapPresentation.tsx (Client Component)
"use client";

import Image from "next/image";

interface MapPresentationProps {
  mapTitle: string;
  mapImage: string;
}

export default function Map({ mapTitle, mapImage }: MapPresentationProps) {
  if (!mapImage) return null;

  return (
    <div className="Map">
      <h2 className="Common-Head">{mapTitle}</h2>
      <Image
        src={mapImage}
        alt={mapTitle}
        width={1600}
        height={800}
        style={{ width: "100%", height: "auto" }}
      />
    </div>
  );
}
