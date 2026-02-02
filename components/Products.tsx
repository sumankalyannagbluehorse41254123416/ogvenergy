// import Image from "next/image"

// const products = [
//   {
//     image: "https://wip.tezcommerce.com:3304/admin/module/36/1644232474426.webp",
//     name: "FUEL OIL",
//   },
//   {
//     image: "https://wip.tezcommerce.com:3304/admin/module/36/1644232488295.webp",
//     name: "LPG",
//   },
//   {
//     image: "https://wip.tezcommerce.com:3304/admin/module/36/1644232503190.webp",
//     name: "ETHANE",
//   },
//   {
//     image: "https://wip.tezcommerce.com:3304/admin/module/36/1644232520733.webp",
//     name: "CRUDE",
//   },
// ]

// export default function Products() {
//   return (
//     <div className="Product" id="Products">
//       <p className="Common-Head">Products</p>
//       <div className="Product-Items-Container">
//         {products.map((product, index) => (
//           <div key={index} className="Product-Item">
//             <Image
//               src={product.image}
//               alt={product.name}
//               width={400}
//               height={180}
//               style={{ width: '100%', height: '180px', objectFit: 'cover', borderRadius: '10px' }}
//             />
//             <p>{product.name}</p>
//           </div>
//         ))}
//       </div>
//       <div className="Product-Details">
//         <p>
//           Our trading team monitors arbitrage opportunities between regions in a timely manner by taking advantage of
//           our relationships in the whole spectrum of the hydrocarbon value chain creating value for our customers.
//         </p>
//       </div>
//     </div>
//   )
// }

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

// export default function Products() {
//   const [sectionTitle, setSectionTitle] = useState<string>("");
//   const [sectionDesc, setSectionDesc] = useState<string>("");
//   const [products, setProducts] = useState<SubsectionType[]>([]);

//   const initialFetch = async () => {
//     try {
//       const result = await fetchPageData(
//         {},
//         "08cd05cf-1681-4ae2-a3a1-942abc89aed8"
//       );

//       const section = result?.pageItemdataWithSubsection?.find(
//         (item: any) => item.id === 51
//       );

//       if (section) {
//         setSectionTitle(section.title || "Products");
//         setSectionDesc(section.shortDescription || "No more Description");

//         const sorted = (section.subsections || []).sort(
//           (a: any, b: any) => (b.id || 0) - (a.id || 0)
//         );

//         setProducts(sorted);
//       }
//     } catch (error) {
//       console.error("Error fetching products:", error);
//     }
//   };

//   useEffect(() => {
//     initialFetch();
//   }, []);

//   if (!sectionTitle || products.length === 0) return null;

//   return (
//     <div className="Product" id="Products">
//       <p className="Common-Head">{sectionTitle}</p>

//       <div className="Product-Items-Container">
//         {products.map((product, index) => (
//           <div key={product.id || index} className="Product-Item">
//             <Image
//               src={product.image || "/no-image.png"}
//               alt={product.title || "Title not found"}
//               width={400}
//               height={180}
//               style={{
//                 width: "100%",
//                 height: "180px",
//                 objectFit: "cover",
//                 borderRadius: "10px",
//               }}
//             />
//             <p>{product.title}</p>
//           </div>
//         ))}
//       </div>

//       <div
//         className="Product-Details"
//         dangerouslySetInnerHTML={{ __html: sectionDesc }}
//       />
//     </div>
//   );
// }

"use client";

import Image from "next/image";

type SubsectionType = {
  id?: number;
  title: string;
  description: string;
  image: string;
};

interface ProductsPresentationProps {
  sectionTitle: string;
  sectionDesc: string;
  products: SubsectionType[];
}

export default function Products({
  sectionTitle,
  sectionDesc,
  products,
}: ProductsPresentationProps) {
  if (!sectionTitle || products.length === 0) return null;

  return (
    <div className="Product" id="Products">
      <h2 className="Common-Head">{sectionTitle}</h2>

      <div className="Product-Items-Container">
        {products.map((product, index) => (
          <div key={product.id || index} className="Product-Item">
            <Image
              src={product.image || "/no-image.png"}
              alt={product.title || "Title not found"}
              width={400}
              height={180}
              style={{
                width: "100%",
                height: "180px",
                objectFit: "cover",
                borderRadius: "10px",
              }}
            />
            <p>{product.title}</p>
            {/* <h3>{product.title}</h3> */}
          </div>
        ))}
      </div>

      <div
        className="Product-Details"
        dangerouslySetInnerHTML={{ __html: sectionDesc }}
      />
    </div>
  );
}
