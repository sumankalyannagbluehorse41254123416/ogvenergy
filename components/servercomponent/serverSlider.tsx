import { fetchAllBanners } from "@/lib/fetchHomeBannerData";
import ClientSlider from "../HeroSlider";

export default async function HeroSliderDataFetch() {
  let slides = [];
  try {
    const res = await fetchAllBanners({});
    if (res?.bannerData && Array.isArray(res.bannerData)) {
      slides = res.bannerData;
    }
  } catch (err) {
    console.error("Error fetching banners:", err);
  }
  return <ClientSlider slides={slides} />;
}
