"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import type { AppListing } from "@/types/app";

interface AppCardProps {
  app: AppListing;
  /** Detail page link. Wired up in stage 2 (`/app/[slug]`). */
  href?: string;
  priority?: boolean;
}

/** Dark app card from the mockup: banner (with icon) on the left, name + description on the right. */
export function AppCard({ app, href, priority }: AppCardProps) {
  const body = (
    <>
      {/* Banner */}
      <div className="relative w-[38%] max-w-[150px] shrink-0 overflow-hidden rounded-[16px] bg-banner">
        <Image
          src={app.bannerUrl}
          alt=""
          fill
          sizes="150px"
          className="object-cover"
          priority={priority}
        />
        {/* App icon */}
        <div className="absolute left-2 top-2 size-[58%] max-w-[72px] overflow-hidden rounded-[16px] bg-icon-placeholder shadow-[0_4px_12px_rgba(10,18,31,0.25)] ring-1 ring-black/5">
          <Image src={app.iconUrl} alt={`Ikon ${app.name}`} fill sizes="72px" className="object-cover" />
        </div>
      </div>

      {/* Text */}
      <div className="flex min-w-0 flex-1 flex-col py-1">
        <h3 className="break-anywhere text-center text-[26px] uppercase leading-[1.1] text-card-fg sm:text-[28px]">
          {app.name}
        </h3>
        <p className="break-anywhere mt-2 line-clamp-5 text-[13px] leading-[1.35] text-card-muted sm:text-[14px]">
          {app.shortDescription}
        </p>
        <p className="mt-auto pt-2 text-[11px] uppercase tracking-wider text-white/45">
          v{app.version} · {(app.sizeBytes / 1024 / 1024).toFixed(0)} MB
        </p>
      </div>
    </>
  );

  const shell =
    "flex h-[170px] gap-3 rounded-[var(--radius-md)] border border-[var(--card-border)] bg-card p-2.5 shadow-[var(--shadow-soft)] sm:h-[190px] sm:gap-4 sm:p-3";

  return (
    <motion.article
      whileHover={{ y: -4, scale: 1.01 }}
      whileTap={{ scale: 0.985 }}
      className="h-full"
    >
      {href ? (
        <Link href={href} className={`${shell} rounded-[var(--radius-md)]`} aria-label={app.name}>
          {body}
        </Link>
      ) : (
        <div className={shell}>{body}</div>
      )}
    </motion.article>
  );
}
