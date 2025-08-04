
import ContentBox from "@/components/ContentBox";
import { Button } from "@/components/ui/button";
import { Smartphone, ExternalLink } from "lucide-react";

const Campus = () => {
  return (
    <div className="space-y-4">
      <ContentBox>
        <div className="text-center mb-8">
          <h1 className="text-3xl font-medium text-foreground mb-6 professional-header">Campus Guide</h1>
          <p className="text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto">
            Navigate your new home at Chalmers with our comprehensive campus guide.
          </p>
        </div>
      </ContentBox>

      <ContentBox title="M-House (Mechanical Engineering)">
        <div>
          <h3 className="font-inter font-semibold text-card-foreground mb-2">Your Home Base</h3>
          <p className="text-card-foreground mb-4">
            Here is your home base, the M-house (M = Mechanical Engineering). This is where the 
            PD-Classic is held, where the best coffee is served, and where you probably will find 
            the best study rooms on campus.
          </p>
          <div className="mb-4">
            <Button variant="outline" size="sm">
              <ExternalLink className="w-4 h-4 mr-2" />
              <a href="https://maps.chalmers.se/#a85a8be2-4ff6-4e39-9880-c2adb2a7626f" target="_blank" rel="noopener noreferrer">
                View Campus Guide
              </a>
            </Button>
          </div>
          <img 
            src="/lovable-uploads/4f639241-82e1-43e9-90a6-47c43e668878.png" 
            alt="M-House - Mechanical Engineering Building" 
            className="w-full h-48 object-cover rounded-lg"
          />
        </div>
      </ContentBox>

      <ContentBox title="Vasa House (I-House)">
        <div>
          <h3 className="font-inter font-semibold text-card-foreground mb-2">Industrial Economics Hub</h3>
          <p className="text-card-foreground mb-4">
            Here is where some of your first courses will be held. At the very north of campus 
            you'll find Vasa-house or I-House (I = Industrial Economics).
          </p>
          <img 
            src="/lovable-uploads/fb4fba6e-dff1-48cc-9c2d-0985affb8145.png" 
            alt="Vasa House - Industrial Economics Building" 
            className="w-full h-48 object-cover rounded"
          />
        </div>
      </ContentBox>

      <ContentBox title="Campus Navigation App">
        <div className="flex items-start space-x-3">
          <Smartphone className="w-6 h-6 text-card-foreground mt-1" />
          <div className="flex-1">
            <h3 className="font-inter font-semibold text-card-foreground mb-2">Campus Maps App</h3>
            <p className="text-card-foreground mb-4">
              The campus is vast, but no worries – there's an app for that! Download the official 
              Campus Maps app to never get lost.
            </p>
            
            <div className="flex flex-wrap gap-3">
              <Button variant="outline">
                <ExternalLink className="w-4 h-4 mr-2" />
                <a href="https://apps.apple.com/se/app/hitta-p%C3%A5-campus/id688006420" target="_blank" rel="noopener noreferrer">
                  Download for iOS
                </a>
              </Button>
              <Button variant="outline">
                <ExternalLink className="w-4 h-4 mr-2" />
                <a href="https://play.google.com/store/apps/details?id=se.chalmers.maps.android&pcampaignid=web_share" target="_blank" rel="noopener noreferrer">
                  Download for Android
                </a>
              </Button>
            </div>
          </div>
        </div>
      </ContentBox>
    </div>
  );
};

export default Campus;
