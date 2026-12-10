import { getItems } from "@/lib/db";
import { ItemCard } from "../item-card";

/** Row of the newest items; scrolls sideways. */
export async function RecentItems() {
  const items = (await getItems()).slice(0, 10);
  if (items.length === 0) return null;

  return (
    <section className="py-10">
      <h2 className="px-5 text-[28px] font-bold">So‘nggi e’lonlar</h2>
      <div className="mt-5 flex gap-7 overflow-x-auto px-5 pb-4">
        {items.map((item) => (
          <ItemCard
            key={item.id}
            item={item}
            className="w-[280px] shrink-0 sm:w-[377px]"
          />
        ))}
      </div>
    </section>
  );
}
