import type { ComponentPropsWithoutRef, ElementType, ReactNode } from "react";

type GlassProps<T extends ElementType> = {
  as?: T;
  /** `blue` = tinted navy glass (header), `neutral` = grey glass (FAB, modal). */
  tone?: "blue" | "neutral";
  children?: ReactNode;
  className?: string;
} & Omit<ComponentPropsWithoutRef<T>, "as" | "className" | "children">;

/** Liquid glass surface. Use only for header, pills, modals, dropdowns and the FAB. */
export function Glass<T extends ElementType = "div">({
  as,
  tone = "blue",
  className = "",
  children,
  ...rest
}: GlassProps<T>) {
  const Tag: ElementType = as ?? "div";
  return (
    <Tag className={`glass ${tone === "neutral" ? "glass-neutral" : ""} ${className}`} {...rest}>
      {children}
    </Tag>
  );
}
