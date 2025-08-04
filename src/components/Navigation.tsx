
import { Link, useLocation } from "react-router-dom";
import { cn } from "@/lib/utils";
import { useEffect, useState } from "react";

const Navigation = () => {
  const location = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  
  const navItems = [
    { path: "/", label: "Main", id: "main" },
    { path: "/pd-classic", label: "PD Classic", id: "pd-classic" },
    { path: "/fancy-dinner", label: "Fancy Dinner", id: "fancy-dinner" },
    { path: "/bbq", label: "BBQ", id: "bbq" },
    { path: "/campus", label: "Campus", id: "campus" },
    { path: "/information", label: "Information", id: "information" },
  ];

  return (
    <div className={cn(
      "sticky top-0 z-50 bg-card/95 backdrop-blur-sm border-b border-border transition-all duration-300",
      isScrolled ? "py-3" : "py-12"
    )}>
      <div className="max-w-5xl mx-auto px-6">
        <div className={cn(
          "flex items-center transition-all duration-300",
          isScrolled ? "justify-between" : "flex-col space-y-6 text-center"
        )}>
          {/* Logo and Title */}
          <div className={cn(
            "flex items-center space-x-4 transition-all duration-300",
            isScrolled ? "scale-75" : "flex-col space-x-0 space-y-4"
          )}>
            <div className={cn(
              "rounded bg-foreground flex items-center justify-center transition-all duration-300",
              isScrolled ? "w-10 h-10" : "w-16 h-16"
            )}>
              <span className={cn(
                "text-background font-medium tracking-tight transition-all duration-300",
                isScrolled ? "text-sm" : "text-xl"
              )}>PD</span>
            </div>
            <div className={cn(
              "transition-all duration-300",
              isScrolled ? "text-left" : "text-center"
            )}>
              <h1 className={cn(
                "font-medium professional-header tracking-tight transition-all duration-300",
                isScrolled ? "text-lg mb-0" : "text-3xl mb-2"
              )}>
                Product Development
              </h1>
              {!isScrolled && (
                <p className="text-muted-foreground font-normal text-base tracking-normal">
                  Intro Week • Chalmers University
                </p>
              )}
            </div>
          </div>
          
          {/* Navigation Bar */}
          <nav className={cn(
            "transition-all duration-300",
            isScrolled ? "flex-shrink-0" : "w-full flex justify-center pt-2"
          )}>
            <div className="inline-flex items-center space-x-0 bg-muted p-1 rounded">
              {navItems.map((item) => {
                const isActive = location.pathname === item.path;
                
                return (
                  <Link
                    key={item.id}
                    to={item.path}
                    className={cn(
                      "relative px-5 py-2.5 text-sm font-medium transition-all duration-150",
                      "hover:text-foreground",
                      isActive 
                        ? "bg-card text-foreground shadow-sm" 
                        : "text-muted-foreground"
                    )}
                  >
                    <span className="relative">{item.label}</span>
                  </Link>
                );
              })}
            </div>
          </nav>
        </div>
      </div>
    </div>
  );
};

export default Navigation;
