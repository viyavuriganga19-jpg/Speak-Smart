import { motion } from "framer-motion";
import { LucideIcon } from "lucide-react";
import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";

interface QuickActionCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  path: string;
  variant?: "primary" | "secondary" | "accent";
}

export function QuickActionCard({
  icon: Icon,
  title,
  description,
  path,
  variant = "secondary",
}: QuickActionCardProps) {
  return (
    <Link to={path}>
      <motion.div
        whileHover={{ y: -4, scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className={cn(
          "p-6 rounded-xl border transition-all duration-200 cursor-pointer group",
          variant === "primary" && "bg-primary text-primary-foreground border-primary hover:shadow-lg",
          variant === "secondary" && "bg-card border-border hover:border-accent hover:shadow-md",
          variant === "accent" && "bg-accent/10 border-accent/30 hover:bg-accent/20 hover:shadow-md"
        )}
      >
        <div
          className={cn(
            "w-12 h-12 rounded-lg flex items-center justify-center mb-4 transition-transform group-hover:scale-110",
            variant === "primary" && "bg-primary-foreground/20",
            variant === "secondary" && "bg-accent/10",
            variant === "accent" && "bg-accent/20"
          )}
        >
          <Icon
            className={cn(
              "w-6 h-6",
              variant === "primary" && "text-primary-foreground",
              variant === "secondary" && "text-accent",
              variant === "accent" && "text-accent"
            )}
          />
        </div>
        <h3
          className={cn(
            "font-semibold mb-1",
            variant === "primary" ? "text-primary-foreground" : "text-foreground"
          )}
        >
          {title}
        </h3>
        <p
          className={cn(
            "text-sm",
            variant === "primary" ? "text-primary-foreground/80" : "text-muted-foreground"
          )}
        >
          {description}
        </p>
      </motion.div>
    </Link>
  );
}
