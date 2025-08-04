
import { Outlet } from "react-router-dom";
import Navigation from "./Navigation";

const Layout = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-secondary/20">
      {/* Background elements for visual interest */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
      </div>
      
      <Navigation />
      
      <main className="relative z-10 max-w-5xl mx-auto px-6 py-12">
        <div className="animate-fade-in">
          <Outlet />
        </div>
      </main>
      
      {/* Footer */}
      <footer className="relative z-10 border-t border-border/30 bg-card/50 backdrop-blur-sm mt-24">
        <div className="max-w-5xl mx-auto px-6 py-8">
          <div className="text-center">
            <p className="text-muted-foreground text-sm">
              Product Development Intro Week © 2024 Chalmers University of Technology
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
