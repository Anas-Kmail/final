import { Card } from "@/components/ui/card";
import doorImage from "@/assets/aluminum-door.jpg";
import kitchenImage from "@/assets/aluminum-kitchen.jpg";
import windowsImage from "@/assets/aluminum-windows.jpg";

const WorkshopShowcase = () => {
  const works = [
    {
      title: "Aluminum Doors",
      image: doorImage,
      description: "Premium aluminum doors with precision engineering and modern design."
    },
    {
      title: "Kitchen Frames",
      image: kitchenImage,
      description: "Professional kitchen cabinet frames built to last with superior finishes."
    },
    {
      title: "Windows & Frames",
      image: windowsImage,
      description: "High-quality window frames designed for durability and energy efficiency."
    }
  ];

  return (
    <section className="py-16 bg-background">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Our Professional Works
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Showcasing years of expertise in aluminum craftsmanship with precision and quality
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {works.map((work, index) => (
            <Card key={index} className="overflow-hidden shadow-card hover:shadow-industrial transition-all duration-300 transform hover:-translate-y-2">
              <div className="aspect-square overflow-hidden">
                <img 
                  src={work.image} 
                  alt={work.title}
                  className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-foreground mb-3">
                  {work.title}
                </h3>
                <p className="text-muted-foreground">
                  {work.description}
                </p>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WorkshopShowcase;