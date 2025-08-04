import ContentBox from "./ContentBox";
import { Trophy } from "lucide-react";

interface SponsorCarouselProps {
  enabled?: boolean;
}

const SponsorCarousel = ({ enabled = true }: SponsorCarouselProps) => {
  if (!enabled) return null;

  const sponsors = [
    { name: "Sponsor 1", logo: "/placeholder.svg" },
    { name: "Sponsor 2", logo: "/placeholder.svg" },
    { name: "Sponsor 3", logo: "/placeholder.svg" },
    { name: "Sponsor 4", logo: "/placeholder.svg" },
    { name: "Sponsor 5", logo: "/placeholder.svg" },
  ];

  return (
    <ContentBox title="Our Sponsors" icon={<Trophy className="w-5 h-5 text-primary" />} variant="glass">
      <div className="relative overflow-hidden">
        <div className="flex animate-[scroll_16s_linear_infinite] space-x-8">
          {/* First set of sponsor logos */}
          <div className="flex space-x-8 flex-shrink-0">
            {sponsors.map((sponsor, index) => (
              <img 
                key={index}
                src={sponsor.logo} 
                alt={sponsor.name} 
                className="h-16 w-auto grayscale hover:grayscale-0 transition-all duration-300 object-contain" 
              />
            ))}
          </div>
          {/* Duplicate for seamless loop */}
          <div className="flex space-x-8 flex-shrink-0">
            {sponsors.map((sponsor, index) => (
              <img 
                key={`duplicate-${index}`}
                src={sponsor.logo} 
                alt={sponsor.name} 
                className="h-16 w-auto grayscale hover:grayscale-0 transition-all duration-300 object-contain" 
              />
            ))}
          </div>
        </div>
      </div>
      <p className="text-center text-sm text-muted-foreground mt-6">
        Thank you to our sponsors for making this event possible
      </p>
    </ContentBox>
  );
};

export default SponsorCarousel;