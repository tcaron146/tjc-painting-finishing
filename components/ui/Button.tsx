import Link from "next/link";
import { type ReactNode } from "react";

type Variant = "primary" | "secondary" | "ghost" | "outline-white";
type Size = "sm" | "md" | "lg";

interface ButtonProps {
  variant?: Variant;
  size?: Size;
  href?: string;
  onClick?: () => void;
  children: ReactNode;
  className?: string;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  fullWidth?: boolean;
}

const base =
  "inline-flex items-center justify-center font-sans font-semibold tracking-wide transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed";

const variants: Record<Variant, string> = {
  primary:
    "bg-navy text-white hover:bg-navy-light focus-visible:outline-navy",
  secondary:
    "bg-cream text-navy border-2 border-cream hover:bg-cream-dark focus-visible:outline-navy",
  ghost: "bg-transparent text-navy hover:bg-cream focus-visible:outline-navy",
  "outline-white":
    "bg-transparent text-white border-2 border-white hover:bg-white hover:text-navy focus-visible:outline-white",
};

const sizes: Record<Size, string> = {
  sm: "px-5 py-2.5 text-sm rounded-sm",
  md: "px-7 py-3.5 text-base rounded-sm",
  lg: "px-9 py-4 text-base rounded-sm",
};

export default function Button({
  variant = "primary",
  size = "md",
  href,
  onClick,
  children,
  className = "",
  type = "button",
  disabled = false,
  fullWidth = false,
}: ButtonProps) {
  const classes = [
    base,
    variants[variant],
    sizes[size],
    fullWidth ? "w-full" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  if (href) {
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      className={classes}
      disabled={disabled}
    >
      {children}
    </button>
  );
}
