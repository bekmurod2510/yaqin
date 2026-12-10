import type { Metadata } from "next";
import Link from "next/link";
import { PinIcon } from "@/components/icons";
import { ItemCard } from "@/components/item-card";
import { SiteHeader } from "@/components/site-header";
import { CATEGORIES, DISTRICTS } from "@/lib/constants";
import { searchItems, searchUrl } from "@/lib/search";

export const metadata: Metadata = { title: "Qidiruv" };

function first(value: string | string[] | undefined): string {
  return (Array.isArray(value) ? value[0] : value) ?? "";
}

function Chip({
  href,
  active,
  children,
}: {
  href: string;
  active: boolean;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      className={`rounded-full border px-5 py-2 text-[17px] ${
        active
          ? "border-brand bg-brand text-white"
          : "border-line bg-[#1f1f1f] hover:border-white"
      }`}
    >
      {children}
    </Link>
  );
}

export default async function SearchPage({ searchParams }: PageProps<"/search">) {
  const params = await searchParams;
  const q = first(params.q).trim();
  const category = CATEGORIES.find((c) => c.slug === first(params.category));
  const district = DISTRICTS.find((d) => d === first(params.district)) ?? "";

  const items = await searchItems({ q, category: category?.slug, district });
  const title = q
    ? `“${q}” bo‘yicha natijalar`
    : (category?.name ?? "Barcha e’lonlar");

  return (
    <>
      <SiteHeader q={q} district={district} />

      <main className="mx-auto w-full max-w-[1500px] px-5 pb-20 pt-8">
        <h1 className="text-[40px] font-bold leading-tight">{title}</h1>

        <p className="mt-6 text-[19px] italic text-muted">Toifa bo‘yicha saralash</p>
        <div className="mt-3 flex flex-wrap gap-2.5">
          <Chip href={searchUrl({ q, district })} active={!category}>
            Barchasi
          </Chip>
          {CATEGORIES.map((c) => (
            <Chip
              key={c.slug}
              href={searchUrl({ q, category: c.slug, district })}
              active={c.slug === category?.slug}
            >
              {c.name}
            </Chip>
          ))}
        </div>

        <details className="mt-6">
          <summary className="flex w-fit cursor-pointer list-none items-center gap-2 text-[19px]">
            <PinIcon className="size-5" />
            <span>
              Hudud: <b>{district || "Toshkent"}</b>
            </span>
            <span className="text-action">(o‘zgartirish)</span>
          </summary>
          <div className="mt-3 flex flex-wrap gap-2.5">
            <Chip href={searchUrl({ q, category: category?.slug })} active={!district}>
              Butun Toshkent
            </Chip>
            {DISTRICTS.map((d) => (
              <Chip
                key={d}
                href={searchUrl({ q, category: category?.slug, district: d })}
                active={d === district}
              >
                {d}
              </Chip>
            ))}
          </div>
        </details>

        {items.length > 0 ? (
          <div className="mt-8 grid grid-cols-2 gap-x-5 gap-y-8 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
            {items.map((item) => (
              <ItemCard key={item.id} item={item} showDistrict />
            ))}
          </div>
        ) : (
          <div className="mt-10 rounded-2xl border border-line bg-card p-10 text-center">
            <p className="text-xl font-bold">Hech narsa topilmadi</p>
            <p className="mt-2 text-[17px] text-muted">
              Boshqa so‘z bilan qidirib ko‘ring yoki saralashni olib tashlang.
            </p>
            <Link
              href="/search"
              className="mt-6 inline-block rounded-full bg-brand px-7 py-3 font-bold hover:brightness-110"
            >
              Barcha e’lonlarni ko‘rish
            </Link>
          </div>
        )}
      </main>
    </>
  );
}
