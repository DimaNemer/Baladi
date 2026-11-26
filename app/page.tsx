import Link from "next/link";
import Navbar from "@/components/Navbar";
import HeroIllustration from "@/components/HeroIllustration";
import StatsStrip from "@/components/StatsStrip";
import HowItWorks from "@/components/HowItWorks";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#FAF6EE] text-[#182620]">
      <Navbar />

      <main className="mx-auto max-w-7xl px-4 pt-4 pb-10 sm:px-6 lg:px-8">
        {/* Hero Section */}
        <section className="grid grid-cols-1 items-center gap-10 pt-2 pb-10 lg:grid-cols-12 lg:gap-8">
          {/* Left Copy Column */}
          <div className="lg:col-span-6">
            {/* Pill Tag */}
            <div className="inline-flex items-center rounded-full border border-[#E5DCC8] bg-[#F2E9D7] px-3.5 py-1.5 text-xs font-semibold text-[#144A33]">
              Smart Community Operations Platform
            </div>

            {/* Main Headline */}
            <h1 className="font-display mt-5 text-5xl font-extrabold leading-[1.04] tracking-tight text-[#144A33] sm:text-6xl lg:text-[64px]">
              Your town.
              <span className="block text-[#C4522E]">Your voice.</span>
            </h1>

            {/* Arabic Tagline */}
            <p
              dir="rtl"
              className="font-arabic mt-3 text-3xl font-bold leading-snug text-[#144A33] sm:text-4xl"
            >
              بلدك. صوتك. بلدي.
            </p>

            {/* Supporting Copy */}
            <p className="mt-4 max-w-xl text-base leading-relaxed text-[#4C5852] sm:text-[17px]">
              Report local issues, follow every update and see how your
              municipality, NGOs and neighbours respond together, in Arabic or
              English, even on a weak connection.
            </p>

            {/* CTA Buttons */}
            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <Link
                href="/report"
                className="inline-flex items-center justify-center rounded-xl bg-[#C4522E] px-6 py-3.5 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-[#AD4423]"
              >
                Report an issue
              </Link>
              <Link
                href="/map"
                className="inline-flex items-center justify-center rounded-xl border border-[#144A33]/30 bg-white/70 px-6 py-3.5 text-sm font-semibold text-[#144A33] transition-colors hover:border-[#144A33] hover:bg-white"
              >
                Explore the live map
              </Link>
            </div>

            {/* Trust Checkmarks */}
            <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-[#606C66]">
              <span className="inline-flex items-center gap-1">
                <span className="text-[#144A33]">✓</span> No account needed to browse
              </span>
              <span className="inline-flex items-center gap-1">
                <span className="text-[#144A33]">✓</span> Works on slow networks
              </span>
              <span className="inline-flex items-center gap-1">
                <span className="text-[#144A33]">✓</span> Saves drafts offline
              </span>
            </div>
          </div>

          {/* Right Illustration Column */}
          <div className="lg:col-span-6">
            <HeroIllustration />
          </div>
        </section>

        {/* Metrics Strip */}
        <StatsStrip />

        {/* How It Works & Footer */}
        <HowItWorks />
      </main>
    </div>
  );
}
