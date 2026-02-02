// components/ContactDataFetcher.tsx (Server Component)
import { fetchFormFields } from "@/lib/fetchHomeFormData";
import Contact from "../Contact";
import { fetchPageData } from "@/lib/fetchHomePageData";

interface Subsection {
  title: string;
  description: string;
}

interface FormField {
  name: string;
  label: string;
  type: string;
  required: boolean;
  placeholder?: string | null;
  options?: any;
}

export default async function ContactDataFetcher() {
  try {
    // Fetch contact details
    const result = await fetchPageData(
      {},
      "08cd05cf-1681-4ae2-a3a1-942abc89aed8"
    );
    const section = result?.pageItemdataWithSubsection?.find(
      (item: any) => item.id === 53
    );

    const sectionTitle = section?.title || "";
    const locations = (section?.subsections || [])
      .slice()
      .reverse() as Subsection[];

    // Fetch form fields
    const formResponce = await fetchFormFields(
      {},
      "8a4c3b70-9448-41c7-a9d5-89be53d36a7d"
    );
    const formFields = formResponce?.fields || [];
    const formTitle = formResponce?.form?.title || "Send Us A Message";

    return (
      <Contact
        sectionTitle={sectionTitle}
        locations={locations}
        formFields={formFields}
        formTitle={formTitle}
      />
    );
  } catch (error) {
    console.error("Error fetching contact data:", error);
    return (
      <Contact
        sectionTitle=""
        locations={[]}
        formFields={[]}
        formTitle="Send Us A Message"
      />
    );
  }
}
