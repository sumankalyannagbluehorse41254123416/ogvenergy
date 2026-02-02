"use client";

import Image from "next/image";

interface AboutSection {
  id: number;
  title?: string;
  shortDescription?: string;
  image?: string;
}

interface AboutPresentationProps {
  aboutSections: AboutSection[];
}

export default function About({ aboutSections }: AboutPresentationProps) {
  if (
    !aboutSections ||
    !Array.isArray(aboutSections) ||
    aboutSections.length === 0
  ) {
    return null;
  }

  return (
    <div className="About" id="About">
      <h2 className="Common-Head">{aboutSections[0]?.title || "About Us"}</h2>

      {aboutSections.map((data, index) => (
        <div key={index} className="About-Items-Container">
          <div
            className="About-Details-Container"
            dangerouslySetInnerHTML={{
              __html: data?.shortDescription || "No description available",
            }}
          />
          <div className="About-Image">
            <Image
              src={data?.image || ""}
              alt={data?.title || "About"}
              width={600}
              height={400}
              style={{ width: "100%", height: "100%", objectFit: "cover" }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}
