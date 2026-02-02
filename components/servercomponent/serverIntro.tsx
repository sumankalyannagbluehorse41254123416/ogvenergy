// components/IntroDataFetcher.tsx (Server Component)
import { fetchPageData } from "@/lib/fetchHomePageData";
import Intro from "../Intro";

export default async function IntroDataFetcher() {
  try {
    const result = await fetchPageData(
      {},
      "08cd05cf-1681-4ae2-a3a1-942abc89aed8"
    );
    const introSection = result?.pageItemdataWithSubsection?.find(
      (item: any) => item.id === 28
    );

    if (!introSection) {
      return <Intro title="" description="" />;
    }

    return (
      <Intro
        title={introSection.title || ""}
        description={introSection.shortDescription || ""}
      />
    );
  } catch (error) {
    console.log("Error fetching", error);
    return <Intro title="" description="" />;
  }
}
