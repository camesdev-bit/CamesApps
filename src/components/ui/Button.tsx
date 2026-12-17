import Link from "next/link";
import type { ComponentPropsWithoutRef, ReactNode } from "react";

type Variant = "primary" | "glass" | "ghost";
type Size = "sm" | "md" | "lg" | "xl";

const VARIANTS: Record<Variant, string> = {
  primary:
    "bg-accent text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.35),0_8px_20px_rgba(38,95,246,0.35)] hover:bg-accent-strong",
  glass: "glass hover:brightness-110",
  ghost: "text-foreground hover:bg-foreground/5",
};

const SIZES: Record<Size, string> = {
  sm: "h-9 px-4 text-sm rounded-full",
  md: "h-11 px-5 text-base rounded-full",
  lg: "h-13 px-7 text-lg rounded-full",
  // Download button: big and easy to hit on phones.
  xl: "h-16 w-full px-8 text-xl rounded-[var(--radius-lg)] tracking-wide",
};

interface BaseProps {
  variant?: Variant;
  size?: Size;
  className?: string;
  children: ReactNode;
}

function classes({ variant = "primary", size = "md", className = "" }: Omit<BaseProps, "children">) {
  return `inline-flex select-none items-center justify-center gap-2 uppercase transition-[transform,background-color,filter] duration-200 active:scale-[0.97] disabled:pointer-events-none disabled:opacity-50 ${VARIANTS[variant]} ${SIZES[size]} ${className}`;
}

export function Button({
  variant,
  size,
  className,
  children,
  type = "button",
  ...rest
}: BaseProps & ComponentPropsWithoutRef<"button">) {
  return (
    <button type={type} className={classes({ variant, size, className })} {...rest}>
      {children}
    </button>
  );
}

export function ButtonLink({
  variant,
  size,
  className,
  children,
  href,
  ...rest
}: BaseProps & ComponentPropsWithoutRef<typeof Link>) {
  return (
    <Link href={href} className={classes({ variant, size, className })} {...rest}>
      {children}
    </Link>
  );
}
