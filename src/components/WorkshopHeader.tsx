import { Phone, Facebook } from "lucide-react";
import { Button } from "@/components/ui/button";

const WorkshopHeader = () => {
  return (
    <header className="bg-gradient-metallic text-primary-foreground shadow-industrial">
      <div className="max-w-7xl mx-auto px-4 py-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold mb-2">
              Professional Aluminum Workshop
            </h1>
            <p className="text-primary-foreground/80 text-lg">
              Premium Doors • Windows • Kitchen Frames
            </p>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-3">
            <Button 
              variant="contact" 
              size="lg"
              onClick={() => window.open('tel:0599211632', '_self')}
              className="flex items-center gap-3"
            >
              <Phone className="w-5 h-5" />
              <span className="font-semibold">0599211632</span>
            </Button>
            
            <Button 
              variant="contact" 
              size="lg"
              onClick={() => window.open('https://www.facebook.com/profile.php?id=100063491919960', '_blank')}
              className="flex items-center gap-3"
            >
              <Facebook className="w-5 h-5" />
              <span>Facebook Page</span>
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default WorkshopHeader;