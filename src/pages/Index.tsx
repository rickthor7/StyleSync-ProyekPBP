import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import HeroSection from "@/components/home/HeroSection";
import DesignMethodsSection from "@/components/home/DesignMethodsSection";
import TailorSelectionSection from "@/components/home/TailorSelectionSection";
import RecommendationsSection from "@/components/home/RecommendationsSection";
import TestimonialsSection from "@/components/home/TestimonialsSection";
import CTASection from "@/components/home/CTASection";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <HeroSection />
        <DesignMethodsSection />
        <TailorSelectionSection />
        <RecommendationsSection />
        <TestimonialsSection />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
