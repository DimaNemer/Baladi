import React from "react";

interface StatItem {
  value: string;
  label: string;
  accentColor: string;
}

const STATS: StatItem[] = [
  {
    value: "1,284",
    label: "issues resolved (sample data)",
    accentColor: "text-[#C4522E]",
  },
  {
    value: "2.4 days",
    label: "median first response",
    accentColor: "text-[#144A33]",
  },
  {
    value: "86",
    label: "verified organisations",
    accentColor: "text-[#C4522E]",
  },
  {
    value: "12",
    label: "municipalities onboarded",
    accentColor: "text-[#144A33]",
  },
];

export default function StatsStrip() {
  return (
    <section
      aria-label="Platform statistics"
      className="rounded-2xl border border-[#EAE1CE] bg-[#FCF9F3] px-6 py-6 shadow-[0_4px_20px_-6px_rgba(24,38,32,0.05)] sm:px-8"
    >
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-[#E8DEC8]">
        {STATS.map((stat, idx) => (
          <div
            key={stat.label}
            className={`flex flex-col justify-center ${
              idx === 0 ? "lg:pr-8" : idx === STATS.length - 1 ? "lg:pl-8" : "lg:px-8"
            }`}
          >
            <span
              className={`font-display text-3xl font-extrabold tracking-tight sm:text-[34px] ${stat.accentColor}`}
            >
              {stat.value}
            </span>
            <span className="mt-1 text-xs font-normal text-[#5C6862]">
              {stat.label}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}