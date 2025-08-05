import WorkshopHeader from "@/components/WorkshopHeader";
import HeroSection from "@/components/HeroSection";
import WorkshopShowcase from "@/components/WorkshopShowcase";
import AluminumCalculator from "@/components/AluminumCalculator";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <WorkshopHeader />
      <HeroSection />
      <div id="works">
        <WorkshopShowcase />
      </div>
      <div id="calculator">
        <AluminumCalculator />
      </div>
    </div>
  );
};

export default Index;
