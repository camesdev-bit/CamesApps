/**
 * Site logo. Placeholder mark until the real logo file is provided —
 * drop it at /public/logo.png and swap the inner content for <Image>.
 */
export function BrandLogo({ className = "" }: { className?: string }) {
  return (
    <div
      className={`grid shrink-0 place-items-center rounded-[22px] bg-accent-soft text-[#0a0f2c] ring-4 ring-white/15 shadow-[inset_0_1px_0_rgba(255,255,255,0.4),0_6px_18px_rgba(4,12,40,0.35)] ${className}`}
    >
      <span className="text-center uppercase leading-[0.95]">
        <span className="block text-[1.35em] tracking-wide">Cames</span>
        <span className="block text-[0.95em] tracking-[0.2em]">Apps</span>
      </span>
    </div>
  );
}
