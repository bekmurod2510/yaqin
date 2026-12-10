import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  cancelRequest,
  deleteListing,
  logOut,
  respondToRequest,
} from "@/app/actions";
import { SiteHeader } from "@/components/site-header";
import { requireUser } from "@/lib/auth";
import { formatDate } from "@/lib/dates";
import { readDb, type RentalRequest, type RequestStatus } from "@/lib/db";
import { formatPrice } from "@/lib/format";

export const metadata: Metadata = { title: "Mening sahifam" };

const STATUS: Record<RequestStatus, { label: string; className: string }> = {
  pending: { label: "Kutilmoqda", className: "bg-white/10 text-white" },
  accepted: { label: "Qabul qilindi", className: "bg-action/15 text-action" },
  declined: { label: "Rad etildi", className: "bg-coral/15 text-coral" },
  cancelled: { label: "Bekor qilindi", className: "bg-white/5 text-muted" },
};

const smallButton =
  "cursor-pointer rounded-full border border-line px-5 py-2 text-[15px] font-bold hover:border-white";

function StatusBadge({ status }: { status: RequestStatus }) {
  const { label, className } = STATUS[status];
  return (
    <span className={`rounded-full px-3 py-1 text-sm font-bold ${className}`}>{label}</span>
  );
}

function RequestSummary({ request }: { request: RentalRequest }) {
  return (
    <p className="mt-1 text-[17px] text-muted">
      {formatDate(request.startDate)} – {formatDate(request.endDate)} ·{" "}
      {formatPrice(request.totalPrice)}
    </p>
  );
}

function Empty({ children }: { children: React.ReactNode }) {
  return (
    <p className="rounded-2xl border border-line bg-card p-6 text-[17px] text-muted">
      {children}
    </p>
  );
}

export default async function MyPage({ searchParams }: PageProps<"/my">) {
  const user = await requireUser("/my");
  const params = await searchParams;
  const error = typeof params.xato === "string" ? params.xato : "";

  const db = await readDb();
  const myItems = db.items
    .filter((item) => item.ownerId === user.id)
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  const newestFirst = [...db.requests].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  const incoming = newestFirst.filter((r) => myItems.some((item) => item.id === r.itemId));
  const outgoing = newestFirst.filter((r) => r.renterId === user.id);

  const itemOf = (request: RentalRequest) =>
    db.items.find((item) => item.id === request.itemId);
  const userById = (id: string | undefined) => db.users.find((u) => u.id === id);

  return (
    <>
      <SiteHeader />
      <main className="mx-auto w-full max-w-[900px] px-5 pb-20 pt-14">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-[40px] font-black leading-tight">Salom, {user.name}</h1>
            <p className="mt-1 text-[17px] text-muted">{user.email}</p>
          </div>
          <form action={logOut}>
            <button type="submit" className={smallButton}>
              Chiqish
            </button>
          </form>
        </div>

        {error && (
          <p role="alert" className="mt-6 rounded-xl border border-coral/50 bg-coral/10 px-4 py-3 text-[17px] text-coral">
            {error}
          </p>
        )}

        {/* My items */}
        <div className="mt-12 flex items-center justify-between gap-4">
          <h2 className="text-[28px] font-bold">Mening e’lonlarim</h2>
          <Link
            href="/listings/new"
            className="rounded-full bg-action px-5 py-2 text-[15px] font-bold text-page hover:brightness-95"
          >
            E’lon joylash
          </Link>
        </div>
        <div className="mt-5 space-y-3">
          {myItems.length === 0 && <Empty>Hali e’lon joylamagansiz.</Empty>}
          {myItems.map((item) => (
            <div
              key={item.id}
              className="flex flex-wrap items-center gap-4 rounded-2xl border border-line bg-card p-4"
            >
              <div className="relative size-16 shrink-0 overflow-hidden rounded-xl bg-white">
                <Image
                  src={item.images[0] ?? "/items/placeholder.svg"}
                  alt=""
                  fill
                  sizes="64px"
                  className="object-cover"
                />
              </div>
              <div className="min-w-0 flex-1">
                <Link href={`/listings/${item.id}`} className="block truncate text-lg font-bold hover:underline">
                  {item.title}
                </Link>
                <p className="text-[15px] text-brand-soft">
                  {formatPrice(item.pricePerDay)}/kun
                </p>
              </div>
              <details className="text-right">
                <summary className={`${smallButton} list-none`}>O‘chirish</summary>
                <form action={deleteListing} className="mt-2">
                  <input type="hidden" name="id" value={item.id} />
                  <button
                    type="submit"
                    className="cursor-pointer rounded-full bg-coral px-5 py-2 text-[15px] font-bold text-white hover:brightness-95"
                  >
                    Ha, o‘chirilsin
                  </button>
                </form>
              </details>
            </div>
          ))}
        </div>

        {/* Requests other people sent for my items */}
        <h2 className="mt-14 text-[28px] font-bold">Kelgan so‘rovlar</h2>
        <div className="mt-5 space-y-3">
          {incoming.length === 0 && <Empty>Hozircha so‘rov yo‘q.</Empty>}
          {incoming.map((request) => {
            const renter = userById(request.renterId);
            return (
              <div key={request.id} className="rounded-2xl border border-line bg-card p-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <Link href={`/listings/${request.itemId}`} className="text-lg font-bold hover:underline">
                    {itemOf(request)?.title}
                  </Link>
                  <StatusBadge status={request.status} />
                </div>
                <p className="mt-2 text-[17px]">Ijarachi: {renter?.name ?? "Noma’lum"}</p>
                <RequestSummary request={request} />
                {request.message && (
                  <p className="mt-2 text-[17px] italic text-muted">“{request.message}”</p>
                )}
                {request.status === "accepted" && renter && (
                  <p className="mt-3 text-[17px]">
                    Telefon: <b>{renter.phone}</b>
                  </p>
                )}
                {request.status === "pending" && (
                  <div className="mt-4 flex gap-3">
                    <form action={respondToRequest}>
                      <input type="hidden" name="id" value={request.id} />
                      <input type="hidden" name="decision" value="accepted" />
                      <button
                        type="submit"
                        className="cursor-pointer rounded-full bg-action px-5 py-2 text-[15px] font-bold text-page hover:brightness-95"
                      >
                        Qabul qilish
                      </button>
                    </form>
                    <form action={respondToRequest}>
                      <input type="hidden" name="id" value={request.id} />
                      <input type="hidden" name="decision" value="declined" />
                      <button type="submit" className={smallButton}>
                        Rad etish
                      </button>
                    </form>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Requests I sent */}
        <h2 className="mt-14 text-[28px] font-bold">Yuborgan so‘rovlarim</h2>
        <div className="mt-5 space-y-3">
          {outgoing.length === 0 && <Empty>Hali so‘rov yubormagansiz.</Empty>}
          {outgoing.map((request) => {
            const item = itemOf(request);
            const owner = userById(item?.ownerId);
            return (
              <div key={request.id} className="rounded-2xl border border-line bg-card p-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <Link href={`/listings/${request.itemId}`} className="text-lg font-bold hover:underline">
                    {item?.title}
                  </Link>
                  <StatusBadge status={request.status} />
                </div>
                <RequestSummary request={request} />
                {request.status === "accepted" && owner && (
                  <p className="mt-3 text-[17px]">
                    Egasi: {owner.name}, telefon: <b>{owner.phone}</b>
                  </p>
                )}
                {(request.status === "pending" || request.status === "accepted") && (
                  <form action={cancelRequest} className="mt-4">
                    <input type="hidden" name="id" value={request.id} />
                    <button type="submit" className={smallButton}>
                      Bekor qilish
                    </button>
                  </form>
                )}
              </div>
            );
          })}
        </div>
      </main>
    </>
  );
}
