import React from "react";
import Link from "next/link";

interface StepItem {
  number: string;
  title: string;
  description: string;
  badgeBg: string;
}

const STEPS: StepItem[] = [
  {
    number: "1",
    title: "Report",
    description: "Pick a category, drop a pin, add a photo. Get a reference no.",
    badgeBg: "bg-[#C4522E]",
  },
  {
    number: "2",
    title: "Review & assign",
    description: "Municipal staff triage, assign a department and keep you informed.",
    badgeBg: "bg-[#156786]",
  },
  {
    number: "3",
    title: "Resolve & track",
    description: "Closure needs a resolution note. Follow progress, give feedback.",
    badgeBg: "bg-[#144A33]",
  },
];

export default function HowItWorks() {
  return (
    <section aria-labelledby="how-baladi-works" className="pt-10 pb-8">
      <h2
        id="how-baladi-works"
        className="font-display text-2xl font-bold tracking-tight text-[#182620] sm:text-[26px]"
      >
        How Baladi works
      </h2>
      <p className="mt-1.5 text-sm text-[#5C6862]">
        One shared record for every report — from the first photo to verified closure.
      </p>

      <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
        {STEPS.map((step) => (
          <div
            key={step.number}
            className="flex items-start gap-4 rounded-2xl border border-[#EAE1CE] bg-[#FCF9F3] p-6 shadow-[0_4px_18px_-8px_rgba(24,38,32,0.05)]"
          >
            <span
              className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full font-display text-base font-bold text-white ${step.badgeBg}`}
            >
              {step.number}
            </span>
            <div>
              <h3 className="text-base font-bold text-[#182620]">{step.title}</h3>
              <p className="mt-1 text-xs leading-relaxed text-[#5C6862] sm:text-[13px]">
                {step.description}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Subtle Footer Line */}
      <footer className="mt-14 pt-4 text-center text-[11px] text-[#7A847E]">
        <div className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1">
          <Link href="/" className="hover:text-[#144A33]">
            Baladi
          </Link>
          <span>·</span>
          <Link href="/privacy" className="hover:text-[#144A33]">
            Privacy
          </Link>
          <span>·</span>
          <Link href="/accessibility" className="hover:text-[#144A33]">
            Accessibility
          </Link>
          <span>·</span>
          <Link href="/contact" className="hover:text-[#144A33]">
            Contact
          </Link>
          <span>—</span>
          <span>Concept design, sample content</span>
        </div>
      </footer>
    </section>
  );
}