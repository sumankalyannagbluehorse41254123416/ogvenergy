// components/AboutDataFetcher.tsx (Server Component)
import { fetchPageData } from "@/lib/fetchHomePageData";
import About from "../About";

export default async function AboutDataFetcher() {
  try {
    const result = await fetchPageData(
      {},
      "08cd05cf-1681-4ae2-a3a1-942abc89aed8"
    );

    // Add proper null/undefined checking
    const aboutData =
      result?.pageItemdataWithSubsection?.filter(
        (item: any) => item?.id === 29
      ) || [];

    return <About aboutSections={aboutData} />;
  } catch (error) {
    console.error("Error fetching About page data", error);
    // Return empty array instead of null to prevent runtime errors
    return <About aboutSections={[]} />;
  }
}
