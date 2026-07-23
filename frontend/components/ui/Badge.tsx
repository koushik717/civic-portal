type Variant = "primary" | "secondary" | "success" | "warning" | "error" | "neutral";
type Size    = "sm" | "md";

interface BadgeProps {
  children: React.ReactNode;
  variant?: Variant;
  size?: Size;
  className?: string;
}

const variantClasses: Record<Variant, string> = {
  primary:   "bg-civic-100 text-civic-700 ring-civic-200",
  secondary: "bg-slate-100 text-slate-700 ring-slate-200",
  success:   "bg-green-100  text-green-700  ring-green-200",
  warning:   "bg-amber-100  text-amber-700  ring-amber-200",
  error:     "bg-red-100    text-red-700    ring-red-200",
  neutral:   "bg-slate-50   text-slate-600  ring-slate-200",
};

const sizeClasses: Record<Size, string> = {
  sm: "text-2xs px-2 py-0.5 rounded",
  md: "text-xs  px-2.5 py-1 rounded-md",
};

export default function Badge({
  children,
  variant  = "primary",
  size     = "md",
  className = "",
}: BadgeProps) {
  return (
    <span
      className={[
        "inline-flex items-center font-medium ring-1",
        variantClasses[variant],
        sizeClasses[size],
        className,
      ].join(" ")}
    >
      {children}
    </span>
  );
}
