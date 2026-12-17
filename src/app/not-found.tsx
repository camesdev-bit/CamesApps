import Link from "next/link";
import { Glass } from "@/components/ui/Glass";

// Shared 404. `/caindex` (lowercase) must land here too, never redirect.
export default function NotFound() {
  return (
    <main className="hero-grid flex flex-1 items-center justify-center px-6 py-20">
      <Glass className="w-full max-w-md rounded-[var(--radius-xl)] p-8 text-center">
        <p className="text-7xl uppercase leading-none">404</p>
        <h1 className="mt-3 text-2xl uppercase">Halaman tidak ditemukan</h1>
        <p className="mt-2 text-white/75">Halaman yang kamu cari tidak ada atau sudah dipindah.</p>
        <Link
          href="/"
          className="mt-6 inline-flex h-11 items-center rounded-full bg-white px-6 uppercase tracking-wide text-[#0a121f] transition hover:bg-white/90"
        >
          Kembali ke beranda
        </Link>
      </Glass>
    </main>
  );
}
