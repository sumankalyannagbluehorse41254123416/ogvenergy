import Header from "@/components/Header";
// import HeroSlider from "@/components/HeroSlider";
import Intro from "@/components/Intro";
// import About from "@/components/About";
import Features from "@/components/Features";
import Map from "@/components/Map";
import Products from "@/components/Products";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
// import ChatTool from "@/components/ChatTool";
import { headers } from "next/headers";
import { fetchPageData } from "@/lib/fetchHomePageData";
// import FaqSection from "@/components/Faq";
import AboutDataFetcher from "@/components/servercomponent/serverAbout";
import FeaturesDataFetcher from "@/components/servercomponent/serverFeatures";
import ProductsDataFetcher from "@/components/servercomponent/serverProducts";
import IntroDataFetcher from "@/components/servercomponent/serverIntro";
import MapDataFetcher from "@/components/servercomponent/serverMap";
import HeroSliderDataFetch from "@/components/servercomponent/serverSlider";
import ContactDataFetcher from "@/components/servercomponent/serverContact";
import FaqDataFetcher from "@/components/servercomponent/ServerFaq";
import ChatTool from "@/components/ChatTool";

export default async function Home() {
  const requestHeader = await headers();
  const host = requestHeader.get("host");

  try {
    const data = await fetchPageData(
      { host: host || "localhost:3000" },
      "home",
    );
  } catch (error) {}

  return (
    <>
      <Header />
      <HeroSliderDataFetch />
      {/* <Intro /> */}
      <IntroDataFetcher />
      <AboutDataFetcher />
      <FeaturesDataFetcher />

      {/* <Map /> */}
      <MapDataFetcher />
      {/* <Products /> */}
      <ProductsDataFetcher />
      {/* <Contact /> */}
      <ContactDataFetcher />
      {/* <FaqDataFetcher /> */}
      <Footer />
      <ChatTool />
    </>
  );
}
