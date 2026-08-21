import type { Metadata } from "next";
import {
  Clock,
  Mail,
  MapPin,
  Phone,
  Send,
  ShieldCheck,
} from "lucide-react";

import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";

export const metadata: Metadata = {
  title: "Contact | Northline Outdoor Co.",
  description:
    "Contact Northline Outdoor Co. to request a landscaping or outdoor property estimate.",
};

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-[#f6f3ec] text-[#1c241f]">
      <SiteHeader />

      {/* HERO */}
      <section className="relative overflow-hidden bg-[#173d2b] px-6 pb-24 pt-40 text-white lg:px-8 lg:pb-32 lg:pt-48">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(213,184,137,0.17),transparent_30%),radial-gradient(circle_at_10%_90%,rgba(154,184,145,0.16),transparent_35%)]" />

        <div className="absolute -right-28 top-20 h-[420px] w-[420px] rounded-full border border-white/10" />
        <div className="absolute right-20 top-48 h-52 w-52 rounded-full border border-white/10" />

        <div className="relative mx-auto max-w-7xl">
          <p className="mb-6 text-xs font-bold uppercase tracking-[0.24em] text-[#b6c5b7]">
            Start a project
          </p>

          <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-end">
            <h1 className="max-w-4xl text-5xl font-semibold leading-[0.98] tracking-[-0.045em] sm:text-6xl lg:text-7xl">
              Let's talk about
              <span className="block text-[#d5b889]">your outdoors.</span>
            </h1>

            <p className="max-w-xl text-lg leading-8 text-white/60">
              Tell us what's working, what isn't, and what you'd like your
              property to become.
            </p>
          </div>
        </div>
      </section>

      {/* CONTACT + FORM */}
      <section className="px-6 py-24 lg:px-8 lg:py-32">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.78fr_1.22fr]">
          {/* INFO */}
          <div>
            <p className="mb-5 text-xs font-bold uppercase tracking-[0.24em] text-[#6f7e70]">
              Get in touch
            </p>

            <h2 className="text-4xl font-semibold leading-tight tracking-[-0.035em] text-[#173126] sm:text-5xl">
              Start with a
              <span className="block text-[#71846f]">simple conversation.</span>
            </h2>

            <p className="mt-6 max-w-lg text-lg leading-8 text-[#68736b]">
              You don't need to know exactly which service you need. Tell us
              about the property and we'll help determine the best next step.
            </p>

            <div className="mt-10 space-y-4">
              <div className="flex items-center gap-4 rounded-[22px] border border-[#ddd9cf] bg-white p-5">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#e6eee4] text-[#234d37]">
                  <Phone size={20} />
                </div>

                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#8c968e]">
                    Phone
                  </p>
                  <p className="mt-1 font-semibold text-[#173126]">
                    (555) 014-7826
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4 rounded-[22px] border border-[#ddd9cf] bg-white p-5">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#e6eee4] text-[#234d37]">
                  <Mail size={20} />
                </div>

                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#8c968e]">
                    Email
                  </p>
                  <p className="mt-1 font-semibold text-[#173126]">
                    hello@northlineoutdoor.com
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4 rounded-[22px] border border-[#ddd9cf] bg-white p-5">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#e6eee4] text-[#234d37]">
                  <MapPin size={20} />
                </div>

                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#8c968e]">
                    Service Area
                  </p>
                  <p className="mt-1 font-semibold text-[#173126]">
                    Greater Cedar Valley Area
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4 rounded-[22px] border border-[#ddd9cf] bg-white p-5">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#e6eee4] text-[#234d37]">
                  <Clock size={20} />
                </div>

                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#8c968e]">
                    Business Hours
                  </p>
                  <p className="mt-1 font-semibold text-[#173126]">
                    Mon–Fri · 8:00 AM–5:30 PM
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* FORM */}
          <div className="rounded-[34px] bg-[#ebe8df] p-7 sm:p-10 lg:p-12">
            <div className="mb-9">
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#758276]">
                Free estimate
              </p>

              <h2 className="mt-3 text-3xl font-semibold tracking-[-0.025em] text-[#173126] sm:text-4xl">
                Tell us about your project.
              </h2>

              <p className="mt-4 max-w-xl leading-7 text-[#737d75]">
                Share as much or as little as you know. We'll help with the rest.
              </p>
            </div>

            <form className="space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-2 block text-sm font-medium text-[#35483c]"
                  >
                    Your name
                  </label>

                  <input
                    id="contact-name"
                    type="text"
                    placeholder="John Smith"
                    className="w-full rounded-2xl border border-[#d6d2c7] bg-white px-4 py-3.5 text-sm text-[#173126] outline-none transition placeholder:text-[#a8afa9] focus:border-[#81947f]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-2 block text-sm font-medium text-[#35483c]"
                  >
                    Email
                  </label>

                  <input
                    id="contact-email"
                    type="email"
                    placeholder="john@example.com"
                    className="w-full rounded-2xl border border-[#d6d2c7] bg-white px-4 py-3.5 text-sm text-[#173126] outline-none transition placeholder:text-[#a8afa9] focus:border-[#81947f]"
                  />
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-phone"
                    className="mb-2 block text-sm font-medium text-[#35483c]"
                  >
                    Phone
                  </label>

                  <input
                    id="contact-phone"
                    type="tel"
                    placeholder="(555) 555-5555"
                    className="w-full rounded-2xl border border-[#d6d2c7] bg-white px-4 py-3.5 text-sm text-[#173126] outline-none transition placeholder:text-[#a8afa9] focus:border-[#81947f]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-service"
                    className="mb-2 block text-sm font-medium text-[#35483c]"
                  >
                    Service
                  </label>

                  <select
                    id="contact-service"
                    defaultValue=""
                    className="w-full rounded-2xl border border-[#d6d2c7] bg-white px-4 py-3.5 text-sm text-[#657068] outline-none transition focus:border-[#81947f]"
                  >
                    <option value="" disabled>
                      Select a service
                    </option>
                    <option>Landscape Design</option>
                    <option>Property Care</option>
                    <option>Hardscaping</option>
                    <option>Planting & Mulching</option>
                    <option>Seasonal Cleanup</option>
                    <option>Custom Outdoor Project</option>
                    <option>Not Sure Yet</option>
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-address"
                  className="mb-2 block text-sm font-medium text-[#35483c]"
                >
                  Property location
                </label>

                <input
                  id="contact-address"
                  type="text"
                  placeholder="City or neighborhood"
                  className="w-full rounded-2xl border border-[#d6d2c7] bg-white px-4 py-3.5 text-sm text-[#173126] outline-none transition placeholder:text-[#a8afa9] focus:border-[#81947f]"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-details"
                  className="mb-2 block text-sm font-medium text-[#35483c]"
                >
                  Project details
                </label>

                <textarea
                  id="contact-details"
                  rows={6}
                  placeholder="What would you like to change about your outdoor space?"
                  className="w-full resize-none rounded-2xl border border-[#d6d2c7] bg-white px-4 py-3.5 text-sm text-[#173126] outline-none transition placeholder:text-[#a8afa9] focus:border-[#81947f]"
                />
              </div>

              <button
                type="button"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#173d2b] px-6 py-4 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-[#214d38]"
              >
                Request My Free Estimate
                <Send size={16} />
              </button>

              <p className="text-center text-xs leading-5 text-[#8f9891]">
                Demo form — submissions are disabled for this portfolio
                concept.
              </p>
            </form>
          </div>
        </div>
      </section>

      {/* WHAT HAPPENS NEXT */}
      <section className="bg-[#173d2b] px-6 py-24 text-white lg:px-8 lg:py-32">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
            <div>
              <p className="mb-5 text-xs font-bold uppercase tracking-[0.24em] text-[#a9b8aa]">
                What happens next
              </p>

              <h2 className="max-w-xl text-4xl font-semibold leading-tight tracking-[-0.035em] sm:text-5xl">
                Clear steps from
                <span className="text-[#d5b889]"> inquiry to project.</span>
              </h2>
            </div>

            <div className="space-y-4">
              <div className="flex gap-5 rounded-[28px] border border-white/10 bg-white/[0.05] p-7">
                <p className="text-sm font-semibold text-[#d5b889]">01</p>

                <div>
                  <h3 className="text-xl font-semibold">
                    We review your project
                  </h3>

                  <p className="mt-3 leading-7 text-white/55">
                    We look over the property details, service needs, and your
                    priorities.
                  </p>
                </div>
              </div>

              <div className="flex gap-5 rounded-[28px] border border-white/10 bg-white/[0.05] p-7">
                <p className="text-sm font-semibold text-[#d5b889]">02</p>

                <div>
                  <h3 className="text-xl font-semibold">
                    We schedule a conversation
                  </h3>

                  <p className="mt-3 leading-7 text-white/55">
                    We'll clarify the project and determine whether an on-site
                    visit is needed.
                  </p>
                </div>
              </div>

              <div className="flex gap-5 rounded-[28px] border border-white/10 bg-white/[0.05] p-7">
                <p className="text-sm font-semibold text-[#d5b889]">03</p>

                <div>
                  <h3 className="text-xl font-semibold">
                    You receive a clear plan
                  </h3>

                  <p className="mt-3 leading-7 text-white/55">
                    Northline outlines the recommended approach, scope, and next
                    steps before work begins.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* REASSURANCE */}
      <section className="px-6 py-24 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col gap-6 rounded-[30px] border border-[#ddd9cf] bg-white p-8 md:flex-row md:items-center md:justify-between sm:p-10">
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#e6eee4] text-[#234d37]">
                <ShieldCheck size={21} />
              </div>

              <div>
                <h3 className="text-xl font-semibold text-[#173126]">
                  No-pressure estimates.
                </h3>

                <p className="mt-2 max-w-2xl leading-7 text-[#6d776f]">
                  The first conversation is simply about understanding the
                  property and whether Northline is the right fit.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}