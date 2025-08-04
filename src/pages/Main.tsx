
import ContentBox from "@/components/ContentBox";
import { Button } from "@/components/ui/button";
import { Facebook, MessageCircle, Calendar, Users, BookOpen, ArrowRight, Trophy, Utensils, Flame } from "lucide-react";

const Main = () => {
  return (
    <div className="space-y-8">
      {/* Hero Section */}
      <div className="relative">
        <ContentBox variant="gradient" className="text-center">
          <div className="max-w-4xl mx-auto">
            <div className="inline-flex items-center space-x-3 bg-primary/15 text-primary px-6 py-3 rounded-full text-sm font-semibold mb-8 border border-primary/20">
              <div className="w-2 h-2 bg-primary rounded-full animate-pulse"></div>
              <span className="tracking-wide">Master's Program • Intro Week 2024</span>
            </div>
            
            <h1 className="text-4xl md:text-5xl font-medium mb-8 leading-tight tracking-tight">
              Welcome to <span className="professional-header">Product Development</span>
            </h1>
            
            <p className="text-lg text-muted-foreground leading-relaxed mb-10 max-w-2xl mx-auto">
              Your first year of your master's program is about to begin with our legendary intro week. 
              Join us for an unforgettable experience filled with innovation, friendship, and the best 
              possible start to your next 2 years at Chalmers.
            </p>
            
          </div>
        </ContentBox>
      </div>

      {/* Schedule Section */}
      <ContentBox title="Your Week Schedule" icon={<Calendar className="w-5 h-5 text-primary" />} variant="glass">
        <div className="text-center">
          <p className="text-muted-foreground mb-6 text-lg">
            A complete overview of your introduction week with all activities
          </p>
          
          <div className="relative group">
            <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-accent/20 rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-300" />
            <img 
              src="/lovable-uploads/7f4aaca9-3b02-415b-a915-3bcf641d7a86.png" 
              alt="Product Development Week Schedule" 
              className="relative w-full max-w-4xl mx-auto rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 border border-border/50"
            />
          </div>
          
          <div className="mt-6 p-4 bg-secondary/30 rounded-xl border border-border/30">
            <p className="text-sm text-muted-foreground">
              <span className="font-semibold">Mandatory events</span> are highlighted in blue • 
              <span className="font-semibold">Optional activities</span> in green
            </p>
          </div>
        </div>
      </ContentBox>

      {/* Community Section */}
      <ContentBox title="Connect With Us" icon={<Users className="w-5 h-5 text-primary" />}>
        <div className="text-center mb-6">
          <p className="text-muted-foreground">
            Stay connected with your classmates and get the latest updates
          </p>
        </div>
        
        <div className="grid gap-4 sm:grid-cols-2">
          <a href="https://www.facebook.com/groups/1453215812545925/" target="_blank" rel="noopener noreferrer" className="w-full">
            <Button className="w-full h-14 flex items-center justify-center space-x-3 bg-blue-600 hover:bg-blue-700 group" size="lg">
              <Facebook className="w-5 h-5 group-hover:scale-110 transition-transform" />
              <div className="text-left">
                <div className="font-semibold">Facebook Group</div>
                <div className="text-xs opacity-90">Join the discussion</div>
              </div>
            </Button>
          </a>
          
          <a href="https://forms.gle/FDbRZipvse466XUm7" target="_blank" rel="noopener noreferrer" className="w-full">
            <Button className="w-full h-14 flex items-center justify-center space-x-3 bg-green-600 hover:bg-green-700 group" size="lg">
              <MessageCircle className="w-5 h-5 group-hover:scale-110 transition-transform" />
              <div className="text-left">
                <div className="font-semibold">Fancy Dinner</div>
                <div className="text-xs opacity-90">Sign up here</div>
              </div>
            </Button>
          </a>
        </div>
      </ContentBox>

      {/* Team Section */}
      <ContentBox title="Meet Your Team" icon={<Users className="w-5 h-5 text-primary" />} variant="glass">
        <div className="text-center mb-8">
          <p className="text-muted-foreground text-lg">
            Your dedicated intro week coordinators are here to help make your experience unforgettable
          </p>
        </div>
        
        <div className="grid gap-8 md:grid-cols-3">
          <div className="group text-center">
            <div className="relative mb-6 mx-auto w-fit">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-accent/20 rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-300" />
              <img 
                src="/lovable-uploads/9615cb06-2d31-4db9-8fe3-8720a08a188c.png" 
                alt="Ida Florin" 
                className="relative w-32 h-40 object-cover rounded-2xl shadow-lg group-hover:shadow-xl transition-all duration-300 border-2 border-border/50"
              />
            </div>
            <h3 className="font-semibold text-lg text-foreground mb-1">Ida Florin</h3>
            <p className="text-primary font-medium text-sm mb-2">Intro Week Coordinator</p>
            <div className="w-12 h-0.5 bg-gradient-to-r from-primary to-accent mx-auto"></div>
          </div>
          
          <div className="group text-center">
            <div className="relative mb-6 mx-auto w-fit">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-accent/20 rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-300" />
              <img 
                src="/lovable-uploads/36d075b5-f46e-479e-92e9-98c46351ea3f.png" 
                alt="Lukas Hyltén" 
                className="relative w-32 h-40 object-cover rounded-2xl shadow-lg group-hover:shadow-xl transition-all duration-300 border-2 border-border/50"
              />
            </div>
            <h3 className="font-semibold text-lg text-foreground mb-1">Lukas Hyltén</h3>
            <p className="text-muted-foreground text-sm mb-2">Team Coordinator</p>
            <a href="tel:0735130211" className="inline-flex items-center text-primary hover:text-primary/80 transition-colors text-sm font-medium">
              0735130211
            </a>
            <div className="w-12 h-0.5 bg-gradient-to-r from-primary to-accent mx-auto mt-2"></div>
          </div>
          
          <div className="group text-center">
            <div className="relative mb-6 mx-auto w-fit">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-accent/20 rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-300" />
              <img 
                src="/lovable-uploads/be242ed0-e705-4249-9b4e-999f8e061e82.png" 
                alt="Noble Josey" 
                className="relative w-32 h-40 object-cover rounded-2xl shadow-lg group-hover:shadow-xl transition-all duration-300 border-2 border-border/50"
              />
            </div>
            <h3 className="font-semibold text-lg text-foreground mb-1">Noble Josey</h3>
            <p className="text-primary font-medium text-sm mb-2">Intro Week Coordinator</p>
            <div className="w-12 h-0.5 bg-gradient-to-r from-primary to-accent mx-auto"></div>
          </div>
        </div>
      </ContentBox>

      {/* News & Announcements - Moved to bottom */}
      <ContentBox title="Latest Updates" icon={<BookOpen className="w-5 h-5 text-primary" />}>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <div className="group p-6 bg-gradient-to-br from-primary/8 to-primary/12 rounded-xl border border-primary/20 hover:border-primary/40 transition-all duration-300 hover-lift">
            <div className="w-14 h-14 bg-primary/15 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform border border-primary/20">
              <Trophy className="w-7 h-7 text-primary" />
            </div>
            <h3 className="font-bold text-foreground mb-3 text-lg">PD-Classic Registration</h3>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Join the legendary vehicle building challenge and compete with your team
            </p>
            <div className="inline-flex items-center text-primary font-semibold text-sm bg-primary/10 px-3 py-1 rounded-full">
              Registration Open
            </div>
          </div>
          
          <div className="group p-6 bg-gradient-to-br from-accent/8 to-accent/12 rounded-xl border border-accent/20 hover:border-accent/40 transition-all duration-300 hover-lift">
            <div className="w-14 h-14 bg-accent/15 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform border border-accent/20">
              <Utensils className="w-7 h-7 text-accent" />
            </div>
            <h3 className="font-bold text-foreground mb-3 text-lg">Fancy Dinner Details</h3>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Location and dress code information for our formal dinner event
            </p>
            <div className="inline-flex items-center text-accent font-semibold text-sm bg-accent/10 px-3 py-1 rounded-full">
              Details Available
            </div>
          </div>
          
          <div className="group p-6 bg-gradient-to-br from-orange-400/8 to-orange-400/12 rounded-xl border border-orange-400/20 hover:border-orange-400/40 transition-all duration-300 hover-lift md:col-span-2 lg:col-span-1">
            <div className="w-14 h-14 bg-orange-400/15 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform border border-orange-400/20">
              <Flame className="w-7 h-7 text-orange-400" />
            </div>
            <h3 className="font-bold text-foreground mb-3 text-lg">BBQ Night Planning</h3>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Outdoor activities and traditional Swedish games being organized
            </p>
            <div className="inline-flex items-center text-orange-400 font-semibold text-sm bg-orange-400/10 px-3 py-1 rounded-full">
              In Progress
            </div>
          </div>
        </div>
      </ContentBox>

      {/* Sponsors Section */}
      <ContentBox title="Our Sponsors" icon={<Trophy className="w-5 h-5 text-primary" />} variant="glass">
        <div className="relative overflow-hidden">
          <div className="flex animate-[scroll_16s_linear_infinite] space-x-8">
            {/* First set of sponsor logos */}
            <div className="flex space-x-8 flex-shrink-0">
              <img src="/placeholder.svg" alt="Sponsor 1" className="h-16 w-auto grayscale hover:grayscale-0 transition-all duration-300 object-contain" />
              <img src="/placeholder.svg" alt="Sponsor 2" className="h-16 w-auto grayscale hover:grayscale-0 transition-all duration-300 object-contain" />
              <img src="/placeholder.svg" alt="Sponsor 3" className="h-16 w-auto grayscale hover:grayscale-0 transition-all duration-300 object-contain" />
              <img src="/placeholder.svg" alt="Sponsor 4" className="h-16 w-auto grayscale hover:grayscale-0 transition-all duration-300 object-contain" />
              <img src="/placeholder.svg" alt="Sponsor 5" className="h-16 w-auto grayscale hover:grayscale-0 transition-all duration-300 object-contain" />
            </div>
            {/* Duplicate for seamless loop */}
            <div className="flex space-x-8 flex-shrink-0">
              <img src="/placeholder.svg" alt="Sponsor 1" className="h-16 w-auto grayscale hover:grayscale-0 transition-all duration-300 object-contain" />
              <img src="/placeholder.svg" alt="Sponsor 2" className="h-16 w-auto grayscale hover:grayscale-0 transition-all duration-300 object-contain" />
              <img src="/placeholder.svg" alt="Sponsor 3" className="h-16 w-auto grayscale hover:grayscale-0 transition-all duration-300 object-contain" />
              <img src="/placeholder.svg" alt="Sponsor 4" className="h-16 w-auto grayscale hover:grayscale-0 transition-all duration-300 object-contain" />
              <img src="/placeholder.svg" alt="Sponsor 5" className="h-16 w-auto grayscale hover:grayscale-0 transition-all duration-300 object-contain" />
            </div>
          </div>
        </div>
        <p className="text-center text-sm text-muted-foreground mt-6">
          Thank you to our sponsors for making this event possible
        </p>
      </ContentBox>
    </div>
  );
};

export default Main;
