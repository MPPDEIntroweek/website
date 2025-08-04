
import ContentBox from "@/components/ContentBox";
import { Button } from "@/components/ui/button";
import { MapPin, ExternalLink } from "lucide-react";

const BBQ = () => {
  return (
    <div className="space-y-4">
      <ContentBox>
        <div className="text-center mb-6">
          <h1 className="text-3xl font-inter font-bold text-card-foreground mb-4">BBQ Night</h1>
          <p className="text-lg text-card-foreground leading-relaxed">
            Welcome to a chill outdoor evening. At this event, you will be without any worries. 
            Just grab some BBQ, listen to some music and take part in some of the activities that will be held.
          </p>
        </div>
      </ContentBox>

      <ContentBox title="Dress Code">
        <div>
          <h3 className="font-inter font-semibold text-card-foreground mb-2">Casual & Weather Appropriate</h3>
          <p className="text-card-foreground">
            Dress according to the weather! Come as you are – comfort is key for this outdoor event.
          </p>
        </div>
      </ContentBox>

      <ContentBox title="Location">
        <div className="space-y-4">
          <div className="flex items-start space-x-3">
            <MapPin className="w-6 h-6 text-card-foreground mt-1" />
            <div>
              <h3 className="font-inter font-semibold text-card-foreground mb-2">Location TBD</h3>
              <p className="text-card-foreground mb-3">
                Location not yet decided – updates coming soon!
              </p>
              <Button variant="outline" size="sm" disabled>
                <MapPin className="w-4 h-4 mr-2" />
                Location Coming Soon
              </Button>
            </div>
          </div>
          <div className="mt-4">
            <img 
              src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=600&h=300&fit=crop" 
              alt="BBQ location placeholder" 
              className="w-full h-48 object-cover rounded-lg"
            />
          </div>
        </div>
      </ContentBox>

      <ContentBox title="Games & Activities">
        <div className="space-y-4">
          <h3 className="font-inter font-semibold text-card-foreground mb-4">Traditional Swedish Games</h3>
          <p className="text-card-foreground mb-4">
            Get ready for some classic Swedish outdoor activities and games:
          </p>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <Button variant="outline" className="justify-start" asChild>
              <a href="https://sv.wikipedia.org/wiki/Br%C3%A4nnboll" target="_blank" rel="noopener noreferrer">
                <ExternalLink className="w-4 h-4 mr-2" />
                Brännboll Rules
              </a>
            </Button>
            <Button variant="outline" className="justify-start" asChild>
              <a href="https://sv.wikipedia.org/wiki/Cricket" target="_blank" rel="noopener noreferrer">
                <ExternalLink className="w-4 h-4 mr-2" />
                Cricket Information
              </a>
            </Button>
            <Button variant="outline" className="justify-start" asChild>
              <a href="https://sv.wikipedia.org/wiki/Kubb_(spel)" target="_blank" rel="noopener noreferrer">
                <ExternalLink className="w-4 h-4 mr-2" />
                Kubb Game Guide
              </a>
            </Button>
            <Button variant="outline" className="justify-start">
              <ExternalLink className="w-4 h-4 mr-2" />
              Swedish Vocabulary
            </Button>
          </div>
        </div>
      </ContentBox>
    </div>
  );
};

export default BBQ;
