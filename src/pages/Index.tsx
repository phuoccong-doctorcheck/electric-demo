import SiteHeader from "@/components/SiteHeader";
import HeroSection from "@/components/HeroSection";
import CategorySection from "@/components/CategorySection";
import MidBanner from "@/components/MidBanner";
import ProductSection from "@/components/ProductSection";
import TrustSection from "@/components/TrustSection";
import PromoBanner from "@/components/PromoBanner";
import SiteFooter from "@/components/SiteFooter";
import BlogSection from "@/components/BlogSection";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <HeroSection />
      <CategorySection />
      <MidBanner />
      <ProductSection />
      <TrustSection />
      <BlogSection />
      <PromoBanner />
      <SiteFooter />
    </div>
  );
};

export default Index;
