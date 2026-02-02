// components/MapDataFetcher.tsx (Server Component)
import { fetchPageData } from "@/lib/fetchHomePageData";
import Map from "../Map";

export default async function MapDataFetcher() {
  try {
    const result = await fetchPageData(
      {},
      "08cd05cf-1681-4ae2-a3a1-942abc89aed8"
    );
    const mapSection = result?.pageItemdataWithSubsection?.find(
      (item: any) => item.id === 34
    );

    if (!mapSection) {
      return <Map mapTitle="" mapImage="" />;
    }

    const mapTitle = mapSection.title || "Our Location";
    const mapImage = mapSection.image || "";

    return <Map mapTitle={mapTitle} mapImage={mapImage} />;
  } catch (error) {
    console.error("Error fetching map:", error);
    return <Map mapTitle="" mapImage="" />;
  }
}
