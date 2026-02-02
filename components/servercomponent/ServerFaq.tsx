// components/FaqDataFetcher.tsx (Server Component)
import { fetchFAQData } from "@/lib/fetchFaqData";
import Faq from "../Faq";

interface FaqItem {
  id: number;
  question: string;
  answer: string;
}

export default async function FaqDataFetcher() {
  try {
    const result = await fetchFAQData(
      {},
      "a0139b74-062a-4cba-af02-277fa1905793"
    );

    if (!result?.faqs?.length) {
      return <Faq categoryName="FAQ" faqs={[]} />;
    }

    const categoryName = result.faqs[0].categoryName || "FAQ";
    const faqs = result.faqs[0].questions || [];

    return <Faq categoryName={categoryName} faqs={faqs} />;
  } catch (error) {
    console.error("Error fetching FAQ data:", error);
    return <Faq categoryName="FAQ" faqs={[]} />;
  }
}
