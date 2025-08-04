
import { cn } from "@/lib/utils";
import { ReactNode } from "react";

interface ContentBoxProps {
  children: ReactNode;
  className?: string;
  title?: string;
  icon?: ReactNode;
  variant?: "default" | "glass" | "gradient";
}

const ContentBox = ({ children, className, title, icon, variant = "default" }: ContentBoxProps) => {
  const baseClasses = "relative p-8 animate-fade-in hover-lift";
  
  const variantClasses = {
    default: "bg-card border border-border shadow-sm",
    glass: "bg-card/95 backdrop-blur-sm border border-border shadow-md",
    gradient: "bg-card border border-border shadow-sm"
  };

  return (
    <div className={cn(
      baseClasses,
      variantClasses[variant],
      className
    )}>
      {title && (
        <div className="flex items-center space-x-4 mb-8">
          {icon && (
            <div className="flex-shrink-0 w-10 h-10 rounded bg-muted flex items-center justify-center">
              {icon}
            </div>
          )}
          <h2 className="text-lg font-medium text-foreground tracking-tight">
            {title}
          </h2>
        </div>
      )}
      
      <div>
        {children}
      </div>
    </div>
  );
};

export default ContentBox;
