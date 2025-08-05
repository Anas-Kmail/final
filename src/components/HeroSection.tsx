import { Button } from "@/components/ui/button";
import { ArrowDown, Calculator } from "lucide-react";
import heroImage from "@/assets/workshop-hero.jpg";

const HeroSection = () => {
  const scrollToCalculator = () => {
    const calculatorSection = document.getElementById('calculator');
    if (calculatorSection) {
      calculatorSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToWorks = () => {
    const worksSection = document.getElementById('works');
    if (worksSection) {
      worksSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative min-h-[70vh] flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-primary/90 via-primary/70 to-primary/60"></div>
      </div>
      
      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 py-20 text-center">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-primary-foreground mb-6 leading-tight">
            Precision in Every
            <span className="block bg-gradient-to-r from-accent to-yellow-400 bg-clip-text text-transparent">
              Aluminum Frame
            </span>
          </h1>
          
          <p className="text-xl md:text-2xl text-primary-foreground/90 mb-8 max-w-2xl mx-auto leading-relaxed">
            Professional craftsmanship meets modern engineering. 
            From doors to windows, we deliver excellence in every detail.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button 
              onClick={scrollToCalculator}
              variant="workshop" 
              size="lg"
              className="text-lg px-8 py-6"
            >
              <Calculator className="w-6 h-6 mr-3" />
              Start Calculations
            </Button>
            
            <Button 
              onClick={scrollToWorks}
              variant="contact" 
              size="lg"
              className="text-lg px-8 py-6"
            >
              <ArrowDown className="w-6 h-6 mr-3" />
              View Our Work
            </Button>
          </div>
        </div>
        
        {/* Floating Elements */}
        <div className="absolute top-20 left-10 w-20 h-20 bg-accent/20 rounded-full blur-xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-32 h-32 bg-primary-glow/30 rounded-full blur-2xl animate-pulse delay-1000"></div>
      </div>
    </section>
  );
};

export default HeroSection;