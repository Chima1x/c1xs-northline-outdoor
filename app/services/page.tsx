import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Leaf,
  Shovel,
  Sparkles,
  Sprout,
  TreePine,
} from "lucide-react";

import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";

export const metadata: Metadata = {
  title: "Landscaping Services | Northline Outdoor Co.",
  description:
    "Explore Northline Outdoor Co. landscaping, property care, planting, hardscaping, seasonal cleanup, and custom outdoor services.",
};

const services = [
  {
    number: "01",
    title: "Landscape Design",
    icon: TreePine,
    description:
      "A thoughtful plan for how your property should look, function, grow, and feel over time.",
    features: [
      "Property layout planning",
      "Plant and material recommendations",
      "Bed and garden design",
      "Long-term maintenance considerations",
    ],
  },
  {
    number: "02",
    title: "Property Care",
    icon: Leaf,
    description:
      "Reliable recurring care that keeps established landscapes healthy, intentional, and consistently well presented.",
    features: [
      "Routine property maintenance",
      "Bed and border care",
      "Pruning and landscape cleanup",
      "Seasonal property preparation",
    ],
  },
  {
    number: "03",
    title: "Hardscaping",
    icon: Shovel,
    description:
      "Structural outdoor elements designed to add function while feeling connected to the surrounding landscape.",
    features: [
      "Patios and outdoor gathering areas",
      "Walkways and stepping paths",
      "Landscape borders",
      "Stone and structural accents",
    ],
  },
  {
    number: "04",
    title: "Planting & Mulching",
    icon: Sprout,
    description:
      "Planting plans and finishing details chosen for healthier beds, stronger texture, and year-round visual interest.",
    features: [
      "Shrubs and ornamental planting",
      "Perennial garden installation",
      "Mulch and bed finishing",
      "Plant replacement and refreshes",
    ],
  },
  {
    number: "05",
    title: "Seasonal Cleanup",
    icon: Sparkles,
    description:
      "A complete seasonal reset that gets the landscape ready for the months ahead.",
    features: [
      "Spring property cleanup",
      "Fall leaf and debris removal",
      "Bed preparation",
      "Seasonal trimming and finishing",
    ],
  },
  {
    number: "06",
    title: "Custom Outdoor Projects",
    icon: TreePine,
    description:
      "For properties that don't fit neatly into one category, we build a plan around the goal instead of forcing a template.",
    features: [
      "Outdoor living improvements",
      "Landscape refresh projects",
      "Multi-service property transformations",
      "Custom project planning",
    ],
  },
];

export default function ServicesPage() {
  return (
    <main className="min-h-screen bg-[#f6f3ec] text-[#1c241f]">
      <SiteHeader />

      {/* HERO */}
      <section className="relative overflow-hidden bg-[#173d2b] px-6 pb-24 pt-40 text-white lg:px-8 lg:pb-32 lg:pt-48">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(213,184,137,0.16),transparent_30%),radial-gradient(circle_at_10%_90%,rgba(154,184,145,0.15),transparent_35%)]" />

        <div className="absolute -right-28 top-24 h-96 w-96 rounded-full border border-white/10" />
        <div className="absolute right-20 top-48 h-48 w-48 rounded-full border border-white/10" />

        <div className="relative mx-auto max-w-7xl">
          <p className="mb-6 text-xs font-bold uppercase tracking-[0.24em] text-[#b6c5b7]">
            Northline services
          </p>

          <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-end">
            <h1 className="max-w-4xl text-5xl font-semibold leading-[0.98] tracking-[-0.045em] sm:text-6xl lg:text-7xl">
              Thoughtful work for
              <span className="block text-[#d5b889]">
                every part of the property.
              </span>
            </h1>

            <p className="max-w-xl text-lg leading-8 text-white/60">
              From the first design idea to ongoing property care, Northline
              brings a consistent approach to creating outdoor spaces that feel
              considered, natural, and built to last.
            </p>
          </div>
        </div>
      </section>

      {/* SERVICE LIST */}
      <section className="px-6 py-24 lg:px-8 lg:py-32">
        <div className="mx-auto max-w-7xl">
          <div className="mb-16 max-w-2xl">
            <p className="mb-5 text-xs font-bold uppercase tracking-[0.24em] text-[#6f7e70]">
              What we offer
            </p>

            <h2 className="text-4xl font-semibold tracking-[-0.035em] text-[#173126] sm:text-5xl">
              Services shaped around
              <span className="block text-[#71846f]">the property itself.</span>
            </h2>
          </div>

          <div className="space-y-5">
            {services.map((service) => {
              const Icon = service.icon;

              return (
                <article
                  key={service.number}
                  className="group grid gap-8 rounded-[32px] border border-[#ddd9cf] bg-white p-7 transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_20px_60px_rgba(24,50,37,0.06)] md:p-9 lg:grid-cols-[0.18fr_0.72fr_1.1fr]"
                >
                  <div className="flex items-start justify-between lg:block">
                    <p className="text-sm font-semibold tracking-[0.16em] text-[#9aa39b]">
                      {service.number}
                    </p>

                    <div className="mt-0 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#e6eee4] text-[#234d37] lg:mt-8">
                      <Icon size={22} />
                    </div>
                  </div>

                  <div>
                    <h3 className="text-2xl font-semibold tracking-[-0.02em] text-[#173126] sm:text-3xl">
                      {service.title}
                    </h3>

                    <p className="mt-4 max-w-xl leading-7 text-[#6c766e]">
                      {service.description}
                    </p>
                  </div>

                  <div className="grid gap-3 sm:grid-cols-2">
                    {service.features.map((feature) => (
                      <div
                        key={feature}
                        className="flex items-start gap-3 rounded-2xl bg-[#f6f3ec] px-4 py-4"
                      >
                        <CheckCircle2
                          size={18}
                          className="mt-0.5 shrink-0 text-[#708672]"
                        />

                        <p className="text-sm leading-6 text-[#58645b]">
                          {feature}
                        </p>
                      </div>
                    ))}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="bg-[#ebe8df] px-6 py-24 lg:px-8 lg:py-32">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
            <div>
              <p className="mb-5 text-xs font-bold uppercase tracking-[0.24em] text-[#6f7e70]">
                How it works
              </p>

              <h2 className="max-w-xl text-4xl font-semibold tracking-[-0.035em] text-[#173126] sm:text-5xl">
                A simple process,
                <span className="block text-[#71846f]">
                  without the guesswork.
                </span>
              </h2>
            </div>

            <div className="grid gap-4">
              <div className="rounded-[28px] bg-[#173d2b] p-7 text-white sm:p-8">
                <div className="flex gap-5">
                  <p className="text-sm font-semibold text-[#d5b889]">01</p>

                  <div>
                    <h3 className="text-xl font-semibold">Tell us what you need</h3>
                    <p className="mt-3 leading-7 text-white/55">
                      We start with the property, your priorities, and the
                      problems you'd like the outdoor space to solve.
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded-[28px] border border-[#d7d3c8] bg-[#f7f4ed] p-7 sm:p-8">
                <div className="flex gap-5">
                  <p className="text-sm font-semibold text-[#71846f]">02</p>

                  <div>
                    <h3 className="text-xl font-semibold text-[#173126]">
                      Build the right plan
                    </h3>

                    <p className="mt-3 leading-7 text-[#69736b]">
                      Northline recommends the services, materials, and project
                      approach that make sense for the property.
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded-[28px] border border-[#d7d3c8] bg-[#f7f4ed] p-7 sm:p-8">
                <div className="flex gap-5">
                  <p className="text-sm font-semibold text-[#71846f]">03</p>

                  <div>
                    <h3 className="text-xl font-semibold text-[#173126]">
                      Bring it to life
                    </h3>

                    <p className="mt-3 leading-7 text-[#69736b]">
                      Once the plan is approved, we handle the work with clear
                      communication from start through final walkthrough.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#f6f3ec] px-6 py-24 lg:px-8 lg:py-32">
        <div className="mx-auto max-w-7xl">
          <div className="relative overflow-hidden rounded-[38px] bg-[#d5b889] p-8 sm:p-12 lg:p-16">
            <div className="absolute -right-20 -top-28 h-80 w-80 rounded-full border border-[#173126]/10" />
            <div className="absolute right-16 top-6 h-44 w-44 rounded-full border border-[#173126]/10" />

            <div className="relative max-w-3xl">
              <p className="mb-5 text-xs font-bold uppercase tracking-[0.22em] text-[#173126]/55">
                Have a project in mind?
              </p>

              <h2 className="text-4xl font-semibold leading-tight tracking-[-0.035em] text-[#173126] sm:text-5xl">
                Let's figure out what your property needs.
              </h2>

              <p className="mt-6 max-w-2xl text-lg leading-8 text-[#173126]/65">
                Tell us what you'd like to change and we'll help determine the
                right service and next step.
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