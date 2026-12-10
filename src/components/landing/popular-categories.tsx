"use client";

import Link from "next/link";
import { useState } from "react";
import { POPULAR } from "@/lib/constants";

const TABS = [
  { key: "all", label: "Barcha toifalar" },
  { key: "foto-video", label: "Foto va video" },
] as const;

type TabKey = (typeof TABS)[number]["key"];

export function PopularCategories() {
  const [tab, setTab] = useState<TabKey>("all");

  return (
    <div>
      <h2 className="text-[28px] font-bold leading-tight">
        Yoki eng ommabop toifalarni ko‘ring…
      </h2>

      <div
        role="tablist"
        className="mx-auto mt-7 flex w-fit rounded-full bg-card p-1.5"
      >
        {TABS.map((t) => (
          <button
            key={t.key}
            type="button"
            role="tab"
            aria-selected={tab === t.key}
            onClick={() => setTab(t.key)}
            className={`cursor-pointer rounded-full px-6 py-3 text-[17px] ${
              tab === t.key ? "bg-brand text-white" : "text-muted hover:text-white"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      <ul className="mt-6 flex flex-wrap gap-x-3.5 gap-y-4">
        {POPULAR[tab].map((name) => (
          <li key={name}>
            <Link
              href={`/search?q=${encodeURIComponent(name)}`}
              className="block rounded-full border border-line bg-[#1f1f1f] px-5 py-2 text-[17px] hover:border-white"
            >
              {name}
            </Link>
          </li>
        ))}
      </ul>

      <Link
        href="/search"
        className="mt-8 inline-block rounded-xl border border-line px-8 py-4 text-[17px] font-bold hover:border-white"
      >
        Toifalar ro‘yxatiga o‘tish
      </Link>
    </div>
  );
}
