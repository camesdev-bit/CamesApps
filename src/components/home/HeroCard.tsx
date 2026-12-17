import { BrandLogo } from "@/components/brand/BrandLogo";
import { ThemeToggle } from "@/components/theme/ThemeToggle";
import { Glass } from "@/components/ui/Glass";

/** Liquid-glass header card: logo + welcome text (acts as the navbar). */
export function HeroCard() {
  return (
    <Glass as="header" className="flex flex-wrap items-center gap-3 rounded-[var(--radius-md)] p-3 pr-4 sm:gap-6 sm:p-4 sm:pr-6">
      <BrandLogo className="size-[72px] sm:size-[104px]" />
      <div className="min-w-0 flex-1 basis-40 self-start pt-1 sm:pt-2">
        <h1 className="text-[19px] uppercase leading-[1.08] text-white sm:text-[34px]">
          Selamat Datang
          <br />
          di CamesApps
        </h1>
        <p className="mt-1.5 text-[12px] leading-snug text-white/75 sm:text-[15px]">
          Unduh aplikasi Android tanpa login.
        </p>
      </div>
      <ThemeToggle className="ml-auto sm:ml-0" />
    </Glass>
  );
}
