import { ReactNode } from "react";

interface CardProps {
  children: ReactNode;
  className?: string;
  /** If true, card gets hover lift effect */
  interactive?: boolean;
  as?: "div" | "article" | "li";
}

export default function Card({
  children,
  className = "",
  interactive = false,
  as: Tag = "div",
}: CardProps) {
  return (
    <Tag
      className={[
        "bg-white rounded-xl border border-slate-200 overflow-hidden",
        "shadow-card",
        interactive
          ? "transition-all duration-200 hover:shadow-card-hover hover:-translate-y-0.5 cursor-pointer"
          : "",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {children}
    </Tag>
  );
}

interface CardHeaderProps {
  children: ReactNode;
  className?: string;
}
Card.Header = function CardHeader({ children, className = "" }: CardHeaderProps) {
  return (
    <div className={`px-5 py-4 border-b border-slate-100 ${className}`}>
      {children}
    </div>
  );
};

interface CardBodyProps {
  children: ReactNode;
  className?: string;
}
Card.Body = function CardBody({ children, className = "" }: CardBodyProps) {
  return (
    <div className={`px-5 py-4 ${className}`}>
      {children}
    </div>
  );
};

interface CardFooterProps {
  children: ReactNode;
  className?: string;
}
Card.Footer = function CardFooter({ children, className = "" }: CardFooterProps) {
  return (
    <div className={`px-5 py-3 bg-slate-50 border-t border-slate-100 ${className}`}>
      {children}
    </div>
  );
};
