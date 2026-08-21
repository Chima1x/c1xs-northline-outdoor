import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Leaf,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";

import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";

export const metadata: Metadata = {
  title: "About Northline | Northline Outdoor Co.",
  description:
    "Learn about Northline Outdoor Co., our approach to landscaping, craftsmanship, and outdoor spaces designed around home.",
};

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-[#f6f3ec] text-[#1c241f]">
      <SiteHeader />

      {/* HERO */}
      <section className="relative overflow-hidden bg-[#173d2b] px-6 pb-24 pt-40 text-white lg:px-8 lg:pb-32 lg:pt-48">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_18%,rgba(213,184,137,0.17),transparent_30%),radial-gradient(circle_at_12%_90%,rgba(154,184,145,0.16),transparent_35%)]" />

        <div className="absolute -right-28 top-20 h-[420px] w-[420px] rounded-full border border-white/10" />
        <div className="absolute right-20 top-48 h-52 w-52 rounded-full border border-white/10" />

        <div className="relative mx-auto max-w-7xl">
          <p className="mb-6 text-xs font-bold uppercase tracking-[0.24em] text-[#b6c5b7]">
            About Northline
          </p>

          <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-end">
            <h1 className="max-w-4xl text-5xl font-semibold leading-[0.98] tracking-[-0.045em] sm:text-6xl lg:text-7xl">
              Landscaping built on
              <span className="block text-[#d5b889]">
                thoughtful decisions.
              </span>
            </h1>

            <p className="max-w-xl text-lg leading-8 text-white/60">
              Northline was built around a simple idea: outdoor spaces should
              feel connected to the homes and people they belong to.
            </p>
          </div>
        </div>
      </section>

      {/* STORY */}
      <section className="px-6 py-24 lg:px-8 lg:py-32">
        <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-2 lg:items-center">
          <div className="relative min-h-[560px] overflow-hidden rounded-[38px]">
            <Image
              src="/images/hero-landscape.jpg"
              alt="A thoughtfully designed Northline outdoor living space"
              fill
              priority
              className="object-cover"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-[#173126]/65 via-transparent to-transparent" />

            <div className="absolute bottom-0 left-0 p-8 sm:p-10">
              <div className="rounded-3xl border border-white/15 bg-[#102d20]/65 p-6 text-white backdrop-blur-md">
                <p className="text-3xl font-semibold text-[#d5b889]">12+</p>
                <p className="mt-2 text-sm leading-6 text-white/60">
                  Years of experience shaping outdoor spaces around the way
                  homeowners actually live.
                </p>
              </div>
            </div>
          </div>

          <div>
            <p className="mb-5 text-xs font-bold uppercase tracking-[0.24em] text-[#6f7e70]">
              Our story
            </p>

            <h2 className="max-w-xl text-4xl font-semibold leading-tight tracking-[-0.035em] text-[#173126] sm:text-5xl">
              We don't believe every yard
              <span className="block text-[#71846f]">
                should look the same.
              </span>
            </h2>

            <div className="mt-7 space-y-5 text-lg leading-8 text-[#68736b]">
              <p>
                Northline began with a focus on residential landscapes that
                looked considered without feeling overly designed.
              </p>

              <p>
                Over time, that philosophy grew into a full approach covering
                landscape design, planting, hardscaping, property care, and
                complete outdoor transformations.
              </p>

              <p>
                Every project starts by understanding the property itself:
                architecture, sunlight, movement, maintenance needs, and how the
                people living there want to use the space.
              </p>
            </div>

            <Link
              href="/projects"
              className="mt-9 inline-flex items-center gap-2 rounded-full bg-[#173d2b] px-6 py-4 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-[#214d38]"
            >
              Explore Our Projects
              <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>

      {/* VALUES */}
      <section className="bg-[#ebe8df] px-6 py-24 lg:px-8 lg:py-32">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
            <div>
              <p className="mb-5 text-xs font-bold uppercase tracking-[0.24em] text-[#6f7e70]">
                What matters to us
              </p>

              <h2 className="text-4xl font-semibold leading-tight tracking-[-0.035em] text-[#173126] sm:text-5xl">
                The principles behind
                <span className="block text-[#71846f]">every project.</span>
              </h2>
            </div>

            <p className="max-w-2xl text-lg leading-8 text-[#657068]">
              Good work isn't only about the finished landscape. It's also
              about how the project is planned, communicated, and built.
            </p>
          </div>

          <div className="mt-16 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            <article className="rounded-[30px] bg-[#173d2b] p-8 text-white">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 text-[#d5b889]">
                <Sparkles size={22} />
              </div>

              <h3 className="mt-7 text-xl font-semibold">
                Thoughtful Design
              </h3>

              <p className="mt-3 leading-7 text-white/55">
                Decisions should solve real problems, not simply follow trends.
              </p>
            </article>

            <article className="rounded-[30px] border border-[#d9d5ca] bg-[#f7f4ed] p-8">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#e5ece2] text-[#234d37]">
                <ShieldCheck size={22} />
              </div>

              <h3 className="mt-7 text-xl font-semibold text-[#173126]">
                Dependable Work
              </h3>

              <p className="mt-3 leading-7 text-[#69736b]">
                Clear expectations, careful execution, and work designed to
                hold up over time.
              </p>
            </article>

            <article className="rounded-[30px] border border-[#d9d5ca] bg-[#f7f4ed] p-8">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#e5ece2] text-[#234d37]">
                <Users size={22} />
              </div>

              <h3 className="mt-7 text-xl font-semibold text-[#173126]">
                Honest Communication
              </h3>

              <p className="mt-3 leading-7 text-[#69736b]">
                Homeowners should always understand what's happening and why.
              </p>
            </article>

            <article className="rounded-[30px] bg-[#d5b889] p-8">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#173126]/10 text-[#173126]">
                <Leaf size={22} />
              </div>

              <h3 className="mt-7 text-xl font-semibold text-[#173126]">
                Built for Growth
              </h3>

              <p className="mt-3 leading-7 text-[#173126]/65">
                Landscapes should become better as plants mature and the space
                settles into the home.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* APPROACH */}
      <section className="bg-[#173d2b] px-6 py-24 text-white lg:px-8 lg:py-32">
        <div className="mx-auto grid max-w-7xl gap-16 lg:grid-cols-2">
          <div>
            <p className="mb-5 text-xs font-bold uppercase tracking-[0.24em] text-[#a9b8aa]">
              The Northline approach
            </p>

            <h2 className="max-w-xl text-4xl font-semibold leading-tight tracking-[-0.035em] sm:text-5xl">
              We design for
              <span className="text-[#d5b889]"> what happens after.</span>
            </h2>

            <p className="mt-7 max-w-xl text-lg leading-8 text-white/60">
              Installation day matters, but so do the seasons and years that
              follow. Our decisions consider how outdoor spaces will mature,
              function, and be maintained over time.
            </p>
          </div>

          <div className="rounded-[34px] border border-white/10 bg-white/[0.055] p-8 sm:p-10">
            <div className="space-y-7">
              <div className="flex gap-4">
                <CheckCircle2
                  size={21}
                  className="mt-1 shrink-0 text-[#d5b889]"
                />

                <div>
                  <h3 className="font-semibold">Understand the property</h3>
                  <p className="mt-2 leading-7 text-white/55">
                    Existing conditions guide the plan instead of getting
                    ignored by it.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <CheckCircle2
                  size={21}
                  className="mt-1 shrink-0 text-[#d5b889]"
                />

                <div>
                  <h3 className="font-semibold">Design around real use</h3>
                  <p className="mt-2 leading-7 text-white/55">
                    Spaces need to work for everyday life, entertaining, pets,
                    children, and maintenance.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <CheckCircle2
                  size={21}
                  className="mt-1 shrink-0 text-[#d5b889]"
                />

                <div>
                  <h3 className="font-semibold">Choose details intentionally</h3>
                  <p className="mt-2 leading-7 text-white/55">
                    Materials, plants, borders, and pathways all contribute to
                    how the finished property feels.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <CheckCircle2
                  size={21}
                  className="mt-1 shrink-0 text-[#d5b889]"
                />

                <div>
                  <h3 className="font-semibold">Think beyond installation</h3>
                  <p className="mt-2 leading-7 text-white/55">
                    Great landscapes should continue improving instead of
                    becoming harder to manage.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 py-24 lg:px-8 lg:py-32">
        <div className="mx-auto max-w-7xl">
          <div className="relative overflow-hidden rounded-[38px] bg-[#d5b889] p-8 sm:p-12 lg:p-16">
            <div className="absolute -right-24 -top-28 h-80 w-80 rounded-full border border-[#173126]/10" />
            <div className="absolute right-16 top-6 h-44 w-44 rounded-full border border-[#173126]/10" />

            <div className="relative max-w-3xl">
              <p className="mb-5 text-xs font-bold uppercase tracking-[0.22em] text-[#173126]/55">
                Let's build something thoughtful
              </p>

              <h2 className="text-4xl font-semibold leading-tight tracking-[-0.035em] text-[#173126] sm:text-5xl">
                Ready to rethink your outdoor space?
              </h2>

              <Link
                href="/contact"
                className="mt-9 inline-flex items-center gap-2 rounded-full bg-[#173d2b] px-7 py-4 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-[#214d38]"
              >
                Request a Free Estimate
                <ArrowRight size={17} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}