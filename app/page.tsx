import SiteHeader from "@/components/layout/SiteHeader/SiteHeader";
import HeroSection from "@/components/home/HeroSection/HeroSection";
import CategoryList from "@/components/home/CategoryList/CategoryList";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main>
        <HeroSection />
        <CategoryList />
      </main>
    </>
  );
}