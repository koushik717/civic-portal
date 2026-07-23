import { ButtonHTMLAttributes, AnchorHTMLAttributes, ReactNode } from "react";
import Link from "next/link";

type Variant = "primary" | "secondary" | "ghost" | "danger";
type Size    = "sm" | "md" | "lg";

interface SharedProps {
  variant?:   Variant;
  size?:      Size;
  children:   ReactNode;
  className?: string;
  disabled?:  boolean;
  leftIcon?:  ReactNode;
  rightIcon?: ReactNode;
}

type ButtonProps = SharedProps & Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof SharedProps | "href"> & {
  href?: never;
};

type LinkProps = SharedProps & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof SharedProps> & {
  href: string;
};

type Props = ButtonProps | LinkProps;

const variantClasses: Record<Variant, string> = {
  primary:   "bg-civic-600 hover:bg-civic-700 text-white border-transparent shadow-sm hover:shadow-md",
  secondary: "bg-white hover:bg-slate-50 text-civic-600 border-slate-300 hover:border-civic-400 shadow-sm",
  ghost:     "bg-transparent hover:bg-slate-100 text-slate-700 border-transparent hover:text-civic-600",
  danger:    "bg-red-600 hover:bg-red-700 text-white border-transparent shadow-sm",
};

const sizeClasses: Record<Size, string> = {
  sm: "text-xs  px-3 py-1.5 gap-1.5 rounded-md",
  md: "text-sm  px-4 py-2   gap-2   rounded-lg",
  lg: "text-base px-6 py-3  gap-2.5 rounded-xl",
};

const baseClasses =
  "inline-flex items-center justify-center font-semibold border transition-all duration-150 " +
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-civic-600 focus-visible:ring-offset-2 " +
  "disabled:opacity-50 disabled:pointer-events-none active:scale-[0.98] cursor-pointer";

export default function Button(props: Props) {
  const {
    variant  = "primary",
    size     = "md",
    children,
    className = "",
    leftIcon,
    rightIcon,
    disabled,
    ...rest
  } = props;

  const classes = [baseClasses, variantClasses[variant], sizeClasses[size], className].join(" ");

  const inner = (
    <>
      {leftIcon  && <span aria-hidden="true">{leftIcon}</span>}
      {children}
      {rightIcon && <span aria-hidden="true">{rightIcon}</span>}
    </>
  );

  if ("href" in rest && rest.href) {
    const { href, ...anchorRest } = rest as { href: string } & AnchorHTMLAttributes<HTMLAnchorElement>;
    return (
      <Link
        href={href}
        className={classes}
        aria-disabled={disabled}
        tabIndex={disabled ? -1 : undefined}
        {...(anchorRest as object)}
      >
        {inner}
      </Link>
    );
  }

  const btnRest = rest as ButtonHTMLAttributes<HTMLButtonElement>;
  return (
    <button className={classes} disabled={disabled} {...btnRest}>
      {inner}
    </button>
  );
}
