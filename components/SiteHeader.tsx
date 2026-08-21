import Link from "next/link";
import { Leaf, Menu } from "lucide-react";

export default function SiteHeader() {
  return (
    <header className="absolute left-0 top-0 z-50 w-full">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6 lg:px-8">
        <Link href="/" className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#173d2b] text-white shadow-sm">
            <Leaf size={22} strokeWidth={1.8} />
          </div>

          <div className="leading-tight">
            <p className="text-lg font-semibold tracking-[0.04em] text-white">
              NORTHLINE
            </p>

            <p className="text-[10px] font-medium uppercase tracking-[0.28em] text-white/65">
              Outdoor Co.
            </p>
          </div>
        </Link>

        <nav className="hidden items-center gap-8 text-sm font-medium text-white/80 md:flex">
          <Link className="transition hover:text-white" href="/">
            Home
          </Link>

          <Link className="transition hover:text-white" href="/services">
            Services
          </Link>

          <Link className="transition hover:text-white" href="/projects">
            Projects
          </Link>

          <Link className="transition hover:text-white" href="/about">
            About
          </Link>

          <Link className="transition hover:text-white" href="/contact">
            Contact
          </Link>
        </nav>

        <Link
          href="/contact"
          className="hidden rounded-full bg-[#d5b889] px-5 py-3 text-sm font-semibold text-[#173126] transition hover:bg-[#e0c99f] md:inline-flex"
        >
          Free Estimate
        </Link>

        <details className="relative md:hidden">
          <summary className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-white/[0.06] text-white">
            <Menu size={20} />
          </summary>

          <div className="absolute right-0 top-14 w-52 overflow-hidden rounded-2xl border border-white/10 bg-[#102d20] p-2 shadow-2xl">
            <Link
              href="/"
              className="block rounded-xl px-4 py-3 text-sm text-white/70 transition hover:bg-white/[0.06] hover:text-white"
            >
              Home
            </Link>

            <Link
              href="/services"
              className="block rounded-xl px-4 py-3 text-sm text-white/70 transition hover:bg-white/[0.06] hover:text-white"
            >
              Services
            </Link>

            <Link
              href="/projects"
              className="block rounded-xl px-4 py-3 text-sm text-white/70 transition hover:bg-white/[0.06] hover:text-white"
            >
              Projects
            </Link>

            <Link
              href="/about"
              className="block rounded-xl px-4 py-3 text-sm text-white/70 transition hover:bg-white/[0.06] hover:text-white"
            >
              About
            </Link>

            <Link
              href="/contact"
              className="mt-1 block rounded-xl bg-[#d5b889] px-4 py-3 text-center text-sm font-semibold text-[#173126]"
            >
              Free Estimate
            </Link>
          </div>
        </details>
      </div>
    </header>
  );
}