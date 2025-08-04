
import ContentBox from "@/components/ContentBox";
import { Button } from "@/components/ui/button";
import { MapPin, FileText, ExternalLink } from "lucide-react";

const FancyDinner = () => {
  return (
    <div className="space-y-4">
      <ContentBox>
        <div className="text-center mb-8">
          <h1 className="text-3xl font-medium text-foreground mb-6 professional-header">Fancy Dinner</h1>
          <p className="text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto">
            Welcome to a beautiful night of great food and excellent company. Here you will be able to 
            have a piece of true Chalmers dining, with sing-along songs and etiquettes for a banquet.
          </p>
        </div>
        
        <div className="text-center">
          <Button size="lg" className="bg-primary hover:bg-primary/90 font-medium">
            <ExternalLink className="w-4 h-4 mr-2" />
            Register for Dinner
          </Button>
        </div>
      </ContentBox>

      <ContentBox title="Dress Code">
        <div>
          <h3 className="font-inter font-semibold text-card-foreground mb-2">Semi-Formal Attire</h3>
          <p className="text-card-foreground">
            The dress code for the evening is semi-formal. But no need to stress – 
            you will look great regardless of what you choose to wear.
          </p>
        </div>
      </ContentBox>

      <ContentBox title="Location">
        <div className="space-y-4">
          <div className="flex items-start space-x-3">
            <MapPin className="w-6 h-6 text-card-foreground mt-1" />
            <div>
              <h3 className="font-inter font-semibold text-card-foreground mb-2">WIJKANDERS Restaurant</h3>
              <p className="text-card-foreground mb-3">
                Vera Sandbergs allé 5B, 411 33 Göteborg
              </p>
              <p className="text-card-foreground text-sm">
                Located on campus and one of Chalmers' greatest dining experiences.
              </p>
              <Button variant="outline" size="sm" className="mt-3">
                <MapPin className="w-4 h-4 mr-2" />
                View on Google Maps
              </Button>
            </div>
          </div>
          <div className="mt-4">
            <img 
              src="/lovable-uploads/1512c230-57f9-4919-bb9b-8f997e9a7f79.png" 
              alt="WIJKANDERS Restaurant" 
              className="w-full h-48 object-cover rounded"
            />
          </div>
        </div>
      </ContentBox>

      <ContentBox title="Songs to Practice">
        <div className="flex items-start space-x-3">
          <FileText className="w-6 h-6 text-card-foreground mt-1" />
          <div className="flex-1">
            <h3 className="font-inter font-semibold text-card-foreground mb-2">Traditional Dinner Songs</h3>
            <p className="text-card-foreground mb-4">
              Here are some songs that might be brought up during the dinner. Feel free to practice 
              them beforehand – when cooking or in the shower!
            </p>
            <Button variant="outline">
              <FileText className="w-4 h-4 mr-2" />
              Download Song Collection (PDF)
            </Button>
          </div>
        </div>
      </ContentBox>
    </div>
  );
};

export default FancyDinner;
