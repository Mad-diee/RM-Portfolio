import { cn } from "@/lib/utils";

interface BadgeProps {
  children: React.ReactNode;
  className?: string;
  variant?: "default" | "accent" | "outline";
}

export function Badge({ children, className, variant = "default" }: BadgeProps) {
  const variants = {
    default:
      "bg-surface dark:bg-background-dark border border-border dark:border-border-dark text-foreground dark:text-foreground-dark",
    accent: "bg-accent/10 text-accent border border-accent/20",
    outline:
      "border border-border dark:border-border-dark text-muted dark:text-muted-light",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center rounded-lg px-3 py-1 text-xs font-medium transition-colors duration-200",
        variants[variant],
        className
      )}
    >
      {children}
    </span>
  );
}
