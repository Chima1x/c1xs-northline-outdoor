import Link from "next/link";
import { Leaf } from "lucide-react";

export default function SiteFooter() {
  return (
    <footer className="bg-[#102d20] px-6 pb-8 pt-16 text-white lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 border-b border-white/10 pb-14 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <Link href="/" className="inline-flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-white/[0.07] text-[#d5b889]">
                <Leaf size={22} strokeWidth={1.8} />
              </div>

              <div className="leading-tight">
                <p className="text-lg font-semibold tracking-[0.04em]">
                  NORTHLINE
                </p>

                <p className="text-[10px] font-medium uppercase tracking-[0.28em] text-white/45">
                  Outdoor Co.
                </p>
              </div>
            </Link>

            <p className="mt-6 max-w-md leading-7 text-white/45">
              Thoughtful landscaping, dependable property care, and outdoor
              spaces designed around the way you live.
            </p>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#d5b889]">
              Explore
            </p>

            <div className="mt-5 flex flex-col gap-3 text-sm text-white/55">
              <Link href="/" className="transition hover:text-white">
                Home
              </Link>

              <Link href="/services" className="transition hover:text-white">
                Services
              </Link>

              <Link href="/projects" className="transition hover:text-white">
                Projects
              </Link>

              <Link href="/about" className="transition hover:text-white">
                About
              </Link>
            </div>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#d5b889]">
              Contact
            </p>

            <div className="mt-5 space-y-3 text-sm text-white/55">
              <p>(555) 014-7826</p>
              <p>hello@northlineoutdoor.com</p>
              <p>Greater Cedar Valley Area</p>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-4 pt-7 text-xs text-white/35 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Northline Outdoor Co. All rights reserved.</p>

          <p>Concept website created for the C1XS Studios portfolio.</p>
        </div>
      </div>
    </footer>
  );
}