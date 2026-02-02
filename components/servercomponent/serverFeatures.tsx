// components/FeaturesDataFetcher.tsx (Server Component)
import { fetchPageData } from "@/lib/fetchHomePageData";
import Features from "../Features";

type SubsectionType = {
  id?: number;
  title: string;
  description: string;
  image: string;
};

export default async function FeaturesDataFetcher() {
  try {
    const result = await fetchPageData(
      {},
      "08cd05cf-1681-4ae2-a3a1-942abc89aed8"
    );
    const section = result?.pageItemdataWithSubsection?.find(
      (item: any) => item.id === 33
    );

    if (!section) {
      return <Features sectionTitle="" sectionDesc="" features={[]} />;
    }

    const sectionTitle = section.title || "Features";
    const sectionDesc = section.shortDescription || "No description";

    const sortedFeatures = (section.subsections || []).sort(
      (a: any, b: any) => (b.id || 0) - (a.id || 0)
    );

    return (
      <Features
        sectionTitle={sectionTitle}
        sectionDesc={sectionDesc}
        features={sortedFeatures}
      />
    );
  } catch (error) {
    console.error("Error fetching features:", error);
    return <Features sectionTitle="" sectionDesc="" features={[]} />;
  }
}
