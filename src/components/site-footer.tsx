import Link from "next/link";
import { CATEGORIES, CONTACT, NAV_LINKS } from "@/lib/constants";

const MORE_LINKS = [
  { href: "/search", label: "Barcha e’lonlar" },
  { href: "/listings/new", label: "E’lon joylash" },
  { href: "/login", label: "Kirish" },
];

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-line bg-[#212121] px-5 pb-12 pt-20 lg:px-[150px]">
      <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr_1fr]">
        <div>
          <Link
            href="/"
            className="text-[50px] font-black leading-none tracking-tight text-coral"
          >
            yaqin
          </Link>
          <p className="mt-6 max-w-[370px] text-[17px] leading-snug">
            Buyumlarni bir-biringizga ijaraga bering va oling. Oddiy va xavfsiz.
          </p>
        </div>

        <div>
          <h2 className="text-[15px] font-bold tracking-[0.15em] text-muted">
            BIZ HAQIMIZDA
          </h2>
          <div className="mt-10 grid gap-x-10 gap-y-4 text-[17px] sm:grid-cols-2">
            <ul className="space-y-4">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="hover:underline">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            <ul className="space-y-4">
              {MORE_LINKS.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="hover:underline">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div>
          <h2 className="text-[15px] font-bold tracking-[0.15em] text-muted">
            TOIFALAR
          </h2>
          <ul className="mt-10 space-y-4 text-[17px]">
            {CATEGORIES.map((category) => (
              <li key={category.slug}>
                <Link
                  href={`/search?category=${category.slug}`}
                  className="hover:underline"
                >
                  {category.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-16 flex flex-wrap gap-x-5 gap-y-2 border-t border-line pt-9 text-[17px]">
        <span className="font-bold">Yaqin</span>
        <span>Toshkent, O‘zbekiston</span>
        {CONTACT.email && (
          <a href={`mailto:${CONTACT.email}`} className="text-coral hover:underline">
            {CONTACT.email}
          </a>
        )}
        {CONTACT.telegram && (
          <a
            href={`https://t.me/${CONTACT.telegram}`}
            className="text-coral hover:underline"
          >
            @{CONTACT.telegram}
          </a>
        )}
        <span>NewUU talabalari loyihasi, 2026</span>
      </div>
    </footer>
  );
}
