import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Layers3,
  Leaf,
  Ruler,
  TreePine,
} from "lucide-react";

import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";

export const metadata: Metadata = {
  title: "Landscaping Projects | Northline Outdoor Co.",
  description:
    "Explore selected Northline Outdoor Co. landscaping, garden, planting, and hardscape projects.",
};

export default function ProjectsPage() {
  return (
    <main className="min-h-screen bg-[#f6f3ec] text-[#1c241f]">
      <SiteHeader />

      {/* HERO */}
      <section className="relative overflow-hidden bg-[#173d2b] px-6 pb-24 pt-40 text-white lg:px-8 lg:pb-32 lg:pt-48">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_78%_20%,rgba(213,184,137,0.16),transparent_30%),radial-gradient(circle_at_12%_90%,rgba(154,184,145,0.16),transparent_35%)]" />

        <div className="absolute -right-32 top-20 h-[430px] w-[430px] rounded-full border border-white/10" />
        <div className="absolute right-16 top-52 h-56 w-56 rounded-full border border-white/10" />

        <div className="relative mx-auto max-w-7xl">
          <p className="mb-6 text-xs font-bold uppercase tracking-[0.24em] text-[#b6c5b7]">
            Selected work
          </p>

          <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-end">
            <h1 className="max-w-4xl text-5xl font-semibold leading-[0.98] tracking-[-0.045em] sm:text-6xl lg:text-7xl">
              Outdoor spaces built
              <span className="block text-[#d5b889]">
                around real life.
              </span>
            </h1>

            <p className="max-w-xl text-lg leading-8 text-white/60">
              A selection of Northline landscapes designed to feel natural,
              useful, and connected to the homes around them.
            </p>
          </div>
        </div>
      </section>

      {/* FEATURED PROJECT */}
      <section className="px-6 py-24 lg:px-8 lg:py-32">
        <div className="mx-auto max-w-7xl">
          <div className="mb-14 grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
            <div>
              <p className="mb-5 text-xs font-bold uppercase tracking-[0.24em] text-[#6f7e70]">
                Featured transformation
              </p>

              <h2 className="text-4xl font-semibold tracking-[-0.035em] text-[#173126] sm:text-5xl">
                The Cedar House
              </h2>
            </div>

            <p className="max-w-2xl text-lg leading-8 text-[#68736b]">
              A complete backyard transformation centered around entertaining,
              planting, and creating an outdoor space the homeowners would
              actually use every day.
            </p>
          </div>

          <div className="relative min-h-[620px] overflow-hidden rounded-[38px]">
            <Image
              src="/images/cedar-house.jpg"
              alt="The Cedar House landscaped backyard"
              fill
              priority
              className="object-cover"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-[#102d20]/95 via-[#102d20]/15 to-transparent" />

            <div className="absolute inset-x-0 bottom-0 p-8 sm:p-12">
              <div className="max-w-3xl">
                <div className="mb-5 inline-flex rounded-full border border-white/20 bg-black/15 px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-white/75 backdrop-blur">
                  Full landscape transformation
                </div>

                <h3 className="text-3xl font-semibold tracking-[-0.025em] text-white sm:text-4xl">
                  From unused backyard to everyday outdoor living.
                </h3>

                <p className="mt-4 max-w-2xl text-lg leading-8 text-white/65">
                  The redesign introduced stronger gathering areas, cleaner
                  planting structure, and a more intentional connection between
                  the home and the landscape.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-6 grid gap-5 md:grid-cols-3">
            <div className="rounded-[26px] border border-[#ddd9cf] bg-white p-6">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#e6eee4] text-[#234d37]">
                <Ruler size={20} />
              </div>

              <h3 className="mt-5 text-lg font-semibold text-[#173126]">
                The Challenge
              </h3>

              <p className="mt-3 leading-7 text-[#6d776f]">
                The original yard lacked structure, gathering space, and a clear
                relationship to the home.
              </p>
            </div>

            <div className="rounded-[26px] border border-[#ddd9cf] bg-white p-6">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#e6eee4] text-[#234d37]">
                <Layers3 size={20} />
              </div>

              <h3 className="mt-5 text-lg font-semibold text-[#173126]">
                The Approach
              </h3>

              <p className="mt-3 leading-7 text-[#6d776f]">
                We organized the landscape into distinct areas for relaxing,
                entertaining, planting, and circulation.
              </p>
            </div>

            <div className="rounded-[26px] border border-[#ddd9cf] bg-white p-6">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#e6eee4] text-[#234d37]">
                <Leaf size={20} />
              </div>

              <h3 className="mt-5 text-lg font-semibold text-[#173126]">
                The Result
              </h3>

              <p className="mt-3 leading-7 text-[#6d776f]">
                A softer, more usable backyard that feels intentional without
                feeling overly designed.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* MORE PROJECTS */}
      <section className="bg-[#ebe8df] px-6 py-24 lg:px-8 lg:py-32">
        <div className="mx-auto max-w-7xl">
          <div className="mb-16">
            <p className="mb-5 text-xs font-bold uppercase tracking-[0.24em] text-[#6f7e70]">
              More Northline work
            </p>

            <h2 className="text-4xl font-semibold tracking-[-0.035em] text-[#173126] sm:text-5xl">
              Different properties.
              <span className="block text-[#71846f]">
                The same thoughtful approach.
              </span>
            </h2>
          </div>

          <div className="grid gap-7 lg:grid-cols-2">
            {/* MEADOW WALK */}
            <article className="overflow-hidden rounded-[34px] border border-[#d9d5ca] bg-[#f7f4ed]">
              <div className="group relative min-h-[430px] overflow-hidden">
                <Image
                  src="/images/meadow-walk.jpg"
                  alt="Meadow Walk garden redesign"
                  fill
                  className="object-cover transition duration-700 group-hover:scale-[1.04]"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#173126]/70 via-transparent to-transparent" />
              </div>

              <div className="p-8 sm:p-10">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#809080]">
                  Garden redesign
                </p>

                <h3 className="mt-3 text-3xl font-semibold tracking-[-0.025em] text-[#173126]">
                  Meadow Walk
                </h3>

                <p className="mt-4 leading-7 text-[#6d776f]">
                  A planting-focused redesign built around texture, movement,
                  privacy, and a stronger year-round garden structure.
                </p>

                <div className="mt-7 space-y-3">
                  <div className="flex items-start gap-3">
                    <CheckCircle2
                      size={18}
                      className="mt-0.5 shrink-0 text-[#71846f]"
                    />

                    <p className="text-sm text-[#59645c]">
                      Layered planting and garden beds
                    </p>
                  </div>

                  <div className="flex items-start gap-3">
                    <CheckCircle2
                      size={18}
                      className="mt-0.5 shrink-0 text-[#71846f]"
                    />

                    <p className="text-sm text-[#59645c]">
                      Cleaner visual boundaries
                    </p>
                  </div>

                  <div className="flex items-start gap-3">
                    <CheckCircle2
                      size={18}
                      className="mt-0.5 shrink-0 text-[#71846f]"
                    />

                    <p className="text-sm text-[#59645c]">
                      Lower-maintenance plant selections
                    </p>
                  </div>
                </div>
              </div>
            </article>

            {/* STONE RIDGE */}
            <article className="overflow-hidden rounded-[34px] border border-[#d9d5ca] bg-[#f7f4ed]">
              <div className="group relative min-h-[430px] overflow-hidden">
                <Image
                  src="/images/stone-ridge.jpg"
                  alt="Stone Ridge Patio hardscape project"
                  fill
                  className="object-cover transition duration-700 group-hover:scale-[1.04]"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#3f3527]/70 via-transparent to-transparent" />
              </div>

              <div className="p-8 sm:p-10">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#809080]">
                  Hardscape & planting
                </p>

                <h3 className="mt-3 text-3xl font-semibold tracking-[-0.025em] text-[#173126]">
                  Stone Ridge Patio
                </h3>

                <p className="mt-4 leading-7 text-[#6d776f]">
                  A hardscape project designed to create a stronger outdoor
                  gathering area while keeping the materials grounded in the
                  surrounding landscape.
                </p>

                <div className="mt-7 space-y-3">
                  <div className="flex items-start gap-3">
                    <CheckCircle2
                      size={18}
                      className="mt-0.5 shrink-0 text-[#71846f]"
                    />

                    <p className="text-sm text-[#59645c]">
                      Stone pathway and patio detailing
                    </p>
                  </div>

                  <div className="flex items-start gap-3">
                    <CheckCircle2
                      size={18}
                      className="mt-0.5 shrink-0 text-[#71846f]"
                    />

                    <p className="text-sm text-[#59645c]">
                      Integrated landscape borders
                    </p>
                  </div>

                  <div className="flex items-start gap-3">
                    <CheckCircle2
                      size={18}
                      className="mt-0.5 shrink-0 text-[#71846f]"
                    />

                    <p className="text-sm text-[#59645c]">
                      Planting designed to soften the hardscape
                    </p>
                  </div>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* DESIGN PHILOSOPHY */}
      <section className="bg-[#173d2b] px-6 py-24 text-white lg:px-8 lg:py-32">
        <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="mb-5 text-xs font-bold uppercase tracking-[0.24em] text-[#a9b8aa]">
              What ties it together
            </p>

            <h2 className="max-w-xl text-4xl font-semibold leading-tight tracking-[-0.035em] sm:text-5xl">
              Every project should feel
              <span className="text-[#d5b889]"> specific to its home.</span>
            </h2>

            <p className="mt-7 max-w-xl text-lg leading-8 text-white/60">
              Northline doesn't aim to give every property the same look. We
              focus on proportion, material, planting, and function so the
              finished space feels like it belongs where it was built.
            </p>
          </div>

          <div className="rounded-[34px] border border-white/10 bg-white/[0.055] p-8 sm:p-10">
            <div className="flex gap-5 border-b border-white/10 pb-7">
              <TreePine
                size={22}
                className="mt-1 shrink-0 text-[#d5b889]"
              />

              <div>
                <h3 className="text-xl font-semibold">
                  Start with the surroundings
                </h3>

                <p className="mt-3 leading-7 text-white/55">
                  The home, existing trees, architecture, sunlight, and property
                  layout all influence the design.
                </p>
              </div>
            </div>

            <div className="flex gap-5 border-b border-white/10 py-7">
              <Layers3
                size={22}
                className="mt-1 shrink-0 text-[#d5b889]"
              />

              <div>
                <h3 className="text-xl font-semibold">
                  Build visual structure
                </h3>

                <p className="mt-3 leading-7 text-white/55">
                  Strong landscapes use repetition, contrast, pathways, and
                  defined gathering spaces to create order.
                </p>
              </div>
            </div>

            <div className="flex gap-5 pt-7">
              <Leaf
                size={22}
                className="mt-1 shrink-0 text-[#d5b889]"
              />

              <div>
                <h3 className="text-xl font-semibold">
                  Let the landscape mature
                </h3>

                <p className="mt-3 leading-7 text-white/55">
                  Good planting should improve as it grows instead of looking
                  finished only on installation day.
                </p>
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
                Your property could be next
              </p>

              <h2 className="text-4xl font-semibold leading-tight tracking-[-0.035em] text-[#173126] sm:text-5xl">
                Have an outdoor space you'd like to rethink?
              </h2>

              <p className="mt-6 max-w-2xl text-lg leading-8 text-[#173126]/65">
                Tell us what isn't working and what you'd like the property to
                become.
              </p>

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