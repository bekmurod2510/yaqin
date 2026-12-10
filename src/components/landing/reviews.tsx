import Link from "next/link";
import { formatDate } from "@/lib/dates";
import { readDb } from "@/lib/db";

function Hearts({ count }: { count: number }) {
  return (
    <span className="flex gap-1.5 text-coral" aria-label={`Baho: ${count} / 5`}>
      {Array.from({ length: count }, (_, i) => (
        <svg key={i} viewBox="0 0 24 24" fill="currentColor" className="size-5" aria-hidden>
          <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
        </svg>
      ))}
    </span>
  );
}

/** Row of review cards. Reviews marked "sample" in data/db.json carry a "Namuna" label. */
export async function Reviews() {
  const { reviews, items } = await readDb();
  if (reviews.length === 0) return null;

  return (
    <section className="bg-[#202020] py-12">
      <h2 className="px-5 text-center text-[28px] font-bold">
        Foydalanuvchilarimiz fikri
      </h2>
      <div className="mt-6 flex gap-5 overflow-x-auto px-5 pb-4">
        {reviews.map((review) => {
          const item = items.find((i) => i.id === review.itemId);
          return (
            <article
              key={review.id}
              className="flex min-h-[194px] w-[300px] shrink-0 flex-col rounded-2xl border border-line p-7 sm:w-[468px]"
            >
              <div className="flex items-center justify-between">
                <span className="text-[15px] text-muted">
                  {review.sample ? "Namuna" : formatDate(review.createdAt)}
                </span>
                <Hearts count={review.rating} />
              </div>
              <p className="mt-4 line-clamp-2 text-[19px] leading-relaxed">
                {review.text}
              </p>
              <p className="mt-auto truncate pt-4 text-[15px]">
                {review.author} ijaraga olgan:{" "}
                {item && (
                  <Link
                    href={`/listings/${item.id}`}
                    className="text-brand-soft hover:underline"
                  >
                    {item.title}
                  </Link>
                )}
              </p>
            </article>
          );
        })}
      </div>
    </section>
  );
}
