import Image from "next/image";

/**
 * Site logo, from the logo file supplied by the owner (`public/logo.webp`).
 */
export function BrandLogo({ className = "" }: { className?: string }) {
  return (
    <Image
      src="/logo.webp"
      alt="CamesApps"
      width={2048}
      height={2048}
      priority
      className={`size-full rounded-[22px] object-cover ring-4 ring-white/15 shadow-[inset_0_1px_0_rgba(255,255,255,0.4),0_6px_18px_rgba(4,12,40,0.35)] ${className}`}
    />
  );
}
