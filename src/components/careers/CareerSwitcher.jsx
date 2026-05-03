"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const tabs = [
  { label: "Medical", slug: "mbbs", icon: "health_and_safety" },
  { label: "Engineering", slug: "engineering", icon: "engineering" },
  { label: "Abroad", slug: "abroad", icon: "flight_takeoff" },
  { label: "Other", slug: "other", icon: "palette" },
];

export default function CareerSwitcher() {
  const pathname = usePathname();
  const currentSlug = pathname.split("/").pop();

  return (
    <div className="px-6 md:px-8 max-w-[1280px] mx-auto mb-16">
      <div className="glass-card rounded-2xl p-1.5 inline-flex w-full md:w-auto gap-1 overflow-x-auto">
        {tabs.map((tab) => {
          const isActive = currentSlug === tab.slug;
          return (
            <Link
              key={tab.slug}
              href={`/careers/${tab.slug}`}
              className={`relative flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-bold whitespace-nowrap transition-all duration-300 ${
                isActive
                  ? "bg-secondary text-white shadow-lg shadow-secondary/25"
                  : "text-on-surface-variant hover:text-secondary hover:bg-secondary/5"
              }`}
            >
              <span
                className={`material-symbols-outlined text-lg ${
                  isActive ? "text-white" : ""
                }`}
                style={{
                  fontVariationSettings: isActive
                    ? "'FILL' 1"
                    : "'FILL' 0",
                }}
              >
                {tab.icon}
              </span>
              {tab.label}
            </Link>
          );
        })}
      </div>
    </div>
  );
}
