import Image from "next/image";
import Link from "next/link";
import type { Item } from "@/lib/db";
import { formatPrice } from "@/lib/format";

/** One item: picture, title, optional district, price per day. Used on the landing and browse pages. */
export function ItemCard({
  item,
  showDistrict = false,
  className = "",
}: {
  item: Item;
  showDistrict?: boolean;
  className?: string;
}) {
  return (
    <Link href={`/listings/${item.id}`} className={`group block ${className}`}>
      <div className="relative aspect-[4/3] overflow-hidden rounded-[18px] bg-white">
        <Image
          src={item.images[0] ?? "/items/placeholder.svg"}
          alt={item.title}
          fill
          sizes="(min-width: 1280px) 20vw, (min-width: 640px) 33vw, 80vw"
          className="object-cover transition-transform group-hover:scale-[1.03]"
        />
      </div>
      <h3 className="mt-3 truncate text-lg">{item.title}</h3>
      {showDistrict && (
        <p className="truncate text-[15px] text-muted">{item.district}</p>
      )}
      <p className="mt-0.5 text-[17px] text-brand-soft">
        {formatPrice(item.pricePerDay)}/kun
      </p>
    </Link>
  );
}
