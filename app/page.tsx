import Image from "next/image";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Clock,
  Leaf,
  Mail,
  MapPin,
  Phone,
  Quote,
  Send,
  ShieldCheck,
  Sparkles,
  TreePine,
} from "lucide-react";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#f6f3ec] text-[#1c241f]">
     <SiteHeader />
      {/* HERO */}
      <section className="relative min-h-[760px] overflow-hidden bg-[#173d2b]">
        {/* Decorative background */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_75%_25%,rgba(154,184,145,0.20),transparent_34%),radial-gradient(circle_at_20%_85%,rgba(213,184,137,0.13),transparent_28%)]" />

{/* HERO IMAGE */}
<div className="absolute inset-y-0 right-0 hidden w-[52%] lg:block">
  <Image
    src="/images/hero-landscape.jpg"
    alt="Professionally landscaped outdoor living space"
    fill
    priority
    className="object-cover"
  />

  <div className="absolute inset-0 bg-gradient-to-r from-[#173d2b] via-[#173d2b]/70 to-[#173d2b]/10" />
  <div className="absolute inset-0 bg-[#173d2b]/10" />
</div>

        <div className="relative mx-auto flex min-h-[760px] max-w-7xl items-center px-6 pb-20 pt-36 lg:px-8">
          <div className="max-w-3xl">
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-medium uppercase tracking-[0.18em] text-[#d7e3d8] backdrop-blur">
              <TreePine size={15} />
              Thoughtful outdoor craftsmanship
            </div>

            <h1 className="max-w-4xl text-5xl font-semibold leading-[0.98] tracking-[-0.045em] text-white sm:text-6xl lg:text-7xl">
              Outdoor spaces,
              <span className="block text-[#d5b889]">built to belong.</span>
            </h1>

            <p className="mt-7 max-w-2xl text-lg leading-8 text-white/70 sm:text-xl">
              Professional landscaping and property care designed around your
              home, your lifestyle, and the way you want to enjoy the outdoors.
            </p>

            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#d5b889] px-7 py-4 text-sm font-semibold text-[#173126] transition hover:-translate-y-0.5 hover:bg-[#e2c99f]"
              >
                Request a Free Estimate
                <ArrowRight size={17} />
              </a>

              <a
                href="#projects"
                className="inline-flex items-center justify-center rounded-full border border-white/20 bg-white/5 px-7 py-4 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                Explore Our Work
              </a>
            </div>

            <div className="mt-14 grid max-w-2xl grid-cols-1 gap-6 border-t border-white/10 pt-7 sm:grid-cols-3">
              <div>
                <p className="text-2xl font-semibold text-white">12+</p>
                <p className="mt-1 text-sm text-white/50">
                  Years of experience
                </p>
              </div>

              <div>
                <p className="text-2xl font-semibold text-white">350+</p>
                <p className="mt-1 text-sm text-white/50">
                  Outdoor projects
                </p>
              </div>

              <div>
                <p className="text-2xl font-semibold text-white">4.9/5</p>
                <p className="mt-1 text-sm text-white/50">
                  Homeowner rating
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 h-20 w-full bg-gradient-to-t from-[#f6f3ec] to-transparent" />
      </section>

      {/* INTRO / TRUST */}
      <section className="px-6 py-24 lg:px-8 lg:py-32">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
            <div>
              <p className="mb-5 text-xs font-bold uppercase tracking-[0.24em] text-[#6f7e70]">
                Landscaping done differently
              </p>

              <h2 className="text-4xl font-semibold leading-tight tracking-[-0.035em] text-[#173126] sm:text-5xl">
                Better outdoor spaces start with better thinking.
              </h2>
            </div>

            <div>
              <p className="max-w-2xl text-lg leading-8 text-[#657068]">
                From routine property care to complete outdoor
                transformations, Northline combines thoughtful design,
                dependable craftsmanship, and clear communication to create
                landscapes that feel like a natural extension of your home.
              </p>
            </div>
          </div>

          <div className="mt-16 grid gap-5 md:grid-cols-3">
            <div className="rounded-[28px] border border-[#dedbd2] bg-white p-7 shadow-[0_18px_50px_rgba(24,50,37,0.05)]">
              <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#e6eee4] text-[#234d37]">
                <Sparkles size={22} />
              </div>

              <h3 className="text-xl font-semibold text-[#173126]">
                Thoughtful Design
              </h3>

              <p className="mt-3 leading-7 text-[#6b746d]">
                Outdoor plans shaped around your property rather than a
                one-size-fits-all template.
              </p>
            </div>

            <div className="rounded-[28px] border border-[#dedbd2] bg-white p-7 shadow-[0_18px_50px_rgba(24,50,37,0.05)]">
              <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#e6eee4] text-[#234d37]">
                <ShieldCheck size={22} />
              </div>

              <h3 className="text-xl font-semibold text-[#173126]">
                Reliable Craftsmanship
              </h3>

              <p className="mt-3 leading-7 text-[#6b746d]">
                Careful installation, quality materials, and attention to the
                details that make landscapes last.
              </p>
            </div>

            <div className="rounded-[28px] border border-[#dedbd2] bg-white p-7 shadow-[0_18px_50px_rgba(24,50,37,0.05)]">
              <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#e6eee4] text-[#234d37]">
                <TreePine size={22} />
              </div>

              <h3 className="text-xl font-semibold text-[#173126]">
                Built Around Home
              </h3>

              <p className="mt-3 leading-7 text-[#6b746d]">
                Spaces designed to look beautiful, function naturally, and
                become part of everyday life.
              </p>
            </div>
          </div>
        </div>
      </section>
            {/* SERVICES */}
      <section
        id="services"
        className="bg-[#ebe8df] px-6 py-24 lg:px-8 lg:py-32"
      >
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <p className="mb-5 text-xs font-bold uppercase tracking-[0.24em] text-[#6f7e70]">
                What we do
              </p>

              <h2 className="text-4xl font-semibold leading-tight tracking-[-0.035em] text-[#173126] sm:text-5xl">
                Everything your outdoors need,
                <span className="block text-[#71846f]">
                  handled with intention.
                </span>
              </h2>
            </div>

            <p className="max-w-xl text-lg leading-8 text-[#657068]">
              Whether your property needs consistent care or a complete
              transformation, Northline brings the same thoughtful approach to
              every project.
            </p>
          </div>

          <div className="mt-16 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {/* SERVICE 1 */}
            <article className="group rounded-[30px] bg-[#173d2b] p-8 text-white transition duration-300 hover:-translate-y-1">
              <div className="mb-10 flex items-center justify-between">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 text-[#d5b889]">
                  <TreePine size={23} />
                </div>

                <ArrowUpRight
                  size={21}
                  className="text-white/35 transition group-hover:text-[#d5b889]"
                />
              </div>

              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#a9b8aa]">
                01
              </p>

              <h3 className="text-2xl font-semibold">
                Landscape Design
              </h3>

              <p className="mt-4 leading-7 text-white/60">
                Thoughtful landscape layouts that balance beauty, function,
                maintenance, and the character of your home.
              </p>
            </article>

            {/* SERVICE 2 */}
            <article className="group rounded-[30px] border border-[#d9d5ca] bg-[#f7f4ed] p-8 transition duration-300 hover:-translate-y-1 hover:shadow-[0_20px_60px_rgba(24,50,37,0.07)]">
              <div className="mb-10 flex items-center justify-between">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#e4ece1] text-[#234d37]">
                  <Leaf size={23} />
                </div>

                <ArrowUpRight
                  size={21}
                  className="text-[#9aa39c] transition group-hover:text-[#234d37]"
                />
              </div>

              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#88948a]">
                02
              </p>

              <h3 className="text-2xl font-semibold text-[#173126]">
                Property Care
              </h3>

              <p className="mt-4 leading-7 text-[#687269]">
                Dependable seasonal and routine care that keeps outdoor spaces
                healthy, clean, and consistently well maintained.
              </p>
            </article>

            {/* SERVICE 3 */}
            <article className="group rounded-[30px] border border-[#d9d5ca] bg-[#f7f4ed] p-8 transition duration-300 hover:-translate-y-1 hover:shadow-[0_20px_60px_rgba(24,50,37,0.07)]">
              <div className="mb-10 flex items-center justify-between">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#e4ece1] text-[#234d37]">
                  <Sparkles size={23} />
                </div>

                <ArrowUpRight
                  size={21}
                  className="text-[#9aa39c] transition group-hover:text-[#234d37]"
                />
              </div>

              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#88948a]">
                03
              </p>

              <h3 className="text-2xl font-semibold text-[#173126]">
                Hardscaping
              </h3>

              <p className="mt-4 leading-7 text-[#687269]">
                Patios, pathways, borders, and structural outdoor details built
                to complement the surrounding landscape.
              </p>
            </article>

            {/* SERVICE 4 */}
            <article className="group rounded-[30px] border border-[#d9d5ca] bg-[#f7f4ed] p-8 transition duration-300 hover:-translate-y-1 hover:shadow-[0_20px_60px_rgba(24,50,37,0.07)]">
              <div className="mb-10 flex items-center justify-between">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#e4ece1] text-[#234d37]">
                  <Leaf size={23} />
                </div>

                <ArrowUpRight
                  size={21}
                  className="text-[#9aa39c] transition group-hover:text-[#234d37]"
                />
              </div>

              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#88948a]">
                04
              </p>

              <h3 className="text-2xl font-semibold text-[#173126]">
                Planting & Mulching
              </h3>

              <p className="mt-4 leading-7 text-[#687269]">
                Plant selections and finishing details chosen to create
                healthier beds and stronger visual character.
              </p>
            </article>

            {/* SERVICE 5 */}
            <article className="group rounded-[30px] border border-[#d9d5ca] bg-[#f7f4ed] p-8 transition duration-300 hover:-translate-y-1 hover:shadow-[0_20px_60px_rgba(24,50,37,0.07)]">
              <div className="mb-10 flex items-center justify-between">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#e4ece1] text-[#234d37]">
                  <TreePine size={23} />
                </div>

                <ArrowUpRight
                  size={21}
                  className="text-[#9aa39c] transition group-hover:text-[#234d37]"
                />
              </div>

              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#88948a]">
                05
              </p>

              <h3 className="text-2xl font-semibold text-[#173126]">
                Seasonal Cleanup
              </h3>

              <p className="mt-4 leading-7 text-[#687269]">
                Spring and fall cleanup services that prepare your property for
                the season ahead.
              </p>
            </article>

            {/* SERVICE 6 */}
            <article className="group rounded-[30px] bg-[#d5b889] p-8 transition duration-300 hover:-translate-y-1">
              <div className="mb-10 flex items-center justify-between">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#173126]/10 text-[#173126]">
                  <ArrowRight size={23} />
                </div>

                <ArrowUpRight
                  size={21}
                  className="text-[#173126]/40 transition group-hover:text-[#173126]"
                />
              </div>

              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#173126]/55">
                Have something else in mind?
              </p>

              <h3 className="text-2xl font-semibold text-[#173126]">
                Custom Outdoor Projects
              </h3>

              <p className="mt-4 leading-7 text-[#173126]/70">
                Tell us what you're imagining. We'll help determine the right
                approach for your property.
              </p>
            </article>
          </div>
        </div>
      </section>
            {/* PROJECTS */}
      <section
        id="projects"
        className="bg-[#f6f3ec] px-6 py-24 lg:px-8 lg:py-32"
      >
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="mb-5 text-xs font-bold uppercase tracking-[0.24em] text-[#6f7e70]">
                Selected projects
              </p>

              <h2 className="text-4xl font-semibold tracking-[-0.035em] text-[#173126] sm:text-5xl">
                Landscapes made
                <span className="block text-[#71846f]">to live in.</span>
              </h2>
            </div>

            <a
              href="#contact"
              className="inline-flex w-fit items-center gap-2 text-sm font-semibold text-[#234d37]"
            >
              Start your project
              <ArrowRight size={17} />
            </a>
          </div>

          <div className="mt-16 grid gap-6 lg:grid-cols-12">
            {/* PROJECT 1 */}
            <article className="group relative min-h-[520px] overflow-hidden rounded-[34px] bg-[#264c38] lg:col-span-7">
              <Image
  src="/images/cedar-house.jpg"
  alt="Cedar House landscaped backyard project"
  fill
  className="object-cover transition duration-700 group-hover:scale-[1.04]"
/>

<div className="absolute inset-0 bg-gradient-to-t from-[#102d20]/95 via-[#173126]/25 to-transparent" />

              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent p-8 pt-36 sm:p-10">
                <div className="mb-4 inline-flex rounded-full border border-white/20 bg-black/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-white/75 backdrop-blur">
                  Complete transformation
                </div>

                <h3 className="text-3xl font-semibold tracking-[-0.025em] text-white sm:text-4xl">
                  The Cedar House
                </h3>

                <p className="mt-3 max-w-xl leading-7 text-white/65">
                  A tired suburban backyard transformed into a relaxed outdoor
                  space for entertaining, planting, and everyday family life.
                </p>
              </div>
            </article>

            <div className="grid gap-6 lg:col-span-5">
              {/* PROJECT 2 */}
              <article className="group relative min-h-[245px] overflow-hidden rounded-[34px] bg-[#9aaa8c]">
                <Image
  src="/images/meadow-walk.jpg"
  alt="Meadow Walk garden redesign project"
  fill
  className="object-cover transition duration-700 group-hover:scale-[1.05]"
/>

<div className="absolute inset-0 bg-gradient-to-t from-[#173126]/90 via-[#173126]/15 to-transparent" />

                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#173126]/80 to-transparent p-8 pt-20">
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-white/60">
                    Garden redesign
                  </p>

                  <h3 className="mt-2 text-2xl font-semibold text-white">
                    Meadow Walk
                  </h3>
                </div>
              </article>

              {/* PROJECT 3 */}
              <article className="group relative min-h-[245px] overflow-hidden rounded-[34px] bg-[#c1a77d]">
                <Image
  src="/images/stone-ridge.jpg"
  alt="Stone Ridge hardscape and landscaping project"
  fill
  className="object-cover transition duration-700 group-hover:scale-[1.05]"
/>

<div className="absolute inset-0 bg-gradient-to-t from-[#3f3527]/90 via-[#3f3527]/15 to-transparent" />

                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#3f3527]/80 to-transparent p-8 pt-20">
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-white/60">
                    Hardscape & planting
                  </p>

                  <h3 className="mt-2 text-2xl font-semibold text-white">
                    Stone Ridge Patio
                  </h3>
                </div>
              </article>
            </div>
          </div>

        </div>
      </section>
            {/* ABOUT */}
      <section
        id="about"
        className="bg-[#173d2b] px-6 py-24 text-white lg:px-8 lg:py-32"
      >
        <div className="mx-auto grid max-w-7xl gap-16 lg:grid-cols-2 lg:items-center">
          {/* LEFT SIDE */}
          <div>
            <p className="mb-5 text-xs font-bold uppercase tracking-[0.24em] text-[#a9b8aa]">
              Why Northline
            </p>

            <h2 className="max-w-xl text-4xl font-semibold leading-tight tracking-[-0.035em] sm:text-5xl">
              Good landscaping should feel like it
              <span className="text-[#d5b889]"> always belonged there.</span>
            </h2>

            <p className="mt-7 max-w-xl text-lg leading-8 text-white/60">
              We believe the best outdoor spaces aren't simply installed.
              They're considered — how they'll grow, how they'll be used, and
              how they'll become part of the home around them.
            </p>

            <a
              href="#contact"
              className="mt-9 inline-flex items-center gap-2 rounded-full bg-[#d5b889] px-6 py-4 text-sm font-semibold text-[#173126] transition hover:bg-[#e1c89f]"
            >
              Meet Northline
              <ArrowRight size={17} />
            </a>
          </div>

          {/* RIGHT SIDE */}
          <div className="rounded-[34px] border border-white/10 bg-white/[0.055] p-7 backdrop-blur-sm sm:p-10">
            <div className="border-b border-white/10 pb-8">
              <p className="text-sm font-medium text-[#d5b889]">
                Our approach
              </p>

              <p className="mt-3 text-2xl font-medium leading-9 text-white">
                Thoughtful planning. Honest communication. Work built to last.
              </p>
            </div>

            <div className="mt-8 space-y-6">
              <div className="flex gap-4">
                <CheckCircle2
                  className="mt-1 shrink-0 text-[#d5b889]"
                  size={21}
                />

                <div>
                  <h3 className="font-semibold">Clear from the beginning</h3>
                  <p className="mt-2 leading-7 text-white/55">
                    Straightforward estimates, realistic expectations, and
                    communication throughout the project.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <CheckCircle2
                  className="mt-1 shrink-0 text-[#d5b889]"
                  size={21}
                />

                <div>
                  <h3 className="font-semibold">Designed for your property</h3>
                  <p className="mt-2 leading-7 text-white/55">
                    Every recommendation considers the home, surroundings,
                    maintenance needs, and how the space will actually be used.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <CheckCircle2
                  className="mt-1 shrink-0 text-[#d5b889]"
                  size={21}
                />

                <div>
                  <h3 className="font-semibold">Details that hold up</h3>
                  <p className="mt-2 leading-7 text-white/55">
                    Quality materials and careful execution because a beautiful
                    landscape should still look good years from now.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-10 grid grid-cols-3 gap-3">
              <div className="rounded-2xl bg-white/[0.06] p-5">
                <p className="text-2xl font-semibold text-[#d5b889]">12+</p>
                <p className="mt-1 text-xs leading-5 text-white/45">
                  Years serving homeowners
                </p>
              </div>

              <div className="rounded-2xl bg-white/[0.06] p-5">
                <p className="text-2xl font-semibold text-[#d5b889]">350+</p>
                <p className="mt-1 text-xs leading-5 text-white/45">
                  Completed projects
                </p>
              </div>

              <div className="rounded-2xl bg-white/[0.06] p-5">
                <p className="text-2xl font-semibold text-[#d5b889]">94%</p>
                <p className="mt-1 text-xs leading-5 text-white/45">
                  Referral-based work
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
            {/* TESTIMONIALS */}
      <section className="bg-[#f6f3ec] px-6 py-24 lg:px-8 lg:py-32">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
            <div>
              <p className="mb-5 text-xs font-bold uppercase tracking-[0.24em] text-[#6f7e70]">
                What homeowners say
              </p>

              <h2 className="text-4xl font-semibold leading-tight tracking-[-0.035em] text-[#173126] sm:text-5xl">
                Work people feel
                <span className="block text-[#71846f]">
                  good recommending.
                </span>
              </h2>
            </div>

            <p className="max-w-2xl text-lg leading-8 text-[#657068]">
              Great landscapes matter. So does the experience of getting them
              built. Northline is designed around both.
            </p>
          </div>

          <div className="mt-16 grid gap-5 lg:grid-cols-3">
            <article className="rounded-[30px] border border-[#dedbd2] bg-white p-8 shadow-[0_18px_50px_rgba(24,50,37,0.045)]">
              <Quote className="text-[#b29568]" size={28} />

              <p className="mt-7 text-lg leading-8 text-[#49564d]">
                “Northline took a backyard we barely used and turned it into
                our favorite part of the house. Every detail felt considered.”
              </p>

              <div className="mt-8 border-t border-[#ebe7df] pt-6">
                <p className="font-semibold text-[#173126]">Emily R.</p>
                <p className="mt-1 text-sm text-[#89928b]">
                  Cedar House Project
                </p>
              </div>
            </article>

            <article className="rounded-[30px] bg-[#173d2b] p-8 text-white">
              <Quote className="text-[#d5b889]" size={28} />

              <p className="mt-7 text-lg leading-8 text-white/75">
                “Communication was excellent from the estimate through the
                final walkthrough. The property looks better than we imagined.”
              </p>

              <div className="mt-8 border-t border-white/10 pt-6">
                <p className="font-semibold">Michael T.</p>
                <p className="mt-1 text-sm text-white/45">
                  Full Landscape Renovation
                </p>
              </div>
            </article>

            <article className="rounded-[30px] border border-[#dedbd2] bg-white p-8 shadow-[0_18px_50px_rgba(24,50,37,0.045)]">
              <Quote className="text-[#b29568]" size={28} />

              <p className="mt-7 text-lg leading-8 text-[#49564d]">
                “They didn't just make everything look nicer. They made the
                yard easier to maintain and much more useful for our family.”
              </p>

              <div className="mt-8 border-t border-[#ebe7df] pt-6">
                <p className="font-semibold text-[#173126]">Sarah & Daniel K.</p>
                <p className="mt-1 text-sm text-[#89928b]">
                  Meadow Walk Project
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>
            {/* CONTACT */}
      <section
        id="contact"
        className="bg-[#ebe8df] px-6 py-24 lg:px-8 lg:py-32"
      >
        <div className="mx-auto max-w-7xl">
          <div className="overflow-hidden rounded-[38px] bg-[#173d2b]">
            <div className="grid lg:grid-cols-[0.85fr_1.15fr]">
              {/* CONTACT INFO */}
              <div className="relative overflow-hidden p-8 text-white sm:p-12 lg:p-14">
                <div className="absolute -left-32 bottom-[-150px] h-96 w-96 rounded-full border border-white/10" />
                <div className="absolute -left-10 bottom-[-70px] h-56 w-56 rounded-full border border-white/10" />

                <div className="relative">
                  <p className="mb-5 text-xs font-bold uppercase tracking-[0.24em] text-[#a9b8aa]">
                    Start a project
                  </p>

                  <h2 className="max-w-lg text-4xl font-semibold leading-tight tracking-[-0.035em] sm:text-5xl">
                    Let's make your outdoors
                    <span className="text-[#d5b889]"> feel like home.</span>
                  </h2>

                  <p className="mt-6 max-w-lg text-lg leading-8 text-white/60">
                    Tell us a little about your property and what you'd like to
                    change. We'll help you determine the right next step.
                  </p>

                  <div className="mt-12 space-y-5">
                    <div className="flex items-center gap-4">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/[0.07] text-[#d5b889]">
                        <Phone size={19} />
                      </div>

                      <div>
                        <p className="text-xs uppercase tracking-[0.15em] text-white/35">
                          Call
                        </p>
                        <p className="mt-1 text-sm font-medium">
                          (555) 014-7826
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-4">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/[0.07] text-[#d5b889]">
                        <Mail size={19} />
                      </div>

                      <div>
                        <p className="text-xs uppercase tracking-[0.15em] text-white/35">
                          Email
                        </p>
                        <p className="mt-1 text-sm font-medium">
                          hello@northlineoutdoor.com
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-4">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/[0.07] text-[#d5b889]">
                        <MapPin size={19} />
                      </div>

                      <div>
                        <p className="text-xs uppercase tracking-[0.15em] text-white/35">
                          Service Area
                        </p>
                        <p className="mt-1 text-sm font-medium">
                          Greater Cedar Valley Area
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-4">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/[0.07] text-[#d5b889]">
                        <Clock size={19} />
                      </div>

                      <div>
                        <p className="text-xs uppercase tracking-[0.15em] text-white/35">
                          Hours
                        </p>
                        <p className="mt-1 text-sm font-medium">
                          Mon–Fri · 8:00 AM–5:30 PM
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* ESTIMATE FORM */}
              <div className="bg-[#f7f4ed] p-8 sm:p-12 lg:p-14">
                <div className="mb-9">
                  <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#7a897d]">
                    Free estimate
                  </p>

                  <h3 className="mt-3 text-3xl font-semibold tracking-[-0.025em] text-[#173126]">
                    Tell us about your project.
                  </h3>

                  <p className="mt-3 leading-7 text-[#737d75]">
                    Share a few details and we'll get back to you about the next
                    step.
                  </p>
                </div>

                <form className="space-y-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="name"
                        className="mb-2 block text-sm font-medium text-[#35483c]"
                      >
                        Your name
                      </label>

                      <input
                        id="name"
                        type="text"
                        placeholder="John Smith"
                        className="w-full rounded-2xl border border-[#d9d5ca] bg-white px-4 py-3.5 text-sm text-[#173126] outline-none transition placeholder:text-[#a8afa9] focus:border-[#81947f]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="email"
                        className="mb-2 block text-sm font-medium text-[#35483c]"
                      >
                        Email
                      </label>

                      <input
                        id="email"
                        type="email"
                        placeholder="john@example.com"
                        className="w-full rounded-2xl border border-[#d9d5ca] bg-white px-4 py-3.5 text-sm text-[#173126] outline-none transition placeholder:text-[#a8afa9] focus:border-[#81947f]"
                      />
                    </div>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="phone"
                        className="mb-2 block text-sm font-medium text-[#35483c]"
                      >
                        Phone
                      </label>

                      <input
                        id="phone"
                        type="tel"
                        placeholder="(555) 555-5555"
                        className="w-full rounded-2xl border border-[#d9d5ca] bg-white px-4 py-3.5 text-sm text-[#173126] outline-none transition placeholder:text-[#a8afa9] focus:border-[#81947f]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="service"
                        className="mb-2 block text-sm font-medium text-[#35483c]"
                      >
                        Service
                      </label>

                      <select
                        id="service"
                        defaultValue=""
                        className="w-full rounded-2xl border border-[#d9d5ca] bg-white px-4 py-3.5 text-sm text-[#657068] outline-none transition focus:border-[#81947f]"
                      >
                        <option value="" disabled>
                          Select a service
                        </option>
                        <option>Landscape Design</option>
                        <option>Property Care</option>
                        <option>Hardscaping</option>
                        <option>Planting & Mulching</option>
                        <option>Seasonal Cleanup</option>
                        <option>Custom Project</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="details"
                      className="mb-2 block text-sm font-medium text-[#35483c]"
                    >
                      Project details
                    </label>

                    <textarea
                      id="details"
                      rows={5}
                      placeholder="Tell us what you'd like to improve..."
                      className="w-full resize-none rounded-2xl border border-[#d9d5ca] bg-white px-4 py-3.5 text-sm text-[#173126] outline-none transition placeholder:text-[#a8afa9] focus:border-[#81947f]"
                    />
                  </div>

                  <button
                    type="button"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#173d2b] px-6 py-4 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-[#214d38]"
                  >
                    Request My Free Estimate
                    <Send size={16} />
                  </button>

                  <p className="text-center text-xs leading-5 text-[#949c96]">
                    Demo form — submissions are disabled for this portfolio
                    concept.
                  </p>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
     <SiteFooter />
    </main>
  );
}