import type { Metadata, Viewport } from "next";
import { Anton } from "next/font/google";
import { MotionProvider } from "@/components/motion/MotionProvider";
import { THEME_INIT_SCRIPT } from "@/lib/theme";
import "./globals.css";

// Every piece of text on the site uses Anton.
const anton = Anton({
  variable: "--font-anton",
  weight: "400",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "CamesApps — Marketplace Aplikasi Android",
    template: "%s · CamesApps",
  },
  description:
    "Temukan dan unduh aplikasi Android (APK) dari developer independen. Tanpa login, tanpa ribet.",
  applicationName: "CamesApps",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#265ff6" },
    { media: "(prefers-color-scheme: dark)", color: "#1a47c4" },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="id" className={`${anton.variable} h-full antialiased`} suppressHydrationWarning>
      <head>
        {/* Applies the saved manual theme before first paint (no flash). */}
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="flex min-h-full flex-col">
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
