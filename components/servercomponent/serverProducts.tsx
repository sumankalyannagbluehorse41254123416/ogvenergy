// components/ProductsDataFetcher.tsx (Server Component)
import { fetchPageData } from "@/lib/fetchHomePageData";
import Products from "../Products";

type SubsectionType = {
  id?: number;
  title: string;
  description: string;
  image: string;
};

export default async function ProductsDataFetcher() {
  try {
    const result = await fetchPageData(
      {},
      "08cd05cf-1681-4ae2-a3a1-942abc89aed8",
    );
    const section = result?.pageItemdataWithSubsection?.find(
      (item: any) => item.id === 51,
    );

    if (!section) {
      return <Products sectionTitle="" sectionDesc="" products={[]} />;
    }
    const sectionTitle = section.title || "No more Description";
    const sectionDesc = section.shortDescription || "No more Description";

    const sortedProducts = (section.subsections || []).sort(
      (a: any, b: any) => (b.id || 0) - (a.id || 0),
    );

    return (
      <Products
        sectionTitle={sectionTitle}
        sectionDesc={sectionDesc}
        products={sortedProducts}
      />
    );
  } catch (error) {
    console.error("Error fetching products:", error);
    return <Products sectionTitle="" sectionDesc="" products={[]} />;
  }
}
