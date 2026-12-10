import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { RequestForm } from "@/components/forms";
import { SiteHeader } from "@/components/site-header";
import { getCurrentUser } from "@/lib/auth";
import { CATEGORIES } from "@/lib/constants";
import { formatDate, todayInTashkent } from "@/lib/dates";
import { readDb } from "@/lib/db";
import { formatPrice } from "@/lib/format";
import { searchUrl } from "@/lib/search";

export async function generateMetadata({
  params,
}: PageProps<"/listings/[id]">): Promise<Metadata> {
  const { id } = await params;
  const { items } = await readDb();
  return { title: items.find((item) => item.id === id)?.title ?? "E’lon topilmadi" };
}

export default async function ListingPage({ params }: PageProps<"/listings/[id]">) {
  const { id } = await params;
  const db = await readDb();
  const item = db.items.find((candidate) => candidate.id === id);
  if (!item) notFound();

  const owner = db.users.find((user) => user.id === item.ownerId);
  const user = await getCurrentUser();
  const category = CATEGORIES.find((c) => c.slug === item.category);
  const today = todayInTashkent();
  const images = item.images.length > 0 ? item.images : ["/items/placeholder.svg"];
  const busy = db.requests
    .filter((r) => r.itemId === id && r.status === "accepted" && r.endDate >= today)
    .sort((a, b) => a.startDate.localeCompare(b.startDate));

  return (
    <>
      <SiteHeader />
      <main className="mx-auto w-full max-w-[1300px] px-5 pb-20 pt-8">
        <div className="grid gap-10 lg:grid-cols-[1.3fr_1fr]">
          <div>
            <div className="relative aspect-[4/3] overflow-hidden rounded-[18px] bg-white">
              <Image
                src={images[0]}
                alt={item.title}
                fill
                preload
                sizes="(min-width: 1024px) 55vw, 100vw"
                className="object-cover"
              />
            </div>
            {images.length > 1 && (
              <div className="mt-3 grid grid-cols-3 gap-3">
                {images.slice(1).map((src) => (
                  <div
                    key={src}
                    className="relative aspect-[4/3] overflow-hidden rounded-xl bg-white"
                  >
                    <Image src={src} alt="" fill sizes="20vw" className="object-cover" />
                  </div>
                ))}
              </div>
            )}

            <h2 className="mt-10 text-[28px] font-bold">Tavsif</h2>
            <p className="mt-3 whitespace-pre-line text-[19px] leading-relaxed text-muted">
              {item.description}
            </p>
          </div>

          <div>
            {category && (
              <Link
                href={searchUrl({ category: category.slug })}
                className="inline-block rounded-full border border-line bg-[#1f1f1f] px-4 py-1.5 text-[15px] hover:border-white"
              >
                {category.name}
              </Link>
            )}
            <h1 className="mt-4 text-[34px] font-bold leading-tight">{item.title}</h1>
            <p className="mt-2 text-[28px] font-bold text-brand-soft">
              {formatPrice(item.pricePerDay)}
              <span className="text-xl font-normal">/kun</span>
            </p>

            <dl className="mt-6 space-y-3 text-[17px]">
              <div className="flex justify-between gap-4 border-b border-line pb-3">
                <dt className="text-muted">Depozit</dt>
                <dd>{item.deposit > 0 ? formatPrice(item.deposit) : "Yo‘q"}</dd>
              </div>
              <div className="flex justify-between gap-4 border-b border-line pb-3">
                <dt className="text-muted">Tuman</dt>
                <dd>{item.district}</dd>
              </div>
              <div className="flex justify-between gap-4 border-b border-line pb-3">
                <dt className="text-muted">Egasi</dt>
                <dd>{owner ? owner.name : "Namuna e’lon"}</dd>
              </div>
            </dl>

            <section className="mt-8 rounded-[24px] border border-line bg-card p-6">
              <h2 className="text-xl font-bold">Ijaraga olish</h2>

              {busy.length > 0 && (
                <p className="mt-2 text-[15px] text-muted">
                  Band kunlar:{" "}
                  {busy
                    .map((r) => `${formatDate(r.startDate)} – ${formatDate(r.endDate)}`)
                    .join(", ")}
                </p>
              )}

              <div className="mt-4">
                {!owner ? (
                  <p className="text-[17px] text-muted">
                    Bu namuna e’lon, unga so‘rov yuborib bo‘lmaydi.
                  </p>
                ) : !user ? (
                  <Link
                    href={`/login?next=${encodeURIComponent(`/listings/${item.id}`)}`}
                    className="block rounded-full bg-action px-7 py-3.5 text-center text-[17px] font-bold text-page hover:brightness-95"
                  >
                    So‘rov yuborish uchun kiring
                  </Link>
                ) : user.id === owner.id ? (
                  <p className="text-[17px] text-muted">
                    Bu sizning e’loningiz. So‘rovlarni{" "}
                    <Link href="/my" className="text-action hover:underline">
                      “Mening sahifam”
                    </Link>{" "}
                    bo‘limida ko‘rasiz.
                  </p>
                ) : (
                  <RequestForm
                    itemId={item.id}
                    pricePerDay={item.pricePerDay}
                    today={today}
                  />
                )}
              </div>
            </section>
          </div>
        </div>
      </main>
    </>
  );
}
